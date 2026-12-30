import { EditorialFrame } from './EditorialFrame';
import { usePointerTracker } from '../hooks/usePointerTracker';
import type { SiteConfig } from '../types/site';

interface HeroSectionProps {
  hero: SiteConfig['hero'];
}

export function HeroSection({ hero }: HeroSectionProps) {
  const pointer = usePointerTracker();
  const [primaryWord = '', secondLine = ''] = hero.headlineLines;

  return (
    <section id="topo" className="hero-section" aria-label="Apresentação principal">
      <div className="container hero-content">
        <div>
          <p className="hero-eyebrow hero-reveal">{hero.eyebrow}</p>

          <h1 className="hero-headline-stack hero-reveal d1">
            <span className="hero-headline-bokis">{primaryWord}</span>
            <span className="hero-script-overlay">{hero.scriptWord}</span>
            {secondLine && <span className="hero-headline-sub">{secondLine}</span>}
          </h1>

          {hero.subcopy && <p className="hero-subcopy hero-reveal d2">{hero.subcopy}</p>}

          <div className="hero-cta-row hero-reveal d3">
            <a href={hero.primaryCta.href} className="btn-primary btn-hero">
              {hero.primaryCta.label}
            </a>

            <div className="hero-price-box">
              <span>{hero.priceNoteLabel}</span>
              <strong className="tabular">{hero.priceNoteValue}</strong>
            </div>
          </div>
        </div>

        <div className="hero-frame-slot hero-reveal d2">
          <EditorialFrame
            frame={hero.frame}
            pointerX={pointer.x}
            pointerY={pointer.y}
          />
        </div>
      </div>

      <div className="hero-band" aria-label="Diferenciais da casa">
        <div className="container hero-pillars">
          {hero.pillars.map((pillar) => (
            <div key={pillar.label} className="pillar-item">
              <strong>{pillar.label}</strong>
              <span>{pillar.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
