import { useState } from 'react';
import type { BurgerLayerInfo } from '../types/site';

interface BurgerAnatomySectionProps {
  layers: BurgerLayerInfo[];
}

export function BurgerAnatomySection({ layers }: BurgerAnatomySectionProps) {
  const [activeId, setActiveId] = useState(layers[0]?.id ?? '');

  return (
    <section id="camadas" className="anatomy-section" aria-labelledby="camadas-title">
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <filter id="pure-black-crush" colorInterpolationFilters="sRGB">
            <feComponentTransfer>
              <feFuncR type="linear" slope="1.19" intercept="-0.19" />
              <feFuncG type="linear" slope="1.14" intercept="-0.14" />
              <feFuncB type="linear" slope="1.11" intercept="-0.11" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <div className="container">
        <div className="anatomy-header">
          <p className="ember-eyebrow">A montagem</p>
          <h2 id="camadas-title" className="section-title display-font">
            Sabor em cada camada.
          </h2>
        </div>

        <div className="anatomy-grid">
          <div className="anatomy-visual">
            <img
              src="/images/burger-layers.webp"
              alt="Camadas flutuantes de um smash burger artesanal: pão brioche, alface, cebola, picles, duplo smash com queijo e base"
              width={960}
              height={540}
              loading="lazy"
            />
          </div>

          <div className="anatomy-list" role="list" aria-label="Camadas do hambúrguer">
            {layers.map((layer) => {
              const isActive = layer.id === activeId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="listitem"
                  className={`layer-item ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveId(layer.id)}
                  onFocus={() => setActiveId(layer.id)}
                  onClick={() => setActiveId(layer.id)}
                >
                  <div className="layer-head">
                    <span className="layer-leader" aria-hidden="true" />
                    <span className="layer-label">{layer.label}</span>
                  </div>
                  <div className="layer-copy">
                    <strong>{layer.title}</strong>
                    <p>{layer.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
