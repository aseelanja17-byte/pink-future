import { LAB_FACTORS, LAB_STATUS_TEXT, UI_COPY } from '../data/content';
import { Language } from '../types';

interface CauseEffectLabProps {
  lang: Language;
  factors: [boolean, boolean, boolean];
  onToggleFactor: (index: number) => void;
}

export function CauseEffectLab({
  lang,
  factors,
  onToggleFactor,
}: CauseEffectLabProps) {
  const [f0, f1, f2] = factors;

  const dipScore = Math.min(100, 30 + (f0 ? 50 : 0) + (f2 ? 15 : 0));
  const energyScore = Math.min(100, 20 + (f0 ? 30 : 0) + (f1 ? 35 : 0) + (f2 ? 10 : 0));
  const secScore = Math.min(100, 28 + (f2 ? 62 : 20));
  const humanScore = Math.min(100, 22 + (f0 ? 18 : 0) + (f1 ? 22 : 0) + (f2 ? 28 : 0));

  let summary = LAB_STATUS_TEXT.summaryBase[lang];
  if (f0 && f1 && f2) {
    summary = LAB_STATUS_TEXT.summaryAll[lang];
  } else if (f0 && f1 && !f2) {
    summary = LAB_STATUS_TEXT.summaryNoSec[lang];
  } else if (!f0 && f1) {
    summary = LAB_STATUS_TEXT.summaryNoSanctions[lang];
  }

  const rows = [
    {
      label: UI_COPY.lab.metrics.dip[lang],
      status:
        dipScore >= 75
          ? LAB_STATUS_TEXT.dipHigh[lang]
          : LAB_STATUS_TEXT.dipLow[lang],
      val: dipScore,
      barClass: 'bar-fill-cyan',
    },
    {
      label: UI_COPY.lab.metrics.energy[lang],
      status:
        energyScore >= 70
          ? LAB_STATUS_TEXT.energyHigh[lang]
          : LAB_STATUS_TEXT.energyLow[lang],
      val: energyScore,
      barClass: 'bar-fill-pink',
    },
    {
      label: UI_COPY.lab.metrics.sec[lang],
      status: f2 ? LAB_STATUS_TEXT.secHigh[lang] : LAB_STATUS_TEXT.secLow[lang],
      val: secScore,
      barClass: 'bar-fill-cyan',
    },
    {
      label: UI_COPY.lab.metrics.human[lang],
      status:
        humanScore >= 80
          ? LAB_STATUS_TEXT.humanHigh[lang]
          : LAB_STATUS_TEXT.humanLow[lang],
      val: humanScore,
      barClass: 'bar-fill-pink',
    },
  ];

  return (
    <section
      id="analysis-lab"
      className="flex flex-col gap-6 pt-10 border-t border-[#322742]"
      aria-labelledby="lab-heading"
    >
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-bold glow-text-pink">
          {UI_COPY.lab.kicker[lang]}
        </span>
        <h2
          id="lab-heading"
          className="text-2xl sm:text-3xl font-extrabold text-[#f2eaf6] text-balance"
        >
          {UI_COPY.lab.heading[lang]}
        </h2>
        <p className="text-sm sm:text-base text-[#b8adc8] max-w-3xl">
          {UI_COPY.lab.subtitle[lang]}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3">
          {LAB_FACTORS.map((item, idx) => {
            const isOn = factors[idx];
            return (
              <button
                key={idx}
                type="button"
                aria-pressed={isOn}
                onClick={() => onToggleFactor(idx)}
                className={`flex items-start justify-between gap-4 w-full p-4 rounded-lg border text-start transition-all cursor-pointer ${
                  isOn
                    ? 'bg-[#1d182d] border-[#ff2d78] shadow-[0_0_16px_rgba(255,45,120,0.3)]'
                    : 'bg-[#0d0c15] border-[#322742] hover:border-[#ff6ba8]'
                }`}
              >
                <div className="flex flex-col gap-1">
                  <div className="text-sm sm:text-base font-bold text-[#f2eaf6]">
                    {item.title[lang]}
                  </div>
                  <div className="text-xs sm:text-sm text-[#b8adc8]">
                    {item.desc[lang]}
                  </div>
                </div>
                <span
                  className={`shrink-0 px-2.5 py-1 rounded text-xs font-bold border ${
                    isOn
                      ? 'bg-[#ff2d78] text-[#1a000d] border-[#ff6ba8]'
                      : 'bg-[#06060b] text-[#b8adc8] border-[#645478]'
                  }`}
                >
                  {isOn ? UI_COPY.lab.enabled[lang] : UI_COPY.lab.disabled[lang]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 neon-panel p-5 sm:p-6 flex flex-col gap-5">
          {rows.map((row, idx) => (
            <div key={idx} className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <strong className="text-[#f2eaf6]">{row.label}</strong>
                <span className="text-xs font-bold text-[#ff6ba8]">
                  {row.status} · <span className="font-mono-tabular">{row.val}%</span>
                </span>
              </div>
              <div className="w-full h-3 rounded bg-[#0d0c15] border border-[#322742] overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${row.barClass}`}
                  style={{ width: `${row.val}%` }}
                />
              </div>
            </div>
          ))}

          <div
            className="p-4 rounded-md bg-[#0d0c15] text-sm text-[#d5cbe2] leading-relaxed"
            style={{ border: 'var(--cyan-border)' }}
            aria-live="polite"
          >
            {summary}
          </div>
        </div>
      </div>
    </section>
  );
}
