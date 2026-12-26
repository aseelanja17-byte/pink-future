import { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Download,
  Flag,
  GraduationCap,
  Printer,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import { FINAL_EXAMS, TOPIC_LABELS, UI_COPY } from '../data/content';
import {
  ExamResultRecord,
  FinalExamConfig,
  Language,
  LessonTopicId,
} from '../types';

interface FinalExamModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  savedResults: Record<string, ExamResultRecord>;
  onSaveResult: (record: ExamResultRecord) => void;
}

type ModalMode = 'hub' | 'running' | 'result';

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function FinalExamModal({
  isOpen,
  onClose,
  lang,
  savedResults,
  onSaveResult,
}: FinalExamModalProps) {
  const [mode, setMode] = useState<ModalMode>('hub');
  const [activeExam, setActiveExam] = useState<FinalExamConfig | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [armedSubmit, setArmedSubmit] = useState(false);
  const [currentResult, setCurrentResult] = useState<ExamResultRecord | null>(
    null
  );

  // Close with Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  // Timer countdown when exam is running
  useEffect(() => {
    if (!isOpen || mode !== 'running' || !activeExam) return;
    if (secondsLeft <= 0) {
      finalizeExam(activeExam, answers);
      return;
    }
    const id = window.setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, mode, secondsLeft, activeExam]);

  const startExam = (exam: FinalExamConfig) => {
    setActiveExam(exam);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setArmedSubmit(false);
    setSecondsLeft(exam.durationMinutes * 60);
    setMode('running');
  };

  const viewSavedResult = (exam: FinalExamConfig, rec: ExamResultRecord) => {
    setActiveExam(exam);
    setCurrentResult(rec);
    setMode('result');
  };

  const finalizeExam = (
    exam: FinalExamConfig,
    submittedAnswers: Record<number, number>
  ) => {
    const score = exam.questions.reduce(
      (acc, q, idx) => acc + (submittedAnswers[idx] === q.correct ? 1 : 0),
      0
    );
    const total = exam.questions.length;
    const percentage = Math.round((score / total) * 100);
    const passed = percentage >= exam.passingScore;
    const record: ExamResultRecord = {
      examId: exam.id,
      score,
      total,
      percentage,
      passed,
      completedAt: new Date().toLocaleDateString(
        lang === 'ar' ? 'ar-SY' : 'en-US'
      ),
      answers: submittedAnswers,
    };
    setCurrentResult(record);
    setArmedSubmit(false);
    setMode('result');
    onSaveResult(record);
  };

  const handleSubmitClick = () => {
    if (!activeExam) return;
    if (!armedSubmit) {
      setArmedSubmit(true);
      return;
    }
    finalizeExam(activeExam, answers);
  };

  const downloadReport = () => {
    if (!activeExam || !currentResult) return;
    const lines = [
      'PINK FUTURE — Final Exam Score Report',
      `${activeExam.title[lang]} (${activeExam.code})`,
      `${UI_COPY.examCenter.bestScore[lang]} ${currentResult.score} / ${currentResult.total} (${currentResult.percentage}%)`,
      `${
        currentResult.passed
          ? UI_COPY.examCenter.passedBadge[lang]
          : UI_COPY.examCenter.retryBadge[lang]
      }`,
      `${currentResult.completedAt}`,
      '',
      ...activeExam.questions.map((q, idx) => {
        const chosen = currentResult.answers[idx];
        const chosenTxt =
          typeof chosen === 'number'
            ? q.options[chosen]?.[lang]
            : UI_COPY.examCenter.unanswered[lang];
        const ok = chosen === q.correct ? '✓' : '✗';
        return `${idx + 1}. [${ok}] ${q.q[lang]}\n   ${UI_COPY.examCenter.yourAnswer[lang]} ${chosenTxt}\n   ${UI_COPY.examCenter.correctAnswer[lang]} ${q.options[q.correct][lang]}`;
      }),
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pink-future-${activeExam.id}-result.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#06060b]/90 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="final-exam-modal-title"
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-xl bg-[#13111e] border border-[#ff2d78]/60 shadow-[0_0_40px_rgba(255,45,120,0.28)] flex flex-col"
      >
        {/* Modal Top Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-4 bg-[#13111e] border-b border-[#322742] no-print">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#2a2310] border border-[#ffe04a]/60 flex items-center justify-center text-[#ffe04a] shrink-0">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="final-exam-modal-title"
                className="text-lg sm:text-xl font-extrabold text-[#f2eaf6] truncate"
              >
                {UI_COPY.examCenter.title[lang]}
              </h2>
              <p className="text-xs text-[#b8adc8] truncate">
                {activeExam && mode !== 'hub'
                  ? activeExam.title[lang]
                  : UI_COPY.examCenter.subtitle[lang]}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-md border border-[#322742] bg-[#0d0c15] text-[#f2eaf6] hover:border-[#ff6ba8] flex items-center justify-center cursor-pointer shrink-0"
            aria-label={UI_COPY.examCenter.close[lang]}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 flex flex-col gap-5">
          {/* HUB VIEW: 3 Exam Models */}
          {mode === 'hub' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {FINAL_EXAMS.map((exam) => {
                const rec = savedResults[exam.id];
                return (
                  <div
                    key={exam.id}
                    className="p-5 rounded-lg bg-[#0d0c15] border border-[#322742] flex flex-col gap-3 justify-between"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tabular text-xs font-bold text-[#ffe04a]">
                          {exam.code}
                        </span>
                        <span className="font-mono-tabular text-xs text-[#b8adc8]">
                          {exam.durationMinutes} {UI_COPY.examCenter.minutes[lang]}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#f2eaf6] leading-snug">
                        {exam.title[lang]}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#b8adc8] leading-relaxed">
                        {exam.subtitle[lang]}
                      </p>

                      <div className="text-xs text-[#d5cbe2] pt-1 border-t border-[#322742] flex flex-col gap-1">
                        <span>
                          {exam.questionCount} {UI_COPY.examCenter.questions[lang]} ·{' '}
                          {UI_COPY.examCenter.passing[lang]}{' '}
                          <span className="font-mono-tabular">
                            {exam.passingScore}%
                          </span>
                        </span>
                        <span
                          className={
                            rec
                              ? rec.passed
                                ? 'text-[#00ffcc] font-bold'
                                : 'text-[#ff6ba8] font-bold'
                              : 'text-[#8d829f]'
                          }
                        >
                          {rec
                            ? `${UI_COPY.examCenter.bestScore[lang]} ${rec.score}/${rec.total} (${rec.percentage}%)`
                            : UI_COPY.examCenter.notTaken[lang]}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => startExam(exam)}
                        className="btn-neon btn-neon-accent w-full"
                      >
                        {rec
                          ? UI_COPY.examCenter.retakeExam[lang]
                          : UI_COPY.examCenter.startExam[lang]}
                      </button>
                      {rec && (
                        <button
                          type="button"
                          onClick={() => viewSavedResult(exam, rec)}
                          className="btn-neon btn-neon-cyan w-full !min-h-[38px] text-xs"
                        >
                          <Award className="w-4 h-4" aria-hidden="true" />
                          <span>{UI_COPY.examCenter.reviewAnswers[lang]}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* RUNNING VIEW: Interactive Timed Exam */}
          {mode === 'running' && activeExam && (() => {
            const q = activeExam.questions[currentIdx];
            const chosen = answers[currentIdx];
            const answeredCount = Object.keys(answers).length;
            const isFlagged = Boolean(flagged[currentIdx]);
            const lowTime = secondsLeft < 60;

            return (
              <div className="flex flex-col gap-5">
                {/* Exam Status Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-lg bg-[#0d0c15] border border-[#322742]">
                  <div className="flex items-center gap-4 text-xs sm:text-sm">
                    <span className="font-mono-tabular font-bold text-[#ff6ba8]">
                      {UI_COPY.quiz.questionWord[lang]} {currentIdx + 1}{' '}
                      {UI_COPY.quiz.ofWord[lang]} {activeExam.questions.length}
                    </span>
                    <span className="text-[#b8adc8] font-mono-tabular">
                      {UI_COPY.examCenter.answeredLabel[lang]} {answeredCount}/
                      {activeExam.questions.length}
                    </span>
                  </div>

                  <div
                    className={`inline-flex items-center gap-1.5 font-mono-tabular text-sm font-bold ${
                      lowTime ? 'text-[#ff5252]' : 'text-[#ffe04a]'
                    }`}
                  >
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {UI_COPY.examCenter.timeLeft[lang]}:{' '}
                      {formatTimer(secondsLeft)}
                    </span>
                  </div>
                </div>

                {/* Question Body */}
                <div className="p-5 rounded-lg bg-[#0d0c15] border border-[#322742] flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#00ffcc]">
                      {TOPIC_LABELS[q.topic]?.[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setFlagged((prev) => ({
                          ...prev,
                          [currentIdx]: !prev[currentIdx],
                        }))
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold border cursor-pointer transition-all ${
                        isFlagged
                          ? 'border-[#ffe04a] bg-[#2a2310] text-[#ffe04a]'
                          : 'border-[#322742] bg-[#13111e] text-[#b8adc8] hover:border-[#ffe04a]'
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {isFlagged
                          ? UI_COPY.examCenter.flaggedBtn[lang]
                          : UI_COPY.examCenter.flagBtn[lang]}
                      </span>
                    </button>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#f2eaf6] leading-snug">
                    {q.q[lang]}
                  </h3>

                  <div className="flex flex-col gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const selected = chosen === optIdx;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({
                              ...prev,
                              [currentIdx]: optIdx,
                            }));
                            setArmedSubmit(false);
                          }}
                          className={`flex items-center justify-between gap-3 w-full min-h-[48px] px-4 py-3 rounded-md border text-start text-sm sm:text-[15px] transition-all cursor-pointer ${
                            selected
                              ? 'bg-[#1d182d] border-[#ff2d78] text-[#ff6ba8] shadow-[0_0_14px_rgba(255,45,120,0.3)]'
                              : 'bg-[#13111e] border-[#322742] text-[#f2eaf6] hover:border-[#ff6ba8]'
                          }`}
                        >
                          <span>{opt[lang]}</span>
                          <span
                            className={`w-4 h-4 rounded-full border shrink-0 ${
                              selected
                                ? 'border-[#ff6ba8] bg-[#ff2d78]'
                                : 'border-[#645478]'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Question Navigator Grid */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeExam.questions.map((item, idx) => {
                    const isCurr = idx === currentIdx;
                    const isAns = typeof answers[idx] === 'number';
                    const isFlg = Boolean(flagged[idx]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={`w-9 h-9 rounded text-xs font-mono-tabular font-bold border transition-all cursor-pointer ${
                          isCurr
                            ? 'bg-[#ff2d78] text-[#1a000d] border-[#ff6ba8]'
                            : isFlg
                              ? 'bg-[#2a2310] text-[#ffe04a] border-[#ffe04a]'
                              : isAns
                                ? 'bg-[#0d2424] text-[#00ffcc] border-[#00ffcc]'
                                : 'bg-[#0d0c15] text-[#b8adc8] border-[#322742] hover:border-[#ff6ba8]'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                {/* Exam Navigation & Submit */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#322742]">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setMode('hub')}
                      className="btn-neon !min-h-[40px] text-xs"
                    >
                      {UI_COPY.examCenter.backToList[lang]}
                    </button>
                    <button
                      type="button"
                      disabled={currentIdx === 0}
                      onClick={() => setCurrentIdx((p) => Math.max(0, p - 1))}
                      className="btn-neon !min-h-[40px] text-xs"
                    >
                      {UI_COPY.quiz.prevBtn[lang]}
                    </button>
                    <button
                      type="button"
                      disabled={currentIdx === activeExam.questions.length - 1}
                      onClick={() =>
                        setCurrentIdx((p) =>
                          Math.min(activeExam.questions.length - 1, p + 1)
                        )
                      }
                      className="btn-neon btn-neon-cyan !min-h-[40px] text-xs"
                    >
                      {UI_COPY.quiz.nextBtn[lang]}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleSubmitClick}
                    className={`btn-neon ${
                      armedSubmit ? 'btn-neon-gold' : 'btn-neon-accent'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {armedSubmit
                        ? UI_COPY.examCenter.confirmSubmit[lang]
                        : UI_COPY.examCenter.submitExam[lang]}
                    </span>
                  </button>
                </div>
              </div>
            );
          })()}

          {/* RESULT VIEW: Score Certificate + Topic Breakdown + Answer Review */}
          {mode === 'result' && activeExam && currentResult && (() => {
            const topics: LessonTopicId[] = [
              'politics',
              'sanctions',
              'energy',
              'security',
            ];
            const breakdown = topics
              .map((topicId) => {
                const qs = activeExam.questions
                  .map((q, idx) => ({ q, idx }))
                  .filter((x) => x.q.topic === topicId);
                if (qs.length === 0) return null;
                const correct = qs.filter(
                  (x) => currentResult.answers[x.idx] === x.q.correct
                ).length;
                return {
                  topicId,
                  correct,
                  total: qs.length,
                  pct: Math.round((correct / qs.length) * 100),
                };
              })
              .filter(Boolean) as {
              topicId: LessonTopicId;
              correct: number;
              total: number;
              pct: number;
            }[];

            return (
              <div className="flex flex-col gap-5">
                {/* Summary Score Certificate */}
                <div
                  className="p-6 rounded-xl bg-[#0d0c15] flex flex-wrap items-center justify-between gap-5"
                  style={{
                    border: currentResult.passed
                      ? '1px solid var(--secondary)'
                      : '1px solid var(--primary)',
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-16 h-16 rounded-xl flex items-center justify-center border shrink-0 ${
                        currentResult.passed
                          ? 'bg-[#0d2424] border-[#00ffcc] text-[#00ffcc]'
                          : 'bg-[#2a1016] border-[#ff2d78] text-[#ff6ba8]'
                      }`}
                    >
                      <Award className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <div
                        className={`text-xs font-bold ${
                          currentResult.passed
                            ? 'text-[#00ffcc]'
                            : 'text-[#ff6ba8]'
                        }`}
                      >
                        {currentResult.passed
                          ? UI_COPY.examCenter.passedBadge[lang]
                          : UI_COPY.examCenter.retryBadge[lang]}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold font-mono-tabular text-[#f2eaf6]">
                        {currentResult.score} / {currentResult.total} (
                        {currentResult.percentage}%)
                      </h3>
                      <div className="text-xs text-[#b8adc8]">
                        {activeExam.title[lang]} · {currentResult.completedAt}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 no-print">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="btn-neon btn-neon-cyan !min-h-[40px] text-xs"
                    >
                      <Printer className="w-4 h-4" aria-hidden="true" />
                      <span>{UI_COPY.examCenter.printReport[lang]}</span>
                    </button>
                    <button
                      type="button"
                      onClick={downloadReport}
                      className="btn-neon !min-h-[40px] text-xs"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>{UI_COPY.examCenter.downloadCert[lang]}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => startExam(activeExam)}
                      className="btn-neon btn-neon-accent !min-h-[40px] text-xs"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>{UI_COPY.examCenter.retakeExam[lang]}</span>
                    </button>
                  </div>
                </div>

                {/* Mastery Breakdown by Topic */}
                <div className="p-5 rounded-lg bg-[#0d0c15] border border-[#322742] flex flex-col gap-3">
                  <h4 className="text-sm font-bold text-[#ff6ba8]">
                    {UI_COPY.examCenter.topicBreakdown[lang]}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {breakdown.map((b) => (
                      <div key={b.topicId} className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#f2eaf6] font-semibold">
                            {TOPIC_LABELS[b.topicId]?.[lang]}
                          </span>
                          <span className="font-mono-tabular text-[#00ffcc] font-bold">
                            {b.correct}/{b.total} ({b.pct}%)
                          </span>
                        </div>
                        <div className="w-full h-2.5 rounded bg-[#13111e] border border-[#322742] overflow-hidden">
                          <div
                            className={`h-full ${
                              b.pct >= 70 ? 'bar-fill-cyan' : 'bar-fill-pink'
                            }`}
                            style={{ width: `${b.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Full Answer Review */}
                <div className="flex flex-col gap-3">
                  <h4 className="text-sm font-bold text-[#00ffcc]">
                    {UI_COPY.examCenter.reviewAnswers[lang]}
                  </h4>
                  {activeExam.questions.map((q, idx) => {
                    const userAns = currentResult.answers[idx];
                    const ok = userAns === q.correct;
                    return (
                      <div
                        key={q.id}
                        className="p-4 rounded-lg bg-[#0d0c15] border border-[#322742] flex flex-col gap-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-sm font-bold text-[#f2eaf6]">
                            <span className="font-mono-tabular text-[#ff6ba8] me-1.5">
                              {idx + 1}.
                            </span>
                            {q.q[lang]}
                          </div>
                          {ok ? (
                            <CheckCircle2 className="w-4 h-4 text-[#00ffcc] shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-[#ff5252] shrink-0 mt-0.5" />
                          )}
                        </div>
                        <div className="text-xs text-[#b8adc8]">
                          <strong>{UI_COPY.examCenter.yourAnswer[lang]}</strong>{' '}
                          <span className={ok ? 'text-[#00ffcc]' : 'text-[#ff8585]'}>
                            {typeof userAns === 'number'
                              ? q.options[userAns]?.[lang]
                              : UI_COPY.examCenter.unanswered[lang]}
                          </span>
                        </div>
                        {!ok && (
                          <div className="text-xs text-[#00ffcc]">
                            <strong>
                              {UI_COPY.examCenter.correctAnswer[lang]}
                            </strong>{' '}
                            {q.options[q.correct][lang]}
                          </div>
                        )}
                        <p className="text-xs text-[#d5cbe2] pt-1 border-t border-dashed border-[#322742]">
                          {q.explain[lang]}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-end no-print">
                  <button
                    type="button"
                    onClick={() => setMode('hub')}
                    className="btn-neon"
                  >
                    {UI_COPY.examCenter.backToList[lang]}
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
