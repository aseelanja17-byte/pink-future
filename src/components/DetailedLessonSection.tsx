import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Circle,
  GitCompareArrows,
  KeyRound,
  Lightbulb,
} from 'lucide-react';
import { GLOSSARY_ITEMS, LESSON_CHAPTERS, UI_COPY } from '../data/content';
import { Language, LessonTopicId } from '../types';

interface DetailedLessonSectionProps {
  lang: Language;
  reviewedChapters: LessonTopicId[];
  onToggleReviewed: (id: LessonTopicId) => void;
}

export function DetailedLessonSection({
  lang,
  reviewedChapters,
  onToggleReviewed,
}: DetailedLessonSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const chapter = LESSON_CHAPTERS[activeIndex] ?? LESSON_CHAPTERS[0];
  const isReviewed = reviewedChapters.includes(chapter.id);
  const isRtl = lang === 'ar';

  const handlePrev = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => Math.min(LESSON_CHAPTERS.length - 1, prev + 1));
  };

  return (
    <section
      id="detailed-lesson"
      className="flex flex-col gap-6 pt-10 border-t border-[#322742]"
      aria-labelledby="detailed-lesson-heading"
    >
      <div className="flex flex-col gap-1.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold glow-text-pink">
          <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
          {UI_COPY.detailedLesson.kicker[lang]}
        </span>
        <h2
          id="detailed-lesson-heading"
          className="text-2xl sm:text-3xl font-extrabold text-[#f2eaf6] text-balance"
        >
          {UI_COPY.detailedLesson.heading[lang]}
        </h2>
        <p className="text-sm sm:text-base text-[#b8adc8] max-w-3xl">
          {UI_COPY.detailedLesson.subtitle[lang]}
        </p>
      </div>

      {/* Chapter Selector Tabs */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        role="tablist"
        aria-label={UI_COPY.detailedLesson.heading[lang]}
      >
        {LESSON_CHAPTERS.map((item, idx) => {
          const active = idx === activeIndex;
          const done = reviewedChapters.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className={`flex flex-col gap-1.5 p-4 rounded-lg border text-start transition-all cursor-pointer min-h-[76px] ${
                active
                  ? 'bg-[#1d182d] border-[#ff2d78] shadow-[0_0_18px_rgba(255,45,120,0.3)]'
                  : 'bg-[#0d0c15] border-[#322742] hover:border-[#ff6ba8] hover:bg-[#13111e]'
              }`}
            >
              <div className="flex items-center justify-between w-full gap-2">
                <span className="font-mono-tabular text-xs font-bold text-[#ff6ba8]">
                  {item.number} · {item.timeframe[lang]}
                </span>
                {done ? (
                  <CheckCircle2
                    className="w-4 h-4 text-[#00ffcc] shrink-0"
                    aria-label={UI_COPY.detailedLesson.reviewed[lang]}
                  />
                ) : (
                  <Circle
                    className="w-4 h-4 text-[#645478] shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="text-sm font-bold text-[#f2eaf6] leading-snug">
                {item.title[lang]}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Chapter Full Explanation Panel */}
      <div className="neon-panel p-5 sm:p-7 flex flex-col gap-6" role="tabpanel">
        {/* Chapter header */}
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#322742]">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <div className="text-xs font-bold text-[#00ffcc] font-mono-tabular">
              {chapter.number} · {chapter.timeframe[lang]}
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#f2eaf6]">
              {chapter.title[lang]}
            </h3>
            <p className="text-sm text-[#b8adc8]">{chapter.subtitle[lang]}</p>
          </div>

          <button
            type="button"
            onClick={() => onToggleReviewed(chapter.id)}
            className={`btn-neon text-xs ${isReviewed ? 'btn-neon-cyan bg-[#0d2424]' : ''}`}
          >
            {isReviewed ? (
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Circle className="w-4 h-4" aria-hidden="true" />
            )}
            <span>
              {isReviewed
                ? UI_COPY.detailedLesson.reviewed[lang]
                : UI_COPY.detailedLesson.markReviewed[lang]}
            </span>
          </button>
        </div>

        {/* Summary + Full Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <p className="text-base font-semibold text-[#ffe4ef] leading-relaxed">
              {chapter.summary[lang]}
            </p>
            {chapter.detailedParagraphs.map((para, pIdx) => (
              <p
                key={pIdx}
                className="text-sm sm:text-[15px] text-[#d5cbe2] leading-[1.8]"
              >
                {para[lang]}
              </p>
            ))}

            {/* Exam Key Takeaway */}
            <div
              className="mt-2 p-4 rounded-lg bg-[#0d0c15] flex items-start gap-3"
              style={{ border: 'var(--neon-border)' }}
            >
              <Lightbulb
                className="w-5 h-5 text-[#ffe04a] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-[#ffe04a]">
                  {UI_COPY.detailedLesson.summaryTakeaway[lang]}
                </span>
                <p className="text-sm text-[#f2eaf6] leading-relaxed">
                  {chapter.takeaway[lang]}
                </p>
              </div>
            </div>
          </div>

          {/* Right/Side Column: Key Elements */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#ff6ba8]">
              <KeyRound className="w-4 h-4" aria-hidden="true" />
              <span>{UI_COPY.detailedLesson.keyElementsTitle[lang]}</span>
            </div>

            <div className="flex flex-col gap-2.5">
              {chapter.keyElements.map((el, eIdx) => (
                <div
                  key={eIdx}
                  className="p-3.5 rounded-md bg-[#0d0c15] border border-[#322742] flex flex-col gap-1"
                >
                  <div className="text-xs font-bold text-[#00ffcc]">
                    {eIdx + 1}. {el.label[lang]}
                  </div>
                  <p className="text-sm text-[#f2eaf6] leading-relaxed">
                    {el.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cause & Effect Links */}
        <div className="pt-5 border-t border-[#322742] flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[#00ffcc]">
            <GitCompareArrows className="w-4 h-4" aria-hidden="true" />
            <span>{UI_COPY.detailedLesson.causeEffectTitle[lang]}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {chapter.causeAndEffect.map((pair, cIdx) => (
              <div
                key={cIdx}
                className="p-4 rounded-lg bg-[#0d0c15] border border-[#322742] flex flex-col gap-2"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-[11px] font-bold text-[#ff6ba8]">
                    {UI_COPY.detailedLesson.causeLabel[lang]}
                  </span>
                  <span className="text-sm text-[#f2eaf6] font-semibold">
                    {pair.cause[lang]}
                  </span>
                </div>
                <div className="border-t border-dashed border-[#322742] pt-2 flex flex-col gap-0.5">
                  <span className="text-[11px] font-bold text-[#00ffcc]">
                    {UI_COPY.detailedLesson.effectLabel[lang]}
                  </span>
                  <span className="text-sm text-[#d5cbe2]">
                    {pair.effect[lang]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chapter Prev / Next Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#322742]">
          <button
            type="button"
            onClick={handlePrev}
            disabled={activeIndex === 0}
            className="btn-neon"
          >
            {isRtl ? (
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{UI_COPY.detailedLesson.prevChapter[lang]}</span>
          </button>

          <span className="text-xs text-[#b8adc8] font-mono-tabular">
            {activeIndex + 1} / {LESSON_CHAPTERS.length}
          </span>

          <button
            type="button"
            onClick={handleNext}
            disabled={activeIndex === LESSON_CHAPTERS.length - 1}
            className="btn-neon btn-neon-accent"
          >
            <span>{UI_COPY.detailedLesson.nextChapter[lang]}</span>
            {isRtl ? (
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Essential Terms Glossary */}
      <div className="flex flex-col gap-4 pt-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-lg sm:text-xl font-bold text-[#f2eaf6]">
            {UI_COPY.detailedLesson.glossaryTitle[lang]}
          </h3>
          <p className="text-sm text-[#b8adc8]">
            {UI_COPY.detailedLesson.glossarySub[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {GLOSSARY_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-lg bg-[#0d0c15] border border-[#322742] flex flex-col gap-1.5"
            >
              <div className="text-[11px] font-bold text-[#ff6ba8]">
                {item.category[lang]}
              </div>
              <div className="text-base font-bold text-[#f2eaf6]">
                {item.term[lang]}
              </div>
              <p className="text-sm text-[#b8adc8] leading-relaxed">
                {item.definition[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
