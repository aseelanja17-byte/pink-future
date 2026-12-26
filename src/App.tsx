import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Bot,
  Compass,
  Cpu,
  FileText,
  Gamepad2,
  Globe,
  GraduationCap,
  Map as MapIcon,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  LESSON_CHAPTERS,
  PILLARS,
  PRACTICE_QUIZ_SETS,
  UI_COPY,
} from './data/content';
import {
  ExamResultRecord,
  Language,
  LessonTopicId,
  PersistedProgress,
} from './types';
import { ThreeCoreStage } from './components/ThreeCoreStage';
import { DetailedLessonSection } from './components/DetailedLessonSection';
import { ConceptCardsSection } from './components/ConceptCardsSection';
import { TimelineSection } from './components/TimelineSection';
import { CauseEffectLab } from './components/CauseEffectLab';
import { PracticeQuizSection } from './components/PracticeQuizSection';
import { SourcesTable } from './components/SourcesTable';
import { FinalExamModal } from './components/FinalExamModal';
import { EducationalGamesModal } from './components/EducationalGamesModal';
import { MapActivityModal } from './components/MapActivityModal';
import { TopicSummaryModal } from './components/TopicSummaryModal';
import { StudyAssistantModal } from './components/StudyAssistantModal';

const STORAGE_KEY = 'pink_future_syria_bilingual_v1';

const DEFAULT_PROGRESS: PersistedProgress = {
  language: 'ar',
  activePillar: 0,
  visitedPillars: [0],
  reviewedChapters: [],
  activeTimeline: 0,
  factors: [true, true, false],
  practiceAnswers: {},
  note: '',
  finalExamResults: {},
  gameBestScores: {},
};

