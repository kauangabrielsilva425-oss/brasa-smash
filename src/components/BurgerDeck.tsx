import type { KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { LedgerRow } from '../types/site';

interface BurgerDeckProps {
  items: LedgerRow[];
  activeIndex: number;
  previousIndex: number | null;
  direction: 'next' | 'prev';
  transitionKey: number;
  onStep: (direction: 'next' | 'prev') => void;
}

export function BurgerDeck({
  items,
  activeIndex,
  previousIndex,
  direction,
  transitionKey,
  onStep,
}: BurgerDeckProps) {
  const activeItem = items[activeIndex];
  const previousItem = previousIndex !== null ? items[previousIndex] : null;
  const peekItem = items[(activeIndex + 1) % Math.max(items.length, 1)];

  if (!activeItem) {
    return null;
  }

  const currentNum = String(activeIndex + 1).padStart(2, '0');
  const totalNum = String(items.length).padStart(2, '0');

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      onStep('next');
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      onStep('prev');
    }
  };

  return (
    <div
      className="burger-deck"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Galeria de hambúrgueres do cardápio"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="burger-deck-stage">
        {peekItem && items.length > 1 && (
          <div className="burger-deck-peek" aria-hidden="true">
            <img
              src={peekItem.imageUrl}
              alt=""
              width={420}
              height={525}
              loading="lazy"
            />
          </div>
        )}

        {previousItem && (
          <div
            key={`under-${transitionKey}`}
            className="burger-deck-card is-under"
            aria-hidden="true"
          >
            <img
              src={previousItem.imageUrl}
              alt=""
              width={420}
              height={525}
              loading="eager"
            />
          </div>
        )}

        <figure
          key={transitionKey}
          className={`burger-deck-card is-top ${
            previousItem ? (direction === 'next' ? 'enter-next' : 'enter-prev') : ''
          }`}
        >
          <button
            type="button"
            className="burger-deck-hit"
            aria-label={`Ver próximo hambúrguer (atual: ${activeItem.title})`}
            onClick={() => onStep('next')}
          >
            <img
              src={activeItem.imageUrl}
              alt={activeItem.imageAlt}
              width={420}
              height={525}
              loading="eager"
            />
          </button>

          <span className="burger-deck-tag">{activeItem.tag}</span>
        </figure>
      </div>

      <div className="burger-deck-controls">
        <span className="tabular burger-deck-counter" aria-live="polite">
          <strong>{currentNum}</strong> / {totalNum}
        </span>

        <div className="burger-deck-arrows" role="group" aria-label="Navegar entre hambúrgueres">
          <button
            type="button"
            className="deck-btn-prev"
            aria-label="Hambúrguer anterior"
            onClick={() => onStep('prev')}
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="deck-btn-next"
            aria-label="Próximo hambúrguer"
            onClick={() => onStep('next')}
          >
            <span>Próximo</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
