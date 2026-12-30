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
  const [streakLeft, setStreakLeft] = useState(52);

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
    setStreakLeft(-25 + ratio * 140);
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

      <div className="container">
        <div
          className="knife-stage"
          onPointerMove={handlePanelMove}
          onPointerLeave={() => setStreakLeft(52)}
        >
          <svg
            className="chef-knife-svg"
            viewBox="0 0 1440 240"
            role="img"
            aria-label={manifesto.panelLabel}
          >
            <defs>
              <clipPath id="bladeClip">
                <path d="M436 66 L1240 66 Q1348 66 1396 80 C1342 146 1168 186 920 188 L436 188 Z" />
              </clipPath>
              <linearGradient id="bladeMetal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2d2b30" />
                <stop offset="28%" stopColor="#4a464c" />
                <stop offset="64%" stopColor="#1f1d21" />
                <stop offset="100%" stopColor="#3a363c" />
              </linearGradient>
              <linearGradient id="bevelEdge" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#d9d2c5" />
                <stop offset="52%" stopColor="#f6eedc" />
                <stop offset="100%" stopColor="#a89f91" />
              </linearGradient>
              <linearGradient id="handleWood" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1b1512" />
                <stop offset="45%" stopColor="#2c211b" />
                <stop offset="100%" stopColor="#120e0c" />
              </linearGradient>
              <linearGradient id="bolsterMetal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3c383e" />
                <stop offset="50%" stopColor="#6e6870" />
                <stop offset="100%" stopColor="#222024" />
              </linearGradient>
              <radialGradient id="rivetGold" cx="35%" cy="32%" r="70%">
                <stop offset="0%" stopColor="#ffe066" />
                <stop offset="55%" stopColor="#f5c400" />
                <stop offset="100%" stopColor="#9c7700" />
              </radialGradient>
              <linearGradient id="sheenGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="30%" stopColor="rgba(255,255,255,0.22)" />
                <stop offset="50%" stopColor="rgba(245,196,0,0.42)" />
                <stop offset="72%" stopColor="rgba(255,255,255,0.18)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
              <filter id="knifeShadow" x="-4%" y="-12%" width="108%" height="140%">
                <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000000" floodOpacity="0.62" />
              </filter>
            </defs>

            <g filter="url(#knifeShadow)">
              {/* Ergonomic handle */}
              <path
                d="M72 78 C54 78 46 92 48 110 C50 130 68 138 96 136 C168 130 296 126 410 124 L414 70 C306 72 178 76 72 78 Z"
                fill="url(#handleWood)"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1.2"
              />
              <path
                d="M62 84 C168 81 300 77 408 75"
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
              />

              {/* Three brass rivets */}
              {[
                { cx: 132, cy: 100 },
                { cx: 232, cy: 99 },
                { cx: 332, cy: 98 },
              ].map((rivet) => (
                <g key={rivet.cx}>
                  <circle cx={rivet.cx} cy={rivet.cy} r="9.5" fill="rgba(0,0,0,0.55)" />
                  <circle cx={rivet.cx} cy={rivet.cy} r="7.5" fill="url(#rivetGold)" />
                </g>
              ))}

              {/* Forged bolster */}
              <path
                d="M406 66 L444 66 L442 188 L430 188 C422 152 414 134 406 126 Z"
                fill="url(#bolsterMetal)"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1"
              />

              {/* Forged steel blade */}
              <path
                d="M436 66 L1240 66 Q1348 66 1396 80 C1342 146 1168 186 920 188 L436 188 Z"
                fill="url(#bladeMetal)"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
              />

              {/* Brushed spine highlight */}
              <path
                d="M440 68 L1240 68 Q1338 68 1382 78"
                fill="none"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1.5"
              />

              {/* Cursor-reactive metallic sheen */}
              <g clipPath="url(#bladeClip)">
                <rect
                  className="knife-sheen"
                  x="640"
                  y="36"
                  width="320"
                  height="190"
                  fill="url(#sheenGrad)"
                  style={{
                    transform: `translateX(${((streakLeft - 50) * 9.5).toFixed(1)}px) skewX(-22deg)`,
                  }}
                />
              </g>

              {/* Honed bottom edge */}
              <path
                d="M438 181 L920 181 C1162 179 1332 140 1388 80 L1396 80 C1342 146 1168 186 920 188 L436 188 Z"
                fill="url(#bevelEdge)"
                opacity="0.92"
              />

              {/* Subtle blade engraving */}
              <text x="690" y="128" className="knife-etch">
                {manifesto.panelLabel.toUpperCase()}
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
