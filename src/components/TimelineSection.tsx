import { TIMELINE_STEPS, UI_COPY } from '../data/content';
import { Language } from '../types';

interface TimelineSectionProps {
  lang: Language;
  activeStep: number;
  onSelectStep: (index: number) => void;
}

export function TimelineSection({
  lang,
  activeStep,
  onSelectStep,
}: TimelineSectionProps) {
  const step = TIMELINE_STEPS[activeStep] ?? TIMELINE_STEPS[0];

  return (
    <section
      id="timeline"
      className="flex flex-col gap-6 pt-10 border-t border-[#322742]"
      aria-labelledby="timeline-heading"
    >
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-bold glow-text-cyan">
          {UI_COPY.timeline.kicker[lang]}
        </span>
        <h2
          id="timeline-heading"
          className="text-2xl sm:text-3xl font-extrabold text-[#f2eaf6] text-balance"
        >
          {UI_COPY.timeline.heading[lang]}
        </h2>
        <p className="text-sm sm:text-base text-[#b8adc8] max-w-3xl">
          {UI_COPY.timeline.subtitle[lang]}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div
          className="lg:col-span-5 flex flex-col gap-2.5"
          role="tablist"
          aria-label={UI_COPY.timeline.heading[lang]}
        >
          {TIMELINE_STEPS.map((item, idx) => {
            const isActive = idx === activeStep;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectStep(idx)}
                className={`flex flex-col gap-1 w-full p-4 rounded-lg border text-start transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#1d182d] border-[#ff2d78] shadow-[0_0_16px_rgba(255,45,120,0.32)]'
                    : 'bg-[#0d0c15] border-[#322742] hover:bg-[#13111e] hover:border-[#ff6ba8]'
                }`}
              >
                <span className="font-mono-tabular text-xs font-bold text-[#ff6ba8]">
                  {item.date[lang]}
                </span>
                <strong className="text-sm sm:text-base text-[#f2eaf6]">
                  {item.shortTitle[lang]}
                </strong>
              </button>
            );
          })}
        </div>

        <div
          className="lg:col-span-7 neon-panel-cyan p-5 sm:p-7 flex flex-col gap-4"
          aria-live="polite"
        >
          <span className="font-mono-tabular text-xs font-bold text-[#ff6ba8]">
            {step.date[lang]}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-[#f2eaf6]">
            {step.title[lang]}
          </h3>
          <p className="text-sm sm:text-base text-[#d5cbe2] leading-[1.8]">
            {step.body[lang]}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 rounded-md bg-[#0d0c15] border border-[#322742] flex flex-col gap-1">
              <span className="text-xs text-[#b8adc8]">
                {UI_COPY.timeline.focusLabel[lang]}
              </span>
              <span className="text-sm font-bold text-[#00ffcc]">
                {step.focus[lang]}
              </span>
            </div>
            <div className="p-3.5 rounded-md bg-[#0d0c15] border border-[#322742] flex flex-col gap-1">
              <span className="text-xs text-[#b8adc8]">
                {UI_COPY.timeline.intlLabel[lang]}
              </span>
              <span className="text-sm font-bold text-[#00ffcc]">
                {step.intl[lang]}
              </span>
            </div>
            <div className="p-3.5 rounded-md bg-[#0d0c15] border border-[#322742] flex flex-col gap-1">
              <span className="text-xs text-[#b8adc8]">
                {UI_COPY.timeline.priorityLabel[lang]}
              </span>
              <span className="text-sm font-bold text-[#00ffcc]">
                {step.priority[lang]}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
