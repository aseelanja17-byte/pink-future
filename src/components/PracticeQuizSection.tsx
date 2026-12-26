import { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Download,
  GraduationCap,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PRACTICE_QUIZ_SETS, UI_COPY } from '../data/content';
import { Language } from '../types';

interface PracticeQuizSectionProps {
  lang: Language;
  practiceAnswers: Record<string, Record<number, number>>;
  note: string;
  onAnswer: (setId: string, qIndex: number, optIndex: number) => void;
  onResetSet: (setId: string) => void;
  onChangeNote: (val: string) => void;
  onExportSummary: () => void;
  onResetAll: () => void;
  onOpenFinalExams: () => void;
  statusMsg: string;
}

export function PracticeQuizSection({
  lang,
  practiceAnswers,
  note,
  onAnswer,
  onResetSet,
  onChangeNote,
  onExportSummary,
  onResetAll,
  onOpenFinalExams,
  statusMsg,
}: PracticeQuizSectionProps) {
  const [activeSetId, setActiveSetId] = useState(PRACTICE_QUIZ_SETS[0].id);
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [armedResetAll, setArmedResetAll] = useState(false);

  const activeSet =
    PRACTICE_QUIZ_SETS.find((s) => s.id === activeSetId) ??
    PRACTICE_QUIZ_SETS[0];
  const answersForSet = practiceAnswers[activeSet.id] ?? {};
  const qObj = activeSet.questions[currentQIdx] ?? activeSet.questions[0];

  const setScore = activeSet.questions.reduce((acc, q, idx) => {
    return acc + (answersForSet[idx] === q.correct ? 1 : 0);
  }, 0);

  const userChoice = answersForSet[currentQIdx];
  const hasAnswered = typeof userChoice === 'number';
  const isRight = hasAnswered && userChoice === qObj.correct;

  const handleSelectSet = (id: string) => {
    setActiveSetId(id);
    setCurrentQIdx(0);
  };

  const handleResetAllClick = () => {
    if (!armedResetAll) {
      setArmedResetAll(true);
      return;
    }
    setArmedResetAll(false);
    setCurrentQIdx(0);
    onResetAll();
  };

  const handleRetrySet = () => {
    setCurrentQIdx(0);
    onResetSet(activeSet.id);
  };

  return (
    <section
      id="quizzes"
      className="flex flex-col gap-6 pt-10 border-t border-[#322742]"
      aria-labelledby="quiz-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold glow-text-cyan">
            <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
            {UI_COPY.quiz.kicker[lang]}
          </span>
          <h2
            id="quiz-heading"
            className="text-2xl sm:text-3xl font-extrabold text-[#f2eaf6] text-balance"
          >
            {UI_COPY.quiz.heading[lang]}
          </h2>
          <p className="text-sm sm:text-base text-[#b8adc8] max-w-3xl">
            {UI_COPY.quiz.subtitle[lang]}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenFinalExams}
          className="btn-neon btn-neon-gold"
        >
          <GraduationCap className="w-5 h-5" aria-hidden="true" />
          <span>{UI_COPY.finalExamsBtn[lang]}</span>
        </button>
      </div>

      {/* Practice Quiz Set Switcher */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-3"
        role="tablist"
        aria-label={UI_COPY.quiz.kicker[lang]}
      >
        {PRACTICE_QUIZ_SETS.map((set) => {
          const isSel = set.id === activeSet.id;
          const setAns = practiceAnswers[set.id] ?? {};
          const score = set.questions.reduce(
            (acc, q, idx) => acc + (setAns[idx] === q.correct ? 1 : 0),
            0
          );
          const answeredCount = Object.keys(setAns).length;

          return (
            <button
              key={set.id}
              type="button"
              role="tab"
              aria-selected={isSel}
              onClick={() => handleSelectSet(set.id)}
              className={`flex flex-col gap-1.5 p-4 rounded-lg border text-start transition-all cursor-pointer ${
                isSel
                  ? 'bg-[#1d182d] border-[#ff2d78] shadow-[0_0_16px_rgba(255,45,120,0.3)]'
                  : 'bg-[#0d0c15] border-[#322742] hover:border-[#ff6ba8] hover:bg-[#13111e]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="text-[11px] font-bold text-[#ff6ba8]">
                  {set.topicLabel[lang]}
                </span>
                <span className="font-mono-tabular text-xs font-bold text-[#00ffcc]">
                  {answeredCount > 0 ? `${score}/${set.questions.length}` : `0/${set.questions.length}`}
                </span>
              </div>
              <div className="text-sm sm:text-base font-bold text-[#f2eaf6]">
                {set.title[lang]}
              </div>
              <p className="text-xs text-[#b8adc8] leading-relaxed">
                {set.description[lang]}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Quiz + Student Notebook Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Quiz Card */}
        <div className="lg:col-span-7 neon-panel p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#b8adc8]">
            <span className="font-mono-tabular">
              {UI_COPY.quiz.questionWord[lang]} {currentQIdx + 1}{' '}
              {UI_COPY.quiz.ofWord[lang]} {activeSet.questions.length}
            </span>
            <div className="flex items-center gap-3">
              <span className="font-bold text-[#ff6ba8] font-mono-tabular">
                {UI_COPY.quiz.scoreLabel[lang]} {setScore} /{' '}
                {activeSet.questions.length}
              </span>
              {Object.keys(answersForSet).length > 0 && (
                <button
                  type="button"
                  onClick={handleRetrySet}
                  className="inline-flex items-center gap-1 text-xs text-[#00ffcc] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  {UI_COPY.quiz.retrySetBtn[lang]}
                </button>
              )}
            </div>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-[#f2eaf6] leading-snug">
            {qObj.q[lang]}
          </h3>

          <div className="flex flex-col gap-2.5">
            {qObj.options.map((opt, optIdx) => {
              let optStyle =
                'bg-[#0d0c15] border-[#322742] text-[#f2eaf6] hover:border-[#ff6ba8] hover:bg-[#1d182d]';
              if (hasAnswered) {
                if (optIdx === qObj.correct) {
                  optStyle =
                    'bg-[#0d2424] border-[#00ffcc] text-[#00ffcc] shadow-[0_0_14px_rgba(0,255,204,0.28)]';
                } else if (optIdx === userChoice) {
                  optStyle = 'bg-[#2a1016] border-[#ff5252] text-[#ff8585]';
                } else {
                  optStyle = 'bg-[#0d0c15] border-[#322742] text-[#8d829f] opacity-75';
                }
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => onAnswer(activeSet.id, currentQIdx, optIdx)}
                  className={`flex items-center justify-between gap-3 w-full min-h-[48px] px-4 py-3 rounded-md border text-start text-sm sm:text-[15px] transition-all ${
                    hasAnswered ? 'cursor-default' : 'cursor-pointer'
                  } ${optStyle}`}
                >
                  <span>{opt[lang]}</span>
                  {hasAnswered && optIdx === qObj.correct && (
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  {hasAnswered &&
                    optIdx === userChoice &&
                    optIdx !== qObj.correct && (
                      <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                </button>
              );
            })}
          </div>

          {hasAnswered && (
            <div
              className={`p-4 rounded-md border text-sm leading-relaxed ${
                isRight
                  ? 'bg-[#0d2424]/70 border-[#00ffcc] text-[#e0fff8]'
                  : 'bg-[#2a1016]/70 border-[#ff5252] text-[#ffe5e5]'
              }`}
              aria-live="polite"
            >
              <strong>
                {isRight
                  ? UI_COPY.quiz.correctPrefix[lang]
                  : UI_COPY.quiz.wrongPrefix[lang]}
              </strong>{' '}
              {qObj.explain[lang]}
            </div>
          )}

          {/* Question Dots */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {activeSet.questions.map((q, idx) => {
              const ans = answersForSet[idx];
              const isCurr = idx === currentQIdx;
              const isAns = typeof ans === 'number';
              const isOk = isAns && ans === q.correct;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentQIdx(idx)}
                  aria-label={`${UI_COPY.quiz.questionWord[lang]} ${idx + 1}`}
                  className={`w-8 h-8 rounded text-xs font-mono-tabular font-bold border transition-all cursor-pointer ${
                    isCurr
                      ? 'border-[#ff2d78] bg-[#ff2d78] text-[#1a000d]'
                      : isAns
                        ? isOk
                          ? 'border-[#00ffcc] bg-[#0d2424] text-[#00ffcc]'
                          : 'border-[#ff5252] bg-[#2a1016] text-[#ff8585]'
                        : 'border-[#322742] bg-[#0d0c15] text-[#b8adc8] hover:border-[#ff6ba8]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#322742]">
            <button
              type="button"
              disabled={currentQIdx === 0}
              onClick={() => setCurrentQIdx((p) => Math.max(0, p - 1))}
              className="btn-neon"
            >
              {UI_COPY.quiz.prevBtn[lang]}
            </button>
            <button
              type="button"
              disabled={currentQIdx === activeSet.questions.length - 1}
              onClick={() =>
                setCurrentQIdx((p) =>
                  Math.min(activeSet.questions.length - 1, p + 1)
                )
              }
              className="btn-neon btn-neon-accent"
            >
              {UI_COPY.quiz.nextBtn[lang]}
            </button>
          </div>
        </div>

        {/* Right Side: Student Notebook + Final Exam Launch Card */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="neon-panel-cyan p-5 sm:p-6 flex flex-col gap-4">
            <h3 className="text-lg font-bold text-[#f2eaf6]">
              {UI_COPY.quiz.notebookTitle[lang]}
            </h3>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="student-note-input"
                className="text-xs font-semibold text-[#b8adc8]"
              >
                {UI_COPY.quiz.notebookLabel[lang]}
              </label>
              <textarea
                id="student-note-input"
                className="neon-textarea"
                value={note}
                onChange={(e) => onChangeNote(e.target.value)}
                placeholder={UI_COPY.quiz.notebookPlaceholder[lang]}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onExportSummary}
                className="btn-neon btn-neon-cyan"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{UI_COPY.quiz.exportBtn[lang]}</span>
              </button>
              <button
                type="button"
                onClick={handleResetAllClick}
                className="btn-neon"
              >
                <span>
                  {armedResetAll
                    ? UI_COPY.quiz.resetConfirmBtn[lang]
                    : UI_COPY.quiz.resetBtn[lang]}
                </span>
              </button>
            </div>

            <div className="text-xs text-[#00ffcc] min-h-[1.25rem]" aria-live="polite">
              {statusMsg}
            </div>
          </div>

          {/* Dedicated Final Exam Callout */}
          <div
            className="p-5 rounded-lg bg-[#161224] flex flex-col gap-3"
            style={{
              border: '1px solid color-mix(in srgb, var(--tertiary) 45%, transparent)',
            }}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-md bg-[#2a2310] border border-[#ffe04a]/50 flex items-center justify-center text-[#ffe04a] shrink-0">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-base font-bold text-[#f2eaf6]">
                  {UI_COPY.quiz.readyForFinalTitle[lang]}
                </h4>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#b8adc8] leading-relaxed">
              {UI_COPY.quiz.readyForFinalSub[lang]}
            </p>
            <button
              type="button"
              onClick={onOpenFinalExams}
              className="btn-neon btn-neon-gold w-full"
            >
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>{UI_COPY.examCenter.startExam[lang]}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
