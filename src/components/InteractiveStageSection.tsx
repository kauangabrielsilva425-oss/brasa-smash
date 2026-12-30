import { useState } from 'react';
import { BurgerDeck } from './BurgerDeck';
import type { SiteConfig } from '../types/site';

interface InteractiveStageSectionProps {
  section: SiteConfig['interactiveStage'];
}

export function InteractiveStageSection({ section }: InteractiveStageSectionProps) {
  const rows = section.ledgerRows;
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [transitionKey, setTransitionKey] = useState(0);

  const activeItem = rows[activeIndex];

  const selectIndex = (targetIndex: number, dir: 'next' | 'prev'): void => {
    if (rows.length <= 1 || targetIndex === activeIndex) {
      return;
    }
    setPreviousIndex(activeIndex);
    setActiveIndex(targetIndex);
    setDirection(dir);
    setTransitionKey((prev) => prev + 1);
  };

  const handleStep = (dir: 'next' | 'prev'): void => {
    if (rows.length <= 1) {
      return;
    }
    const nextIdx =
      dir === 'next'
        ? (activeIndex + 1) % rows.length
        : (activeIndex - 1 + rows.length) % rows.length;
    selectIndex(nextIdx, dir);
  };

  return (
    <section id="estrutura" className="stage-section" aria-labelledby="estrutura-title">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">{section.sectionTag}</p>
            <h2 id="estrutura-title" className="section-title display-font">
              {section.heading}
            </h2>
          </div>
          {section.subcopy && <p className="section-subcopy">{section.subcopy}</p>}
        </div>

        <div className="stage-grid">
          <BurgerDeck
            items={rows}
            activeIndex={activeIndex}
            previousIndex={previousIndex}
            direction={direction}
            transitionKey={transitionKey}
            onStep={handleStep}
          />

          <div className="menu-detail-col">
            {activeItem && (
              <article key={transitionKey} className="burger-spotlight" aria-live="polite">
                <div className="spotlight-head">
                  <h3 className="spotlight-title display-font">{activeItem.title}</h3>
                  <strong className="spotlight-price tabular">{activeItem.value}</strong>
                </div>

                <p className="spotlight-desc">{activeItem.subtitle}</p>

                <div className="ingredients-block">
                  <span className="ingredients-label">Ingredientes</span>
                  <ul className="ingredient-list">
                    {activeItem.ingredients.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            )}

            <div className="ledger-panel">
              <div className="ledger-head">
                <h3>{section.ledgerTitle}</h3>
                <span className="ledger-period">{section.ledgerPeriod}</span>
              </div>

              {rows.map((row, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={row.title}
                    type="button"
                    className={`ledger-row ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => selectIndex(index, index > activeIndex ? 'next' : 'prev')}
                  >
                    <span className="ledger-row-name">{row.title}</span>
                    <span className="ledger-status">{row.value}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
