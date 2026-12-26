import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Clock,
  Gamepad2,
  Layers,
  ListOrdered,
  RotateCcw,
  Trophy,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { Language } from '../types';

interface GameBestScores {
  matchBestMoves?: number;
  timelineBestAttempts?: number;
  speedBestScore?: number;
}

interface EducationalGamesModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  bestScores: GameBestScores;
  onUpdateBestScores: (patch: Partial<GameBestScores>) => void;
}

type GameMode = 'hub' | 'match' | 'timeline' | 'speed';

interface MatchPair {
  id: string;
  term: { ar: string; en: string };
  def: { ar: string; en: string };
}

const MATCH_PAIRS: MatchPair[] = [
  {
    id: 'caesar',
    term: { ar: 'قانون قيصر', en: 'Caesar Act' },
    def: {
      ar: 'عقوبات أميركية سابقة أُلغيت عام 2025 لفتح باب الاستثمار',
      en: 'Former US sanctions repealed in 2025 to unlock investment',
    },
  },
  {
    id: 'sharaa',
    term: { ar: 'أحمد الشرع', en: 'Ahmed al-Sharaa' },
    def: {
      ar: 'قاد المرحلة الانتقالية وإعادة تفعيل المؤسسات الرسمية',
      en: 'Led the transition and reactivated official state institutions',
    },
  },
  {
    id: 'nsc',
    term: { ar: 'مجلس الأمن القومي', en: 'National Security Council' },
    def: {
      ar: 'هيئة استراتيجية شُكّلت لتنسيق القرار الأمني والسياسي',
      en: 'Strategic body formed to coordinate security and policy',
    },
  },
  {
    id: 'sdf',
    term: { ar: 'قوات سوريا الديمقراطية', en: 'Syrian Democratic Forces' },
    def: {
      ar: 'مجموعة عسكرية ورد تحدي دمجها ضمن مؤسسات الدولة',
      en: 'Armed group cited in the military integration challenge',
    },
  },
  {
    id: 'energy',
    term: { ar: 'استثمارات الطاقة', en: 'Energy Investments' },
    def: {
      ar: 'اتفاقيات بمليارات الدولارات للكهرباء والتنقيب عن النفط',
      en: 'Multi-billion-dollar deals for electricity and oil exploration',
    },
  },
  {
    id: 'pp',
    term: { ar: 'القدرة الشرائية', en: 'Purchasing Power' },
    def: {
      ar: 'قدرة دخل الأسرة على تأمين احتياجاتها اليومية الأساسية',
      en: "A household income's ability to afford daily necessities",
    },
  },
];

interface TimelineItem {
  id: string;
  order: number;
  dateHint: { ar: string; en: string };
  label: { ar: string; en: string };
}

const TIMELINE_ORDER_ITEMS: TimelineItem[] = [
  {
    id: 't1',
    order: 0,
    dateHint: { ar: 'المحطة الأولى', en: 'Milestone 1' },
    label: {
      ar: 'سقوط نظام بشار الأسد في ديسمبر 2024',
      en: 'Fall of the Bashar al-Assad regime (December 2024)',
    },
  },
  {
    id: 't2',
    order: 1,
    dateHint: { ar: 'المحطة الثانية', en: 'Milestone 2' },
    label: {
      ar: 'قيادة أحمد الشرع وتشكيل مجلس الأمن القومي',
      en: 'Ahmed al-Sharaa leadership & National Security Council',
    },
  },
  {
    id: 't3',
    order: 2,
    dateHint: { ar: 'المحطة الثالثة', en: 'Milestone 3' },
    label: {
      ar: 'إلغاء قانون قيصر ورفع العقوبات الدولية الشاملة',
      en: 'Repeal of the Caesar Act & broad international sanctions relief',
    },
  },
  {
    id: 't4',
    order: 3,
    dateHint: { ar: 'المحطة الرابعة', en: 'Milestone 4' },
    label: {
      ar: 'انطلاق مشاريع الطاقة ومواجهة تحديات الدمج العسكري',
      en: 'Launching energy projects alongside military integration tests',
    },
  },
];

interface SpeedStatement {
  text: { ar: string; en: string };
  isTrue: boolean;
  note: { ar: string; en: string };
}

