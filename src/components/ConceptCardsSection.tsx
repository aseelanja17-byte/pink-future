import { useState } from 'react';
import { Landmark, Unlock, Users, Zap } from 'lucide-react';
import { CONCEPT_CARDS, UI_COPY } from '../data/content';
import { ConceptCardItem, Language } from '../types';

interface ConceptCardsSectionProps {
  lang: Language;
}

function ConceptIcon({ name }: { name: ConceptCardItem['iconName'] }) {
  switch (name) {
    case 'landmark':
      return <Landmark className="w-4 h-4" aria-hidden="true" />;
    case 'unlock':
      return <Unlock className="w-4 h-4" aria-hidden="true" />;
    case 'zap':
      return <Zap className="w-4 h-4" aria-hidden="true" />;
    case 'users':
      return <Users className="w-4 h-4" aria-hidden="true" />;
  }
}

export function ConceptCardsSection({ lang }: ConceptCardsSectionProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-y * 8).toFixed(2);
    const ry = (x * 8).toFixed(2);
    e.currentTarget.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`;
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0px)';
  };

  return (
    <section
      id="concepts"
      className="flex flex-col gap-6 pt-10 border-t border-[#322742]"
      aria-labelledby="concepts-heading"
    >
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-bold glow-text-pink">
          {UI_COPY.concepts.kicker[lang]}
        </span>
        <h2
          id="concepts-heading"
          className="text-2xl sm:text-3xl font-extrabold text-[#f2eaf6] text-balance"
        >
          {UI_COPY.concepts.heading[lang]}
        </h2>
        <p className="text-sm sm:text-base text-[#b8adc8] max-w-3xl">
          {UI_COPY.concepts.subtitle[lang]}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 perspective-stage">
        {CONCEPT_CARDS.map((card) => {
          const isOpen = Boolean(expanded[card.id]);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => toggleCard(card.id)}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              aria-expanded={isOpen}
              className={`card-3d-tilt flex flex-col gap-2.5 p-5 rounded-lg text-start h-full w-full cursor-pointer ${
                isOpen
                  ? 'bg-[#13111e] border border-[#00ffcc] shadow-[0_0_18px_rgba(0,255,204,0.28)]'
                  : 'neon-panel hover:border-[#ff6ba8] hover:shadow-[0_0_18px_rgba(255,45,120,0.32)]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff6ba8]">
                <ConceptIcon name={card.iconName} />
                {card.badge[lang]}
              </span>
              <h3 className="text-lg font-bold text-[#f2eaf6]">
                {card.title[lang]}
              </h3>
              <p className="text-sm text-[#b8adc8] leading-relaxed">
                {card.summary[lang]}
              </p>

              {isOpen ? (
                <div className="mt-auto pt-3 border-t border-dashed border-[#322742] text-xs sm:text-sm text-[#00ffcc] leading-relaxed">
                  {card.example[lang]}
                </div>
              ) : (
                <div className="mt-auto pt-2 text-[11px] font-semibold text-[#ff99c4]">
                  {UI_COPY.concepts.expandHint[lang]}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
