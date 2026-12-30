import { useEffect, useMemo, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { ManifestoStat, SiteConfig } from '../types/site';

interface ScrollManifestoSectionProps {
  manifesto: SiteConfig['manifesto'];
}

function CountUpStat({ stat, active }: { stat: ManifestoStat; active: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) {
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setValue(stat.target);
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let rafId = 0;

    const frame = (now: number): void => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(stat.target * eased));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(frame);
      }
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, stat.target]);

  return (
    <div className="manifesto-stat">
      <strong className="tabular">
        {stat.prefix ?? ''}
        {value}
        {stat.suffix ?? ''}
      </strong>
      <span>{stat.label}</span>
    </div>
  );
}

export function ScrollManifestoSection({ manifesto }: ScrollManifestoSectionProps) {
  const statementRef = useRef<HTMLParagraphElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [statsActive, setStatsActive] = useState(false);
  const [streakLeft, setStreakLeft] = useState(50);

  const words = useMemo(
    () => manifesto.statementAfter.split(/\s+/).filter(Boolean),
    [manifesto.statementAfter]
  );

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(1);
      return;
    }

    const updateProgress = (): void => {
      const el = statementRef.current;
      if (!el) {
        return;
      }
      const rect = el.getBoundingClientRect();
      const start = window.innerHeight * 0.92;
      const distance = window.innerHeight * 0.62;
      const raw = (start - rect.top) / Math.max(distance, 1);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStatsActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePanelMove = (event: ReactPointerEvent<HTMLDivElement>): void => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / Math.max(rect.width, 1);
    setStreakLeft(20 + ratio * 60);
  };

  const litCount = Math.round(progress * words.length);

  return (
    <section id="manifesto" className="manifesto-section" aria-labelledby="manifesto-tag">
      <div className="container">
        <div id="manifesto-tag" className="manifesto-kicker">
          <span className="manifesto-kicker-rule" aria-hidden="true" />
          <span>{manifesto.tag}</span>
        </div>

        <p ref={statementRef} className="manifesto-statement">
          <span className="manifesto-word lit">{manifesto.statementBefore}</span>
          <span className="manifesto-tiles" aria-hidden="true">
            <span className="manifesto-tile a">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1z" />
              </svg>
            </span>
            <span className="manifesto-tile b">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1z" />
              </svg>
            </span>
            <span className="manifesto-tile c">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1z" />
              </svg>
            </span>
          </span>
          {words.map((word, index) => (
            <span key={`${word}-${index}`}>
              <span className={`manifesto-word ${index < litCount ? 'lit' : ''}`}>
                {word}
              </span>{' '}
            </span>
          ))}
        </p>

        <div ref={statsRef} className="manifesto-stats">
          {manifesto.stats.map((stat) => (
            <CountUpStat key={stat.label} stat={stat} active={statsActive} />
          ))}
        </div>
      </div>

      <div
        className="metallic-panel"
        onPointerMove={handlePanelMove}
        onPointerLeave={() => setStreakLeft(50)}
      >
        <div
          className="metallic-streak"
          style={{ left: `${streakLeft}%` }}
          aria-hidden="true"
        />
        <span>{manifesto.panelLabel}</span>
      </div>
    </section>
  );
}