const SPEED_STATEMENTS: SpeedStatement[] = [
  {
    text: {
      ar: 'سقط نظام بشار الأسد في ديسمبر 2024.',
      en: 'The Bashar al-Assad regime fell in December 2024.',
    },
    isTrue: true,
    note: { ar: 'صحيح — نقطة بدء المرحلة الانتقالية.', en: 'True — start of the transition.' },
  },
  {
    text: {
      ar: 'رفضت المملكة المتحدة وكندا رفع أي عقوبات عن سوريا في 2025.',
      en: 'The UK and Canada refused to lift any sanctions on Syria in 2025.',
    },
    isTrue: false,
    note: {
      ar: 'خطأ — شاركت الولايات المتحدة والاتحاد الأوروبي وكندا والمملكة المتحدة في الرفع.',
      en: 'False — the US, EU, Canada, and UK all lifted most broad sanctions.',
    },
  },
  {
    text: {
      ar: 'إلغاء قانون قيصر أتاح توقيع اتفاقيات بمليارات الدولارات للطاقة والكهرباء.',
      en: 'Repealing the Caesar Act unlocked multi-billion-dollar power and energy deals.',
    },
    isTrue: true,
    note: { ar: 'صحيح — أزال العوائق القانونية أمام المستثمرين.', en: 'True — it cleared legal barriers.' },
  },
  {
    text: {
      ar: 'تم حل أزمة القدرة الشرائية بالكامل فور توقيع أول اتفاقية كهرباء.',
      en: 'Purchasing-power challenges vanished instantly after the first power deal.',
    },
    isTrue: false,
    note: {
      ar: 'خطأ — التحسن المعيشي يتطلب وقتاً واستقراراً أمنياً وتنفيذاً مستمراً.',
      en: 'False — living-standard recovery takes sustained time and stability.',
    },
  },
  {
    text: {
      ar: 'شملت المرحلة الانتقالية تشكيل مجلس الأمن القومي وإعادة تفعيل المؤسسات.',
      en: 'The transition formed a National Security Council and reactivated institutions.',
    },
    isTrue: true,
    note: { ar: 'صحيح — ركيزة التنظيم المؤسسي.', en: 'True — core institutional step.' },
  },
  {
    text: {
      ar: 'يُعد دمج قوات سوريا الديمقراطية من التحديات الأمنية التي تناولتها التقارير.',
      en: 'Integrating the SDF was cited as a key security challenge in reports.',
    },
    isTrue: true,
    note: { ar: 'صحيح — من أبرز ملفات الدمج العسكري.', en: 'True — a major integration file.' },
  },
  {
    text: {
      ar: 'لم تتناول تقارير 2025 أي مشاريع للتنقيب عن النفط أو البنية التحتية.',
      en: '2025 reports mentioned no oil exploration or infrastructure projects.',
    },
    isTrue: false,
    note: {
      ar: 'خطأ — ركزت الاتفاقيات على الكهرباء والنفط والبنية التحتية.',
      en: 'False — deals centered on electricity, oil, and infrastructure.',
    },
  },
  {
    text: {
      ar: 'ركزت الحكومة الانتقالية على بناء علاقات إقليمية ودولية جديدة.',
      en: 'The transitional government built new regional and international relations.',
    },
    isTrue: true,
    note: { ar: 'صحيح — جزء من الانفتاح الدبلوماسي.', en: 'True — part of diplomatic reopening.' },
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function EducationalGamesModal({
  isOpen,
  onClose,
  lang,
  bestScores,
  onUpdateBestScores,
}: EducationalGamesModalProps) {
  const [mode, setMode] = useState<GameMode>('hub');

  // Game 1: Concept Match
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const [matchMoves, setMatchMoves] = useState(0);
  const [shuffledDefs, setShuffledDefs] = useState<MatchPair[]>(() =>
    shuffle(MATCH_PAIRS)
  );

  // Game 2: Timeline Builder
  const [timelineItems, setTimelineItems] = useState<TimelineItem[]>(() =>
    shuffle(TIMELINE_ORDER_ITEMS)
  );
  const [timelineChecked, setTimelineChecked] = useState(false);
  const [timelineSolved, setTimelineSolved] = useState(false);
  const [timelineAttempts, setTimelineAttempts] = useState(0);

  // Game 3: Speed True/False
  const [speedTimeLeft, setSpeedTimeLeft] = useState(45);
  const [speedRunning, setSpeedRunning] = useState(false);
  const [speedScore, setSpeedScore] = useState(0);
  const [speedStreak, setSpeedStreak] = useState(0);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [speedDeck, setSpeedDeck] = useState<SpeedStatement[]>(() =>
    shuffle(SPEED_STATEMENTS)
  );
  const [speedFeedback, setSpeedFeedback] = useState<{
    ok: boolean;
    note: string;
  } | null>(null);
  const [speedFinished, setSpeedFinished] = useState(false);

  const isAr = lang === 'ar';

  const copy = useMemo(
    () => ({
      title: isAr ? 'صالة الألعاب التعليمية' : 'Educational Games Arcade',
      subtitle: isAr
        ? 'ثبت معلومات الدرس بطريقة تفاعلية ممتعة واكسر أرقامك القياسية.'
        : 'Reinforce lesson mastery through fun interactive games and beat your high scores.',
      close: isAr ? 'إغلاق' : 'Close',
      back: isAr ? 'العودة لقائمة الألعاب' : 'Back to Games',
      play: isAr ? 'العب الآن' : 'Play Now',
      restart: isAr ? 'إعادة اللعب' : 'Play Again',
      best: isAr ? 'أفضل نتيجة:' : 'Best:',
      noRecord: isAr ? 'لا يوجد رقم مسجل بعد' : 'No score recorded yet',
      // Game 1
      matchTitle: isAr ? '1. مطابقة المفاهيم' : '1. Concept Match',
      matchDesc: isAr
        ? 'صِل كل مصطلح أو شخصية من الدرس بالتعريف الصحيح بأقل عدد من المحاولات.'
        : 'Pair every key lesson term or leader with its exact definition in the fewest moves.',
      moves: isAr ? 'المحاولات:' : 'Moves:',
      matched: isAr ? 'المطابقات:' : 'Matched:',
      matchWin: isAr
        ? 'رائع! طابقت جميع المفاهيم الأساسية بنجاح.'
        : 'Awesome! You matched every core concept accurately.',
      termCol: isAr ? 'المصطلح / الشخصية' : 'Term / Actor',
      defCol: isAr ? 'التعريف الصحيح' : 'Correct Definition',
      // Game 2
      tlTitle: isAr ? '2. رتّب خط الزمن' : '2. Timeline Builder',
      tlDesc: isAr
        ? 'أعد ترتيب المحطات التاريخية الأربع من الأقدم (2024) إلى الأحدث (2026).'
        : 'Reorder the four historic milestones from earliest (2024) to latest (2026).',
      checkOrder: isAr ? 'تحقق من الترتيب' : 'Check Order',
      attempts: isAr ? 'المحاولات:' : 'Attempts:',
      tlCorrect: isAr
        ? 'ترتيب صحيح 100%! تتقن التسلسل الزمني للدرس.'
        : '100% correct sequence! You mastered the lesson chronology.',
      tlWrong: isAr
        ? 'بعض البطاقات ليست في مكانها الصحيح بعد — أعد الترتيب وحاول مجدداً.'
        : 'Some events are out of order — adjust them and check again.',
      // Game 3
      speedTitle: isAr ? '3. تحدي السرعة: صح أم خطأ' : '3. Speed True / False',
      speedDesc: isAr
        ? 'أجب عن أكبر عدد من العبارات خلال 45 ثانية واجمع نقاط السلسلة المتتالية.'
        : 'Answer as many statements as you can in 45 seconds and build combo streaks.',
      score: isAr ? 'النقاط:' : 'Score:',
      streak: isAr ? 'السلسلة:' : 'Streak:',
      trueBtn: isAr ? 'صح ✓' : 'True ✓',
      falseBtn: isAr ? 'خطأ ✗' : 'False ✗',
      timeUp: isAr ? 'انتهى الوقت!' : 'Time is up!',
      finalScore: isAr ? 'نتيجتك النهائية:' : 'Final Score:',
    }),
    [isAr]
  );

  // Escape closes modal
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  // Speed game timer
  useEffect(() => {
    if (!isOpen || mode !== 'speed' || !speedRunning) return;
    if (speedTimeLeft <= 0) {
      setSpeedRunning(false);
      setSpeedFinished(true);
      if (
        typeof bestScores.speedBestScore !== 'number' ||
        speedScore > bestScores.speedBestScore
      ) {
        onUpdateBestScores({ speedBestScore: speedScore });
      }
      return;
    }
    const id = window.setTimeout(() => {
      setSpeedTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [
    isOpen,
    mode,
    speedRunning,
    speedTimeLeft,
    speedScore,
    bestScores.speedBestScore,
    onUpdateBestScores,
  ]);

  // Launch helpers
  const startMatchGame = () => {
    setSelectedTermId(null);
    setMatchedIds([]);
    setWrongFlash(null);
    setMatchMoves(0);
    setShuffledDefs(shuffle(MATCH_PAIRS));
    setMode('match');
  };

  const handleSelectDef = (defPair: MatchPair) => {
    if (!selectedTermId || matchedIds.includes(defPair.id)) return;
    const nextMoves = matchMoves + 1;
    setMatchMoves(nextMoves);

    if (selectedTermId === defPair.id) {
      const nextMatched = [...matchedIds, defPair.id];
      setMatchedIds(nextMatched);
      setSelectedTermId(null);
      setWrongFlash(null);
      if (nextMatched.length === MATCH_PAIRS.length) {
        if (
          typeof bestScores.matchBestMoves !== 'number' ||
          nextMoves < bestScores.matchBestMoves
        ) {
          onUpdateBestScores({ matchBestMoves: nextMoves });
        }
      }
    } else {
      setWrongFlash(defPair.id);
      window.setTimeout(() => setWrongFlash(null), 480);
    }
  };

  const startTimelineGame = () => {
    let scrambled = shuffle(TIMELINE_ORDER_ITEMS);
    // Guarantee it starts scrambled
    if (scrambled.every((it, idx) => it.order === idx)) {
      scrambled = [...scrambled].reverse();
    }
    setTimelineItems(scrambled);
    setTimelineChecked(false);
    setTimelineSolved(false);
    setTimelineAttempts(0);
    setMode('timeline');
  };

  const moveTimelineItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= timelineItems.length) return;
    setTimelineItems((prev) => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[target];
      copy[target] = temp;
      return copy;
    });
    setTimelineChecked(false);
  };

  const checkTimelineOrder = () => {
    const nextAttempts = timelineAttempts + 1;
    setTimelineAttempts(nextAttempts);
    setTimelineChecked(true);
    const ok = timelineItems.every((item, idx) => item.order === idx);
    setTimelineSolved(ok);
    if (ok) {
      if (
        typeof bestScores.timelineBestAttempts !== 'number' ||
        nextAttempts < bestScores.timelineBestAttempts
      ) {
        onUpdateBestScores({ timelineBestAttempts: nextAttempts });
      }
    }
  };

  const startSpeedGame = () => {
    setSpeedDeck(shuffle(SPEED_STATEMENTS));
    setSpeedIndex(0);
    setSpeedScore(0);
    setSpeedStreak(0);
    setSpeedTimeLeft(45);
    setSpeedFeedback(null);
    setSpeedFinished(false);
    setSpeedRunning(true);
    setMode('speed');
  };

  const answerSpeed = (choice: boolean) => {
    if (!speedRunning || speedFinished) return;
    const current = speedDeck[speedIndex % speedDeck.length];
    const ok = choice === current.isTrue;
    if (ok) {
      const nextStreak = speedStreak + 1;
      const bonus = nextStreak >= 3 ? 2 : 1;
      setSpeedScore((s) => s + bonus);
      setSpeedStreak(nextStreak);
      setSpeedFeedback({
        ok: true,
        note: `${bonus > 1 ? `+${bonus} ` : ''}${current.note[lang]}`,
      });
    } else {
      setSpeedStreak(0);
      setSpeedFeedback({ ok: false, note: current.note[lang] });
    }
    setSpeedIndex((i) => i + 1);
  };

  if (!isOpen) return null;

  const currentSpeedItem = speedDeck[speedIndex % speedDeck.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#06060b]/90 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="games-modal-title"
    >
      <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-xl bg-[#13111e] border border-[#00ffcc]/55 shadow-[0_0_40px_rgba(0,255,204,0.2)] flex flex-col">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-4 bg-[#13111e] border-b border-[#322742]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#0d2424] border border-[#00ffcc]/60 flex items-center justify-center text-[#00ffcc] shrink-0">
              <Gamepad2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="games-modal-title"
                className="text-lg sm:text-xl font-extrabold text-[#f2eaf6] truncate"
              >
                {copy.title}
              </h2>
              <p className="text-xs text-[#b8adc8] truncate">{copy.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-md border border-[#322742] bg-[#0d0c15] text-[#f2eaf6] hover:border-[#00ffcc] flex items-center justify-center cursor-pointer shrink-0"
            aria-label={copy.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 flex flex-col gap-5">
          {/* HUB */}
          {mode === 'hub' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Card 1 */}
              <div className="p-5 rounded-lg bg-[#0d0c15] border border-[#322742] flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="w-10 h-10 rounded-md bg-[#1d182d] border border-[#ff2d78]/50 flex items-center justify-center text-[#ff6ba8]">
                    <Layers className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#f2eaf6]">
                    {copy.matchTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#b8adc8] leading-relaxed">
                    {copy.matchDesc}
                  </p>
                  <div className="text-xs pt-2 border-t border-[#322742] text-[#00ffcc] font-mono-tabular">
                    {typeof bestScores.matchBestMoves === 'number'
                      ? `${copy.best} ${bestScores.matchBestMoves} ${isAr ? 'محاولة' : 'moves'}`
                      : copy.noRecord}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={startMatchGame}
                  className="btn-neon btn-neon-accent w-full"
                >
                  {copy.play}
                </button>
              </div>

              {/* Card 2 */}
              <div className="p-5 rounded-lg bg-[#0d0c15] border border-[#322742] flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="w-10 h-10 rounded-md bg-[#0d2424] border border-[#00ffcc]/50 flex items-center justify-center text-[#00ffcc]">
                    <ListOrdered className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#f2eaf6]">
                    {copy.tlTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#b8adc8] leading-relaxed">
                    {copy.tlDesc}
                  </p>
                  <div className="text-xs pt-2 border-t border-[#322742] text-[#00ffcc] font-mono-tabular">
                    {typeof bestScores.timelineBestAttempts === 'number'
                      ? `${copy.best} ${bestScores.timelineBestAttempts} ${isAr ? 'محاولة' : 'tries'}`
                      : copy.noRecord}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={startTimelineGame}
                  className="btn-neon btn-neon-cyan w-full"
                >
                  {copy.play}
                </button>
              </div>

              {/* Card 3 */}
              <div className="p-5 rounded-lg bg-[#0d0c15] border border-[#322742] flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="w-10 h-10 rounded-md bg-[#2a2310] border border-[#ffe04a]/50 flex items-center justify-center text-[#ffe04a]">
                    <Zap className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#f2eaf6]">
                    {copy.speedTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#b8adc8] leading-relaxed">
                    {copy.speedDesc}
                  </p>
                  <div className="text-xs pt-2 border-t border-[#322742] text-[#ffe04a] font-mono-tabular">
                    {typeof bestScores.speedBestScore === 'number'
                      ? `${copy.best} ${bestScores.speedBestScore} pts`
                      : copy.noRecord}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={startSpeedGame}
                  className="btn-neon btn-neon-gold w-full"
                >
                  {copy.play}
                </button>
              </div>
            </div>
          )}

          {/* GAME 1: CONCEPT MATCH */}
          {mode === 'match' && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-lg bg-[#0d0c15] border border-[#322742] text-xs sm:text-sm">
                <div className="flex items-center gap-4 font-mono-tabular">
                  <span className="text-[#ff6ba8] font-bold">
                    {copy.matched} {matchedIds.length}/{MATCH_PAIRS.length}
                  </span>
                  <span className="text-[#b8adc8]">
                    {copy.moves} {matchMoves}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={startMatchGame}
                    className="btn-neon !min-h-[36px] !px-3 text-xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    {copy.restart}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('hub')}
                    className="btn-neon btn-neon-cyan !min-h-[36px] !px-3 text-xs"
                  >
                    {copy.back}
                  </button>
                </div>
              </div>

              {matchedIds.length === MATCH_PAIRS.length && (
                <div className="p-4 rounded-lg bg-[#0d2424] border border-[#00ffcc] text-[#00ffcc] flex items-center gap-3 text-sm font-bold">
                  <Trophy className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>
                    {copy.matchWin} ({matchMoves} {isAr ? 'محاولة' : 'moves'})
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Terms */}
                <div className="flex flex-col gap-2.5">
                  <div className="text-xs font-bold text-[#ff6ba8]">
                    {copy.termCol}
                  </div>
                  {MATCH_PAIRS.map((pair) => {
                    const isMatched = matchedIds.includes(pair.id);
                    const isSelected = selectedTermId === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={isMatched}
                        onClick={() => setSelectedTermId(pair.id)}
                        className={`min-h-[48px] px-4 py-3 rounded-md border text-start text-sm font-bold transition-all ${
                          isMatched
                            ? 'bg-[#0d2424] border-[#00ffcc]/50 text-[#00ffcc] opacity-80 cursor-default'
                            : isSelected
                              ? 'bg-[#1d182d] border-[#ff2d78] text-[#ff6ba8] shadow-[0_0_14px_rgba(255,45,120,0.35)] cursor-pointer'
                              : 'bg-[#0d0c15] border-[#322742] text-[#f2eaf6] hover:border-[#ff6ba8] cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span>{pair.term[lang]}</span>
                          {isMatched && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Definitions */}
                <div className="flex flex-col gap-2.5">
                  <div className="text-xs font-bold text-[#00ffcc]">
                    {copy.defCol}
                  </div>
                  {shuffledDefs.map((pair) => {
                    const isMatched = matchedIds.includes(pair.id);
                    const isWrong = wrongFlash === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={isMatched || !selectedTermId}
                        onClick={() => handleSelectDef(pair)}
                        className={`min-h-[48px] px-4 py-2.5 rounded-md border text-start text-xs sm:text-sm transition-all ${
                          isMatched
                            ? 'bg-[#0d2424] border-[#00ffcc]/50 text-[#00ffcc] opacity-80 cursor-default'
                            : isWrong
                              ? 'bg-[#2a1016] border-[#ff5252] text-[#ff8585]'
                              : selectedTermId
                                ? 'bg-[#0d0c15] border-[#322742] text-[#d5cbe2] hover:border-[#00ffcc] cursor-pointer'
                                : 'bg-[#0d0c15] border-[#322742] text-[#9b90ad] opacity-85 cursor-not-allowed'
                        }`}
                      >
                        {pair.def[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* GAME 2: TIMELINE BUILDER */}
          {mode === 'timeline' && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-lg bg-[#0d0c15] border border-[#322742] text-xs sm:text-sm">
                <span className="font-mono-tabular text-[#00ffcc] font-bold">
                  {copy.attempts} {timelineAttempts}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={startTimelineGame}
                    className="btn-neon !min-h-[36px] !px-3 text-xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    {copy.restart}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('hub')}
                    className="btn-neon btn-neon-cyan !min-h-[36px] !px-3 text-xs"
                  >
                    {copy.back}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                {timelineItems.map((item, idx) => {
                  const isSpotRight = timelineChecked && item.order === idx;
                  const isSpotWrong = timelineChecked && item.order !== idx;
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between gap-3 p-4 rounded-lg border transition-all ${
                        isSpotRight
                          ? 'bg-[#0d2424] border-[#00ffcc]'
                          : isSpotWrong
                            ? 'bg-[#2a1016] border-[#ff5252]'
                            : 'bg-[#0d0c15] border-[#322742]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded bg-[#1d182d] border border-[#ff2d78]/50 text-[#ff6ba8] font-mono-tabular text-sm font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-[#f2eaf6]">
                          {item.label[lang]}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0 || timelineSolved}
                          onClick={() => moveTimelineItem(idx, -1)}
                          aria-label={isAr ? 'نقل للأعلى' : 'Move up'}
                          className="w-9 h-9 rounded border border-[#322742] bg-[#13111e] text-[#f2eaf6] hover:border-[#ff6ba8] disabled:opacity-35 flex items-center justify-center cursor-pointer"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={
                            idx === timelineItems.length - 1 || timelineSolved
                          }
                          onClick={() => moveTimelineItem(idx, 1)}
                          aria-label={isAr ? 'نقل للأسفل' : 'Move down'}
                          className="w-9 h-9 rounded border border-[#322742] bg-[#13111e] text-[#f2eaf6] hover:border-[#ff6ba8] disabled:opacity-35 flex items-center justify-center cursor-pointer"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {timelineChecked && (
                <div
                  className={`p-4 rounded-lg border text-sm font-bold flex items-center gap-2.5 ${
                    timelineSolved
                      ? 'bg-[#0d2424] border-[#00ffcc] text-[#00ffcc]'
                      : 'bg-[#2a1016] border-[#ff5252] text-[#ff8585]'
                  }`}
                >
                  {timelineSolved ? (
                    <Trophy className="w-5 h-5 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 shrink-0" />
                  )}
                  <span>{timelineSolved ? copy.tlCorrect : copy.tlWrong}</span>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={timelineSolved}
                  onClick={checkTimelineOrder}
                  className="btn-neon btn-neon-accent"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  {copy.checkOrder}
                </button>
              </div>
            </div>
          )}

          {/* GAME 3: SPEED TRUE/FALSE */}
          {mode === 'speed' && (
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-lg bg-[#0d0c15] border border-[#322742] text-xs sm:text-sm font-mono-tabular">
                <div className="flex items-center gap-4">
                  <span className="text-[#00ffcc] font-bold">
                    {copy.score} {speedScore}
                  </span>
                  <span className="text-[#ff6ba8] font-bold">
                    {copy.streak} x{speedStreak}
                  </span>
                </div>
                <div
                  className={`inline-flex items-center gap-1.5 font-bold ${
                    speedTimeLeft <= 10 ? 'text-[#ff5252]' : 'text-[#ffe04a]'
                  }`}
                >
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  <span>{speedTimeLeft}s</span>
                </div>
              </div>

              {!speedFinished && currentSpeedItem ? (
                <div className="p-6 rounded-xl bg-[#0d0c15] border border-[#322742] flex flex-col items-center text-center gap-6">
                  <h3 className="text-lg sm:text-2xl font-bold text-[#f2eaf6] max-w-2xl leading-relaxed">
                    {currentSpeedItem.text[lang]}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md">
                    <button
                      type="button"
                      onClick={() => answerSpeed(true)}
                      className="btn-neon btn-neon-cyan min-h-[54px] text-base"
                    >
                      {copy.trueBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => answerSpeed(false)}
                      className="btn-neon min-h-[54px] text-base"
                    >
                      {copy.falseBtn}
                    </button>
                  </div>

                  <div
                    className={`min-h-[1.5rem] text-xs sm:text-sm font-semibold ${
                      speedFeedback
                        ? speedFeedback.ok
                          ? 'text-[#00ffcc]'
                          : 'text-[#ff8585]'
                        : 'text-transparent'
                    }`}
                  >
                    {speedFeedback ? speedFeedback.note : '.'}
                  </div>
                </div>
              ) : (
                <div className="p-7 rounded-xl bg-[#0d0c15] border border-[#ffe04a]/60 flex flex-col items-center text-center gap-4">
                  <Trophy className="w-10 h-10 text-[#ffe04a]" aria-hidden="true" />
                  <h3 className="text-2xl font-extrabold text-[#f2eaf6]">
                    {copy.timeUp}
                  </h3>
                  <div className="text-3xl font-mono-tabular font-extrabold text-[#ffe04a]">
                    {copy.finalScore} {speedScore}
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={startSpeedGame}
                      className="btn-neon btn-neon-gold"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      {copy.restart}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('hub')}
                      className="btn-neon"
                    >
                      {copy.back}
                    </button>
                  </div>
                </div>
              )}

              {!speedFinished && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setSpeedRunning(false);
                      setMode('hub');
                    }}
                    className="btn-neon !min-h-[38px] text-xs"
                  >
                    {copy.back}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
