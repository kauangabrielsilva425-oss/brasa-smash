import { useEffect, useState } from 'react';

interface PointerOffset {
  x: number;
  y: number;
}

/**
 * Retorna a posição normalizada do ponteiro entre -0.5 e +0.5
 * com suavização exponencial via requestAnimationFrame.
 * Em telas touch ou com prefers-reduced-motion, mantém { x: 0, y: 0 }.
 */
export function usePointerTracker(): PointerOffset {
  const [offset, setOffset] = useState<PointerOffset>({ x: 0, y: 0 });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (reduced || coarse) {
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let emittedX = 0;
    let emittedY = 0;
    let lastMove = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const handleMove = (event: PointerEvent): void => {
      targetX = event.clientX / Math.max(window.innerWidth, 1) - 0.5;
      targetY = event.clientY / Math.max(window.innerHeight, 1) - 0.5;
      lastMove = performance.now();
    };

    const handleLeave = (): void => {
      lastMove = 0;
    };

    const tick = (now: number): void => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const idle = now - lastMove > 4000;
      if (idle) {
        const t = now * 0.001;
        targetX = Math.sin(t * 0.55) * 0.24;
        targetY = Math.cos(t * 0.42) * 0.14;
      }

      const rate = idle ? 2.2 : 6.5;
      const factor = 1 - Math.exp(-rate * dt);
      currentX += (targetX - currentX) * factor;
      currentY += (targetY - currentY) * factor;

      if (Math.abs(currentX - emittedX) > 0.003 || Math.abs(currentY - emittedY) > 0.003) {
        emittedX = currentX;
        emittedY = currentY;
        setOffset({ x: currentX, y: currentY });
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return offset;
}
