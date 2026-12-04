'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ACHIEVEMENT_METRICS, DECK_CARDS } from '@/lib/portfolio-data';

export function MirandaMiddleBand() {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  return (
    <div className="no-print">
      {/* 1:1 Miranda 4-Column Giant Numeral Achievements Strip */}
      <section
        aria-label="Key milestones"
        className="border-b border-ink/30 py-8 sm:py-10"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:divide-x lg:divide-ink/25">
            {ACHIEVEMENT_METRICS.map((item, idx) => (
              <div
                key={item.overline}
                className={`flex items-center justify-between gap-4 ${
                  idx === 0 ? 'lg:pr-6' : 'lg:px-6'
                }`}
              >
                <div>
                  <p className="font-serif text-xs uppercase tracking-[0.06em] text-ink-muted sm:text-sm">
                    {item.overline}
                  </p>
                  <p className="font-display text-2xl font-bold uppercase leading-none text-ink sm:text-3xl">
                    {item.label}
                  </p>
                </div>
                <span className="font-display text-6xl font-bold leading-none tracking-tight text-ink tabular-nums sm:text-7xl">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 1:1 Miranda Interactive Overlapping Paper Card Deck (hover fans cards apart) */}
      <section
        aria-label="Highlights and reference deck"
        className="border-b border-ink/30 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          {/* Desktop Overlapping Sliding Fan Deck */}
          <div
            onMouseLeave={() => setActiveCard(null)}
            className="hidden lg:flex lg:items-stretch lg:justify-center lg:py-4"
          >
            {DECK_CARDS.map((card, index) => {
              const shouldShiftRight =
                activeCard !== null && index > activeCard;
              const isSelected = activeCard === index;

              return (
                <motion.button
                  key={card.id}
                  type="button"
                  onMouseEnter={() => setActiveCard(index)}
                  onFocus={() => setActiveCard(index)}
                  onClick={() =>
                    setActiveCard((prev) => (prev === index ? null : index))
                  }
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          x: shouldShiftRight ? 155 : 0,
                          y: isSelected ? -8 : 0,
                        }
                  }
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  style={{ zIndex: index + 1 }}
                  className={`relative flex min-h-[290px] w-[360px] shrink-0 flex-col justify-between rounded-[6px] border-2 border-ink bg-paper p-2 text-left shadow-[-10px_6px_24px_rgba(27,27,25,0.14)] cursor-pointer ${
                    index > 0 ? '-ml-[135px]' : ''
                  }`}
                >
                  <div className="flex h-full flex-col justify-between rounded-[3px] border border-dashed border-ink/60 bg-vellum/60 p-5">
                    <p className="font-serif text-base leading-relaxed text-ink">
                      {card.quote}
                    </p>
                    <div className="mt-6 flex items-end justify-between border-t border-ink/20 pt-4">
                      <div>
                        <p className="font-display text-xl font-bold uppercase tracking-tight text-ink">
                          {card.title}
                        </p>
                        <p className="font-mono text-[11px] text-ink-muted">
                          {card.subtitle}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-vermilion tabular-nums">
                        {card.tag}
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Mobile / Tablet Clean Grid Fallback */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
            {DECK_CARDS.map((card) => (
              <div
                key={card.id}
                className="rounded-[6px] border-2 border-ink bg-paper p-2"
              >
                <div className="flex h-full flex-col justify-between rounded-[3px] border border-dashed border-ink/60 bg-vellum/60 p-5">
                  <p className="font-serif text-sm leading-relaxed text-ink">
                    {card.quote}
                  </p>
                  <div className="mt-5 flex items-end justify-between border-t border-ink/20 pt-3">
                    <div>
                      <p className="font-display text-lg font-bold uppercase tracking-tight text-ink">
                        {card.title}
                      </p>
                      <p className="font-mono text-[11px] text-ink-muted">
                        {card.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-vermilion tabular-nums">
                      {card.tag}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
