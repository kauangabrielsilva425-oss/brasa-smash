import { useState } from 'react';
import type { LineupBurger } from '../types/site';

interface LineupSectionProps {
  burgers: LineupBurger[];
}

export function LineupSection({ burgers }: LineupSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = burgers[activeIndex] ?? burgers[0];

  if (!active) {
    return null;
  }

  return (
    <section id="linha" className="lineup-section" aria-labelledby="linha-title">
      <div className="container">
        <div className="lineup-header">
          <div>
            <p className="ember-eyebrow">Linha completa</p>
            <h2 id="linha-title" className="section-title display-font">
              Um burger para cada fome.
            </h2>
          </div>
          <p className="lineup-subcopy">
            Seis receitas da casa. Escolha qualquer uma na vitrine abaixo para ver preço, perfil e
            ingredientes completos.
          </p>
        </div>

        <div className="lineup-stage" aria-label="Vitrine com os seis hambúrgueres da casa">
          <img
            src="/images/lineup-plate.webp"
            alt="Seis hambúrgueres artesanais sobre pedestais escuros: Clássico, Bacon, Trufado, Chicken, Fire e Garden"
            width={1440}
            height={810}
            loading="lazy"
          />

          <div className="lineup-tags" role="tablist" aria-label="Selecionar hambúrguer da vitrine">
            {burgers.map((burger, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={burger.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`lineup-tag ${selected ? 'is-active' : ''}`}
                  style={{
                    left: `${burger.xPercent}%`,
                    top: `${burger.yPercent}%`,
                  }}
                  onClick={() => setActiveIndex(index)}
                >
                  <span>{burger.tag}</span>
                  <i className="lineup-tick" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="lineup-quick-pills" role="group" aria-label="Atalhos dos seis hambúrgueres">
          {burgers.map((burger, index) => (
            <button
              key={burger.id}
              type="button"
              className={`lineup-pill ${index === activeIndex ? 'is-active' : ''}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            >
              {burger.tag}
            </button>
          ))}
        </div>

        <article key={active.id} className="lineup-detail-bar" aria-live="polite">
          <div className="lineup-detail-main">
            <div className="lineup-detail-top">
              <span className="lineup-profile">
                {active.weight} · {active.profile}
              </span>
              <strong className="lineup-detail-price tabular">{active.price}</strong>
            </div>
            <h3 className="lineup-detail-title display-font">{active.name}</h3>
            <p className="lineup-detail-desc">{active.description}</p>
          </div>

          <div className="lineup-detail-ingredients">
            <span className="ingredients-label">O que vai dentro</span>
            <ul className="lineup-ing-list">
              {active.ingredients.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>

        <div className="closing-banner">
          <div>
            <h3 className="closing-title">Chapa acesa de terça a domingo</h3>
            <p className="closing-hours">18h30 às 23h30 — salão e retirada</p>
          </div>
          <a href="#estrutura" className="btn-primary btn-hero">
            Voltar ao cardápio
          </a>
        </div>
      </div>
    </section>
  );
}
