import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { BurgerLayerInfo } from '../types/site';

interface BurgerAnatomySectionProps {
  layers: BurgerLayerInfo[];
}

interface SliceStyle extends CSSProperties {
  '--closed-y': string;
  '--stagger': string;
}

export function BurgerAnatomySection({ layers }: BurgerAnatomySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeId, setActiveId] = useState(layers[0]?.id ?? '');
  const [inView, setInView] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const activeBurger = layers.find((layer) => layer.id === activeId) ?? layers[0];

  useEffect(() => {
    layers.forEach((layer) => {
      const img = new Image();
      img.src = layer.imageUrl;
    });
  }, [layers]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setInView(true);
      setIsOpen(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsOpen(true);
      return;
    }
    if (!inView) {
      setIsOpen(false);
      return;
    }

    setIsOpen(false);
    let rafA = 0;
    let rafB = 0;
    let timer = 0;

    // Guarantee the closed frame commits before triggering the smooth open transition.
    rafA = window.requestAnimationFrame(() => {
      rafB = window.requestAnimationFrame(() => {
        timer = window.setTimeout(() => setIsOpen(true), 460);
      });
    });

    return () => {
      window.cancelAnimationFrame(rafA);
      window.cancelAnimationFrame(rafB);
      window.clearTimeout(timer);
    };
  }, [activeId, inView]);

  const cuts = activeBurger?.layerCuts ?? [0, 100];
  const sliceCount = Math.max(cuts.length - 1, 1);
  const isSingleLayer = sliceCount === 1;

  return (
    <section
      ref={sectionRef}
      id="camadas"
      className="anatomy-section"
      aria-labelledby="camadas-title"
    >
      <div className="container">
        <div className="anatomy-header">
          <p className="ember-eyebrow">Os burgers e ingredientes</p>
          <h2 id="camadas-title" className="section-title display-font">
            Sabor em cada camada.
          </h2>
        </div>

        <div className="anatomy-grid">
          <div className="anatomy-visual">
            {activeBurger && (
              <div
                key={activeBurger.id}
                className={`anatomy-stack ${isOpen ? 'is-open' : 'is-closed'} ${isSingleLayer ? 'is-single' : ''}`}
              >
                {Array.from({ length: sliceCount }).map((_, index) => {
                  const topPct = cuts[index] ?? 0;
                  const bottomPct = cuts[index + 1] ?? 100;
                  const centerPct = (topPct + bottomPct) / 2;
                  const closedShiftPct = isSingleLayer ? 0 : (50 - centerPct) * 0.32;
                  const style: SliceStyle = {
                    clipPath: isSingleLayer ? undefined : `inset(${topPct}% 0 ${100 - bottomPct}% 0)`,
                    zIndex: sliceCount - index,
                    '--closed-y': `${closedShiftPct.toFixed(2)}%`,
                    '--stagger': String(index),
                  };

                  return (
                    <img
                      key={`${activeBurger.id}-${index}`}
                      src={activeBurger.imageUrl}
                      alt={index === 0 ? activeBurger.imageAlt : ''}
                      aria-hidden={index !== 0}
                      className="anatomy-slice"
                      style={style}
                      width={864}
                      height={1152}
                    />
                  );
                })}
              </div>
            )}
          </div>

          <ul className="anatomy-list" aria-label="Hambúrgueres e ingredientes">
            {layers.map((layer) => {
              const isActive = layer.id === activeBurger?.id;
              return (
                <li key={layer.id} className="anatomy-list-entry">
                  <button
                    type="button"
                    className={`layer-item ${isActive ? 'is-active' : ''}`}
                    aria-pressed={isActive}
                    onMouseEnter={() => setActiveId(layer.id)}
                    onFocus={() => setActiveId(layer.id)}
                    onClick={() => setActiveId(layer.id)}
                  >
                    <span className="layer-head">
                      <span className="layer-leader" aria-hidden="true" />
                      <span className="layer-label">{layer.label}</span>
                      <span className="layer-price">{layer.price}</span>
                    </span>
                    <span className="layer-copy">
                      <strong>{layer.title}</strong>
                      <span className="layer-detail">{layer.detail}</span>
                      <span className="layer-ingredients" aria-label={`Ingredientes de ${layer.label}`}>
                        {layer.ingredients.map((item) => (
                          <span key={item} className="layer-ing-chip">
                            {item}
                          </span>
                        ))}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