function loadInitialProgress(): PersistedProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    return {
      language: parsed.language === 'en' ? 'en' : 'ar',
      activePillar:
        typeof parsed.activePillar === 'number' ? parsed.activePillar : 0,
      visitedPillars:
        Array.isArray(parsed.visitedPillars) && parsed.visitedPillars.length > 0
          ? parsed.visitedPillars
          : [0],
      reviewedChapters: Array.isArray(parsed.reviewedChapters)
        ? parsed.reviewedChapters
        : [],
      activeTimeline:
        typeof parsed.activeTimeline === 'number' ? parsed.activeTimeline : 0,
      factors:
        Array.isArray(parsed.factors) && parsed.factors.length === 3
          ? [
              Boolean(parsed.factors[0]),
              Boolean(parsed.factors[1]),
              Boolean(parsed.factors[2]),
            ]
          : [true, true, false],
      practiceAnswers:
        parsed.practiceAnswers && typeof parsed.practiceAnswers === 'object'
          ? parsed.practiceAnswers
          : {},
      note: typeof parsed.note === 'string' ? parsed.note : '',
      finalExamResults:
        parsed.finalExamResults && typeof parsed.finalExamResults === 'object'
          ? parsed.finalExamResults
          : {},
      gameBestScores:
        parsed.gameBestScores && typeof parsed.gameBestScores === 'object'
          ? parsed.gameBestScores
          : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState<PersistedProgress>(loadInitialProgress);
  const [finalModalOpen, setFinalModalOpen] = useState(false);
  const [gamesModalOpen, setGamesModalOpen] = useState(false);
  const [mapModalOpen, setMapModalOpen] = useState(false);
  const [summaryModalOpen, setSummaryModalOpen] = useState(false);
  const [assistantModalOpen, setAssistantModalOpen] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const lang: Language = progress.language;

  // Synchronize HTML lang, dir, and title on language change
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'PINK FUTURE — منصة التعلم ثلاثية الأبعاد | التطورات في سوريا'
        : 'PINK FUTURE — 3D Interactive Learning Platform | Syria 2024–2026';
  }, [lang]);

  // Persist to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const practiceTotals = useMemo(() => {
    let correct = 0;
    let total = 0;
    for (const set of PRACTICE_QUIZ_SETS) {
      total += set.questions.length;
      const ans = progress.practiceAnswers[set.id] ?? {};
      set.questions.forEach((q, idx) => {
        if (ans[idx] === q.correct) correct++;
      });
    }
    return { correct, total };
  }, [progress.practiceAnswers]);

  const bestFinalPct = useMemo(() => {
    const recs = Object.values(progress.finalExamResults);
    if (recs.length === 0) return null;
    return Math.max(...recs.map((r) => r.percentage));
  }, [progress.finalExamResults]);

  const toggleLanguage = () => {
    setProgress((prev) => ({
      ...prev,
      language: prev.language === 'ar' ? 'en' : 'ar',
    }));
  };

  const handleSelectPillar = (index: number) => {
    setProgress((prev) => ({
      ...prev,
      activePillar: index,
      visitedPillars: prev.visitedPillars.includes(index)
        ? prev.visitedPillars
        : [...prev.visitedPillars, index],
    }));
  };

  const handleToggleChapterReviewed = (id: LessonTopicId) => {
    setProgress((prev) => {
      const exists = prev.reviewedChapters.includes(id);
      return {
        ...prev,
        reviewedChapters: exists
          ? prev.reviewedChapters.filter((item) => item !== id)
          : [...prev.reviewedChapters, id],
      };
    });
  };

  const handleSelectTimeline = (index: number) => {
    setProgress((prev) => ({ ...prev, activeTimeline: index }));
  };

  const handleToggleFactor = (index: number) => {
    setProgress((prev) => {
      const next: [boolean, boolean, boolean] = [...prev.factors];
      next[index] = !next[index];
      return { ...prev, factors: next };
    });
  };

  const handlePracticeAnswer = (
    setId: string,
    qIndex: number,
    optIndex: number
  ) => {
    setProgress((prev) => ({
      ...prev,
      practiceAnswers: {
        ...prev.practiceAnswers,
        [setId]: {
          ...(prev.practiceAnswers[setId] ?? {}),
          [qIndex]: optIndex,
        },
      },
    }));
    setStatusMsg(UI_COPY.quiz.savedAuto[lang]);
  };

  const handleResetQuizSet = (setId: string) => {
    setProgress((prev) => {
      const next = { ...prev.practiceAnswers };
      delete next[setId];
      return { ...prev, practiceAnswers: next };
    });
  };

  const handleChangeNote = (val: string) => {
    setProgress((prev) => ({ ...prev, note: val }));
    setStatusMsg(UI_COPY.quiz.noteSaved[lang]);
  };

  const handleSaveFinalResult = (record: ExamResultRecord) => {
    setProgress((prev) => {
      const existing = prev.finalExamResults[record.examId];
      // Keep best percentage (or latest if tied)
      if (existing && existing.percentage > record.percentage) {
        return prev;
      }
      return {
        ...prev,
        finalExamResults: {
          ...prev.finalExamResults,
          [record.examId]: record,
        },
      };
    });
  };

  const handleUpdateGameBestScores = (
    patch: Partial<NonNullable<PersistedProgress['gameBestScores']>>
  ) => {
    setProgress((prev) => ({
      ...prev,
      gameBestScores: {
        ...(prev.gameBestScores ?? {}),
        ...patch,
      },
    }));
  };

  const handleExportSummary = () => {
    const content = [
      lang === 'ar'
        ? 'PINK FUTURE — ملخص الطالب'
        : 'PINK FUTURE — Student Summary',
      lang === 'ar'
        ? 'الوحدة: التطورات الأخيرة في سوريا (2024–2026)'
        : 'Unit: Recent Developments in Syria (2024–2026)',
      `${UI_COPY.hud.pillars[lang]}: ${progress.visitedPillars.length} / ${PILLARS.length}`,
      `${UI_COPY.hud.chapters[lang]}: ${progress.reviewedChapters.length} / ${LESSON_CHAPTERS.length}`,
      `${UI_COPY.hud.score[lang]}: ${practiceTotals.correct} / ${practiceTotals.total}`,
      `${UI_COPY.hud.finals[lang]}: ${bestFinalPct !== null ? `${bestFinalPct}%` : '—'}`,
      '',
      lang === 'ar' ? 'خلاصة الطالب:' : 'Student Reflection:',
      progress.note.trim() ||
        (lang === 'ar'
          ? 'لم تُكتب ملاحظة شخصية بعد.'
          : 'No personal note written yet.'),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      lang === 'ar'
        ? 'pink-future-syria-summary-ar.txt'
        : 'pink-future-syria-summary-en.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatusMsg(UI_COPY.quiz.exportedMsg[lang]);
  };

  const handleResetAll = () => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      language: prev.language,
    }));
    setStatusMsg(UI_COPY.quiz.resetDoneMsg[lang]);
  };

  const navLinks = [
    { href: '#detailed-lesson', label: UI_COPY.nav.lesson[lang] },
    { href: '#concepts', label: UI_COPY.nav.concepts[lang] },
    { href: '#timeline', label: UI_COPY.nav.timeline[lang] },
    { href: '#analysis-lab', label: UI_COPY.nav.lab[lang] },
    { href: '#quizzes', label: UI_COPY.nav.quizzes[lang] },
    { href: '#sources', label: UI_COPY.nav.sources[lang] },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col gap-10 sm:gap-12">
        {/* Top Bar Contract: Brand Wordmark | Concise Nav Links | Language + Final Exams Icon */}
        <header className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#322742] no-print">
          <a
            href="#top"
            className="brand-badge px-3.5 py-1.5 rounded text-sm sm:text-base font-bold whitespace-nowrap shrink-0"
            dir="ltr"
          >
            PINK FUTURE
          </a>

          <nav
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#b8adc8]"
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#ff6ba8] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              className="btn-neon btn-neon-cyan !min-h-[40px] !px-3 text-xs sm:text-sm"
              aria-label={
                lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'
              }
            >
              <Globe className="w-4 h-4" aria-hidden="true" />
              <span>{UI_COPY.langToggle[lang]}</span>
            </button>

            <button
              type="button"
              onClick={() => setMapModalOpen(true)}
              className="btn-neon !min-h-[40px] !px-2.5 text-xs"
              aria-label={UI_COPY.mapActivityBtn[lang]}
              title={UI_COPY.mapActivityBtn[lang]}
            >
              <MapIcon className="w-4 h-4" aria-hidden="true" />
              <span className="hidden xl:inline">
                {UI_COPY.mapActivityBtn[lang]}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSummaryModalOpen(true)}
              className="btn-neon !min-h-[40px] !px-2.5 text-xs"
              aria-label={UI_COPY.topicSummaryBtn[lang]}
              title={UI_COPY.topicSummaryBtn[lang]}
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span className="hidden xl:inline">
                {UI_COPY.topicSummaryBtn[lang]}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setGamesModalOpen(true)}
              className="btn-neon !min-h-[40px] !px-2.5 text-xs"
              aria-label={UI_COPY.educationalGamesBtn[lang]}
              title={UI_COPY.educationalGamesBtn[lang]}
            >
              <Gamepad2 className="w-4 h-4" aria-hidden="true" />
              <span className="hidden xl:inline">
                {UI_COPY.educationalGamesBtn[lang]}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setFinalModalOpen(true)}
              className="btn-neon btn-neon-gold !min-h-[40px] !px-2.5 text-xs"
              aria-label={UI_COPY.finalExamsBtn[lang]}
              title={UI_COPY.finalExamsBtn[lang]}
            >
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">
                {UI_COPY.finalExamsBtn[lang]}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setAssistantModalOpen(true)}
              className="btn-neon btn-neon-accent !min-h-[40px] !px-2.5 text-xs"
              aria-label={UI_COPY.studyAssistantBtn[lang]}
              title={UI_COPY.studyAssistantBtn[lang]}
            >
              <Bot className="w-4 h-4" aria-hidden="true" />
              <span className="hidden xl:inline">
                {UI_COPY.studyAssistantBtn[lang]}
              </span>
            </button>
          </div>
        </header>

        {/* Hero + Interactive 3D Stage */}
        <main id="top" className="flex flex-col gap-12 sm:gap-16">
          <section
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            aria-labelledby="hero-title"
          >
            {/* Copy Column */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold glow-text-pink">
                  <Cpu className="w-4 h-4" aria-hidden="true" />
                  {UI_COPY.hero.kicker[lang]}
                </span>
                <p className="text-xs text-[#b8adc8]">
                  {UI_COPY.brandTitle[lang]} · {UI_COPY.brandSub[lang]}
                </p>
                <h1
                  id="hero-title"
                  className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#f2eaf6] leading-[1.2] text-balance mt-1"
                >
                  {UI_COPY.hero.title[lang]}
                </h1>
              </div>

              <p className="text-base sm:text-lg text-[#b8adc8] leading-relaxed max-w-[60ch]">
                {UI_COPY.hero.leadBefore[lang]}
                <strong className="text-[#ff6ba8] font-bold">
                  {UI_COPY.hero.leadHighlight[lang]}
                </strong>
                {UI_COPY.hero.leadAfter[lang]}
              </p>

              {/* Learning Objectives */}
              <ul
                className="flex flex-col gap-2.5 m-0 p-0 list-none"
                aria-label={
                  lang === 'ar' ? 'أهداف الدرس' : 'Lesson learning objectives'
                }
              >
                {UI_COPY.hero.objectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-md bg-[#0d0c15] border border-[#322742] text-sm text-[#f2eaf6]"
                  >
                    {idx === 0 ? (
                      <Compass
                        className="w-4 h-4 text-[#ff6ba8] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                    ) : idx === 1 ? (
                      <Sparkles
                        className="w-4 h-4 text-[#ff6ba8] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                    ) : (
                      <ShieldCheck
                        className="w-4 h-4 text-[#ff6ba8] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                    )}
                    <span>
                      <strong className="text-[#ffe4ef]">
                        {obj.title[lang]}
                      </strong>{' '}
                      {obj.text[lang]}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Primary Hero Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a href="#detailed-lesson" className="btn-neon btn-neon-accent">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>{UI_COPY.hero.ctaLesson[lang]}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setFinalModalOpen(true)}
                  className="btn-neon btn-neon-gold"
                >
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  <span>{UI_COPY.hero.ctaFinal[lang]}</span>
                </button>
              </div>
            </div>

            {/* 3D Interactive Stage Column */}
            <div className="lg:col-span-6">
              <ThreeCoreStage
                lang={lang}
                pillars={PILLARS}
                activePillar={progress.activePillar}
                onSelectPillar={handleSelectPillar}
              />
            </div>
          </section>

          {/* Student Progress KPI Strip (Below Hero Split) */}
          <section
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
            aria-label={lang === 'ar' ? 'تقدم الطالب' : 'Student progress'}
          >
            <div className="p-4 rounded-lg bg-[#0d0c15] border border-[#322742] flex flex-col gap-1">
              <span className="text-xs text-[#b8adc8]">
                {UI_COPY.hud.pillars[lang]}
              </span>
              <strong className="text-xl sm:text-2xl font-mono-tabular glow-text-pink">
                {progress.visitedPillars.length} / {PILLARS.length}
              </strong>
            </div>

            <div className="p-4 rounded-lg bg-[#0d0c15] border border-[#322742] flex flex-col gap-1">
              <span className="text-xs text-[#b8adc8]">
                {UI_COPY.hud.chapters[lang]}
              </span>
              <strong className="text-xl sm:text-2xl font-mono-tabular glow-text-cyan">
                {progress.reviewedChapters.length} / {LESSON_CHAPTERS.length}
              </strong>
            </div>

            <div className="p-4 rounded-lg bg-[#0d0c15] border border-[#322742] flex flex-col gap-1">
              <span className="text-xs text-[#b8adc8]">
                {UI_COPY.hud.score[lang]}
              </span>
              <strong className="text-xl sm:text-2xl font-mono-tabular glow-text-pink">
                {practiceTotals.correct} / {practiceTotals.total}
              </strong>
            </div>

            <button
              type="button"
              onClick={() => setFinalModalOpen(true)}
              className="p-4 rounded-lg bg-[#161224] border border-[#ffe04a]/45 hover:border-[#ffe04a] text-start flex flex-col gap-1 cursor-pointer transition-all"
            >
              <span className="text-xs text-[#ffe04a] inline-flex items-center gap-1.5 font-semibold">
                <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                {UI_COPY.hud.finals[lang]}
              </span>
              <strong className="text-xl sm:text-2xl font-mono-tabular text-[#ffe04a]">
                {bestFinalPct !== null ? `${bestFinalPct}%` : '—'}
              </strong>
            </button>
          </section>

          {/* NEW: Detailed Lesson Explanation & Key Elements */}
          <DetailedLessonSection
            lang={lang}
            reviewedChapters={progress.reviewedChapters}
            onToggleReviewed={handleToggleChapterReviewed}
          />

          {/* 3D Perspective Concept Cards */}
          <ConceptCardsSection lang={lang} />

          {/* Interactive Timeline */}
          <TimelineSection
            lang={lang}
            activeStep={progress.activeTimeline}
            onSelectStep={handleSelectTimeline}
          />

          {/* Interactive Cause & Effect Lab */}
          <CauseEffectLab
            lang={lang}
            factors={progress.factors}
            onToggleFactor={handleToggleFactor}
          />

          {/* Practice Quizzes (3 sets) + Student Reflection Notepad */}
          <PracticeQuizSection
            lang={lang}
            practiceAnswers={progress.practiceAnswers}
            note={progress.note}
            onAnswer={handlePracticeAnswer}
            onResetSet={handleResetQuizSet}
            onChangeNote={handleChangeNote}
            onExportSummary={handleExportSummary}
            onResetAll={handleResetAll}
            onOpenFinalExams={() => setFinalModalOpen(true)}
            statusMsg={statusMsg}
          />

          {/* Verified Research Sources */}
          <SourcesTable lang={lang} />
        </main>

        {/* Footer */}
        <footer className="border-t border-[#322742] pt-6 pb-10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#b8adc8] no-print">
          <span>{UI_COPY.footer.left[lang]}</span>
          <span>{UI_COPY.footer.right[lang]}</span>
        </footer>
      </div>

      {/* Floating Quick-Access Action Icons (Map, Summary, Games, Final Exams) */}
      <div className="fixed bottom-4 end-4 z-40 flex items-center gap-2 p-1.5 rounded-full bg-[#0d0c15]/95 border border-[#322742] shadow-[0_6px_28px_rgba(0,0,0,0.65)] no-print">
        <button
          type="button"
          onClick={() => setMapModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-full bg-[#13111e] border border-[#ff6ba8]/70 text-[#ff6ba8] hover:scale-105 transition-transform cursor-pointer font-bold text-xs"
          aria-label={UI_COPY.mapActivityBtn[lang]}
          title={UI_COPY.mapActivityBtn[lang]}
        >
          <MapIcon className="w-4 h-4" aria-hidden="true" />
          <span className="hidden md:inline">
            {UI_COPY.mapActivityBtn[lang]}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSummaryModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-full bg-[#13111e] border border-[#ff99c4]/70 text-[#ff99c4] hover:scale-105 transition-transform cursor-pointer font-bold text-xs"
          aria-label={UI_COPY.topicSummaryBtn[lang]}
          title={UI_COPY.topicSummaryBtn[lang]}
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          <span className="hidden md:inline">
            {UI_COPY.topicSummaryBtn[lang]}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setGamesModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-full bg-[#13111e] border border-[#00ffcc]/75 text-[#00ffcc] hover:scale-105 transition-transform cursor-pointer font-bold text-xs"
          aria-label={UI_COPY.educationalGamesBtn[lang]}
          title={UI_COPY.educationalGamesBtn[lang]}
        >
          <Gamepad2 className="w-4 h-4" aria-hidden="true" />
          <span className="hidden md:inline">
            {UI_COPY.educationalGamesBtn[lang]}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setFinalModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-full bg-[#1d182d] border border-[#ffe04a] text-[#ffe04a] hover:scale-105 transition-transform cursor-pointer font-bold text-xs"
          aria-label={UI_COPY.finalExamsBtn[lang]}
          title={UI_COPY.finalExamsBtn[lang]}
        >
          <GraduationCap className="w-4 h-4" aria-hidden="true" />
          <span className="hidden md:inline">
            {UI_COPY.finalExamsBtn[lang]}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setAssistantModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#ff2d78] border border-[#ff6ba8] text-[#1a000d] shadow-[0_0_16px_rgba(255,45,120,0.45)] hover:scale-105 transition-transform cursor-pointer font-bold text-xs"
          aria-label={UI_COPY.studyAssistantBtn[lang]}
          title={UI_COPY.studyAssistantBtn[lang]}
        >
          <Bot className="w-4 h-4" aria-hidden="true" />
          <span className="hidden md:inline">
            {UI_COPY.studyAssistantBtn[lang]}
          </span>
        </button>
      </div>

      {/* Personal Study Assistant Modal */}
      <StudyAssistantModal
        isOpen={assistantModalOpen}
        onClose={() => setAssistantModalOpen(false)}
        lang={lang}
      />

      {/* Interactive Syria Map & Activity Modal */}
      <MapActivityModal
        isOpen={mapModalOpen}
        onClose={() => setMapModalOpen(false)}
        lang={lang}
        bestScore={progress.gameBestScores?.mapActivityBestScore}
        onSaveBestScore={(score) =>
          handleUpdateGameBestScores({ mapActivityBestScore: score })
        }
      />

      {/* Topic Summary Study Sheet Modal */}
      <TopicSummaryModal
        isOpen={summaryModalOpen}
        onClose={() => setSummaryModalOpen(false)}
        lang={lang}
      />

      {/* Educational Games Arcade Modal */}
      <EducationalGamesModal
        isOpen={gamesModalOpen}
        onClose={() => setGamesModalOpen(false)}
        lang={lang}
        bestScores={progress.gameBestScores ?? {}}
        onUpdateBestScores={handleUpdateGameBestScores}
      />

      {/* Final Exams Center Modal */}
      <FinalExamModal
        isOpen={finalModalOpen}
        onClose={() => setFinalModalOpen(false)}
        lang={lang}
        savedResults={progress.finalExamResults}
        onSaveResult={handleSaveFinalResult}
      />
    </div>
  );
}
