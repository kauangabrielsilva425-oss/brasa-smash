import { useState } from 'react';
import type { BurgerLayerInfo } from '../types/site';

interface BurgerAnatomySectionProps {
  layers: BurgerLayerInfo[];
}

export function BurgerAnatomySection({ layers }: BurgerAnatomySectionProps) {
  const [activeId, setActiveId] = useState(layers[0]?.id ?? '');
  const activeBurger = layers.find((layer) => layer.id === activeId) ?? layers[0];

  return (
    <section id="camadas" className="anatomy-section" aria-labelledby="camadas-title">
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <filter id="layers-black-floor" colorInterpolationFilters="sRGB">
            <feComponentTransfer>
              <feFuncR type="linear" slope="1.06" intercept="-0.06" />
              <feFuncG type="linear" slope="1.06" intercept="-0.06" />
              <feFuncB type="linear" slope="1.06" intercept="-0.06" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <div className="container">
        <div className="anatomy-header">
          <p className="ember-eyebrow">Os burgers e ingredientes</p>
          <h2 id="camadas-title" className="section-title display-font">
            Sabor em cada camada.
          </h2>
        </div>

        <div className="anatomy-grid">
          <div className="anatomy-visual">
            {layers.map((layer) => {
              const isActive = layer.id === activeBurger?.id;
              return (
                <img
                  key={layer.id}
                  src={layer.imageUrl}
                  alt={layer.imageAlt}
                  className={`anatomy-photo ${isActive ? 'is-active' : ''}`}
                  width={900}
                  height={1200}
                  aria-hidden={!isActive}
                />
              );
            })}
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
