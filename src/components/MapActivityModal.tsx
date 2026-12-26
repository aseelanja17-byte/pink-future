import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Map as MapIcon,
  MapPin,
  RotateCcw,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { Language } from '../types';

interface MapActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  bestScore?: number;
  onSaveBestScore: (score: number) => void;
}

interface SyriaRegion {
  id: 'damascus' | 'coast' | 'north' | 'energy' | 'northeast';
  x: number;
  y: number;
  color: string;
  name: { ar: string; en: string };
  role: { ar: string; en: string };
  detail: { ar: string; en: string };
  clue: { ar: string; en: string };
}

const SYRIA_REGIONS: SyriaRegion[] = [
  {
    id: 'damascus',
    x: 158,
    y: 256,
    color: '#ff2d78',
    name: { ar: 'دمشق (العاصمة)', en: 'Damascus (Capital)' },
    role: { ar: 'المركز السياسي والمؤسسي', en: 'Political & Institutional Center' },
    detail: {
      ar: 'مقر القيادة الانتقالية برئاسة أحمد الشرع، حيث تُعاد تفعيل الوزارات الرسمية وتنسيق عمل مجلس الأمن القومي وبناء العلاقات الإقليمية والدولية الجديدة.',
      en: 'Seat of the transitional leadership under Ahmed al-Sharaa, reactivating official ministries, coordinating the National Security Council, and leading diplomacy.',
    },
    clue: {
      ar: 'أين تقع نقطة القرار السياسي التي أُعيد فيها تفعيل المؤسسات الرسمية وتشكيل مجلس الأمن القومي؟',
      en: 'Which location hosts the political transition where ministries were reactivated and the National Security Council was formed?',
    },
  },
  {
    id: 'coast',
    x: 132,
    y: 145,
    color: '#00ffcc',
    name: { ar: 'الساحل والموانئ التجارية', en: 'Coastal & Trade Gateways' },
    role: { ar: 'بوابة الانفتاح بعد رفع العقوبات', en: 'Gateway After Sanctions Relief' },
    detail: {
      ar: 'تمثل بوابة سوريا البحرية نحو الأسواق العالمية؛ وقد ساعد إلغاء قانون قيصر ورفع عقوبات الاتحاد الأوروبي وكندا والمملكة المتحدة على تنشيط الشراكات التجارية الدولية.',
      en: 'Syria’s maritime gateway to global trade, directly boosted by repealing the Caesar Act and lifting EU, Canadian, and UK sanctions.',
    },
    clue: {
      ar: 'اضغط على المنطقة التي تمثل البوابة البحرية للتجارة الدولية بعد إلغاء قانون قيصر ورفع العقوبات.',
      en: 'Click the maritime gateway benefiting from global trade reopening after the Caesar Act repeal.',
    },
  },
  {
    id: 'north',
    x: 235,
    y: 92,
    color: '#ffe04a',
    name: { ar: 'المناطق الشمالية وإعادة الإعمار', en: 'Northern Recovery Zones' },
    role: { ar: 'إعادة الإعمار والوضع الإنساني', en: 'Reconstruction & Humanitarian Focus' },
    detail: {
      ar: 'تبرز فيها الحاجة الماسة لمشاريع البنية التحتية والخدمات الأساسية ودعم الوضع الإنساني وتحسين القدرة الشرائية للأسر العائدة والمتضررة.',
      en: 'Areas showing urgent demand for infrastructure restoration, humanitarian support, and stronger household purchasing power.',
    },
    clue: {
      ar: 'حدد المنطقة التي تعكس أولويات إعادة الإعمار والوضع الإنساني وتحسين الخدمات اليومية للمواطنين.',
      en: 'Select the zone illustrating reconstruction needs, humanitarian recovery, and improved daily services.',
    },
  },
  {
    id: 'energy',
    x: 345,
    y: 196,
    color: '#ff6ba8',
    name: { ar: 'حقول الطاقة والنفط الشرقية', en: 'Eastern Energy & Oil Belt' },
    role: { ar: 'التنقيب عن النفط وتوليد الكهرباء', en: 'Oil Exploration & Power Generation' },
    detail: {
      ar: 'محور الاتفاقيات الاستثمارية الجديدة بمليارات الدولارات لتطوير التنقيب عن النفط وتأهيل محطات الكهرباء لدعم الإنتاج وإعادة الإعمار.',
      en: 'Focus of multi-billion-dollar investment contracts for oil exploration and electricity grid rehabilitation supporting reconstruction.',
    },
    clue: {
      ar: 'أين تتركز مشاريع التنقيب عن النفط واتفاقيات الطاقة التي أتاحها رفع العقوبات الدولية؟',
      en: 'Where are oil exploration and major energy investment projects concentrated after sanctions relief?',
    },
  },
  {
    id: 'northeast',
    x: 412,
    y: 86,
    color: '#b388ff',
    name: { ar: 'شمال شرق سوريا', en: 'Northeast Syria' },
    role: { ar: 'تحدي الدمج العسكري', en: 'Military Integration Challenge' },
    detail: {
      ar: 'تشهد أحد أهم التحديات الأمنية في المرحلة الانتقالية، وهو استكمال دمج القوات والمجموعات العسكرية ومنها قوات سوريا الديمقراطية (قسد) ضمن مؤسسات الدولة.',
      en: 'A focal point of the transition’s core security test: integrating armed groups including the Syrian Democratic Forces (SDF) into state institutions.',
    },
    clue: {
      ar: 'اضغط على المنطقة المرتبطة بتحدي دمج قوات سوريا الديمقراطية ضمن مؤسسات الدولة الموحدة.',
      en: 'Click the region tied to integrating the Syrian Democratic Forces (SDF) into unified state institutions.',
    },
  },
];

// Stylized illustrative outline polygon of Syria (viewBox 0 0 540 340)
const SYRIA_OUTLINE_PATH =
  'M 128,108 L 156,96 L 204,88 L 246,80 L 306,74 L 368,66 L 444,58 L 468,68 L 448,118 L 424,162 L 408,205 L 352,238 L 272,276 L 208,304 L 158,308 L 138,286 L 146,246 L 122,202 L 116,158 Z';

export function MapActivityModal({
  isOpen,
  onClose,
  lang,
  bestScore,
  onSaveBestScore,
}: MapActivityModalProps) {
  const [tab, setTab] = useState<'explore' | 'activity'>('explore');
  const [selectedId, setSelectedId] = useState<SyriaRegion['id']>('damascus');

  // Activity state
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [pickedId, setPickedId] = useState<SyriaRegion['id'] | null>(null);
  const [finished, setFinished] = useState(false);

  const isAr = lang === 'ar';
  const activeRegion =
    SYRIA_REGIONS.find((r) => r.id === selectedId) ?? SYRIA_REGIONS[0];
  const currentTarget = SYRIA_REGIONS[step] ?? SYRIA_REGIONS[0];

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const startActivity = () => {
    setStep(0);
    setScore(0);
    setAnswered(false);
    setPickedId(null);
    setFinished(false);
    setTab('activity');
  };

  const handleMarkerClick = (region: SyriaRegion) => {
    if (tab === 'explore') {
      setSelectedId(region.id);
      return;
    }
    if (answered || finished) return;
    setPickedId(region.id);
    setAnswered(true);
    if (region.id === currentTarget.id) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextStep = () => {
    if (step + 1 >= SYRIA_REGIONS.length) {
      setFinished(true);
      if (typeof bestScore !== 'number' || score > bestScore) {
        onSaveBestScore(score);
      }
      return;
    }
    setStep((prev) => prev + 1);
    setAnswered(false);
    setPickedId(null);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#06060b]/90 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="map-modal-title"
    >
      <div className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-xl bg-[#13111e] border border-[#ff2d78]/55 shadow-[0_0_40px_rgba(255,45,120,0.24)] flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-4 bg-[#13111e] border-b border-[#322742]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#1d182d] border border-[#ff6ba8]/60 flex items-center justify-center text-[#ff6ba8] shrink-0">
              <MapIcon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="map-modal-title"
                className="text-lg sm:text-xl font-extrabold text-[#f2eaf6] truncate"
              >
                {isAr
                  ? 'خريطة سوريا التفاعلية والنشاط التطبيقي'
                  : 'Interactive Syria Map & Activity'}
              </h2>
              <p className="text-xs text-[#b8adc8] truncate">
                {isAr
                  ? 'خريطة تعليمية تخطيطية لاستكشاف المحاور الجغرافية وربطها بأحداث الدرس.'
                  : 'Schematic educational map linking key regions to lesson developments.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-md border border-[#322742] bg-[#0d0c15] text-[#f2eaf6] hover:border-[#ff6ba8] flex items-center justify-center cursor-pointer shrink-0"
            aria-label={isAr ? 'إغلاق' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switch */}
        <div className="px-5 pt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 p-1 rounded-lg bg-[#0d0c15] border border-[#322742]">
            <button
              type="button"
              onClick={() => setTab('explore')}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold cursor-pointer transition-all ${
                tab === 'explore'
                  ? 'bg-[#ff2d78] text-[#1a000d]'
                  : 'text-[#b8adc8] hover:text-[#f2eaf6]'
              }`}
            >
              {isAr ? 'استكشاف الخريطة' : 'Explore Map'}
            </button>
            <button
              type="button"
              onClick={startActivity}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold cursor-pointer transition-all ${
                tab === 'activity'
                  ? 'bg-[#00ffcc] text-[#051a16]'
                  : 'text-[#b8adc8] hover:text-[#f2eaf6]'
              }`}
            >
              {isAr ? 'نشاط حدد على الخريطة' : 'Locate Activity'}
            </button>
          </div>

          <div className="text-xs font-mono-tabular text-[#00ffcc]">
            {typeof bestScore === 'number'
              ? `${isAr ? 'أفضل نتيجة بالنشاط:' : 'Best Activity Score:'} ${bestScore}/${SYRIA_REGIONS.length}`
              : isAr
                ? 'اضغط على النقاط المضيئة داخل الخريطة'
                : 'Click the glowing points on the map'}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* SVG Map Stage */}
          <div className="lg:col-span-7 p-4 rounded-xl bg-[#0d0c15] border border-[#322742] flex flex-col gap-3">
            <svg
              viewBox="0 0 540 340"
              className="w-full h-auto block rounded-lg bg-[#06060b]"
              role="img"
              aria-label={
                isAr
                  ? 'خريطة تخطيطية تفاعلية لمناطق التطور الرئيسية في سوريا'
                  : 'Interactive schematic map of key development regions in Syria'
              }
            >
              <defs>
                <pattern
                  id="map-grid"
                  width="30"
                  height="30"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 30 0 L 0 0 0 30"
                    fill="none"
                    stroke="#322742"
                    strokeWidth="0.6"
                    strokeOpacity="0.45"
                  />
                </pattern>
                <radialGradient id="syria-fill" cx="50%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="#1d182d" />
                  <stop offset="100%" stopColor="#100d1b" />
                </radialGradient>
              </defs>

              <rect width="540" height="340" fill="url(#map-grid)" />

              {/* Subtle Euphrates river schematic line */}
              <path
                d={SYRIA_OUTLINE_PATH}
                fill="url(#syria-fill)"
                stroke="#ff2d78"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M 272,78 C 288,118 318,140 356,168 C 384,188 402,202 412,210"
                fill="none"
                stroke="#00ffcc"
                strokeWidth="1.6"
                strokeOpacity="0.35"
                strokeDasharray="4 4"
              />

              {/* Subtle Mediterranean label */}
              <text
                x="56"
                y="156"
                fill="#645478"
                fontSize="11"
                fontFamily="Cairo, sans-serif"
                textAnchor="middle"
              >
                {isAr ? 'البحر المتوسط' : 'Mediterranean'}
              </text>

              {/* Connecting lines between Damascus and other hubs */}
              {SYRIA_REGIONS.filter((r) => r.id !== 'damascus').map((r) => (
                <line
                  key={`line-${r.id}`}
                  x1="158"
                  y1="256"
                  x2={r.x}
                  y2={r.y}
                  stroke="#645478"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                  strokeOpacity="0.55"
                />
              ))}

              {/* Region Markers */}
              {SYRIA_REGIONS.map((region) => {
                const isSelected = tab === 'explore' && region.id === selectedId;
                const isCorrectTarget =
                  tab === 'activity' && answered && region.id === currentTarget.id;
                const isWrongPick =
                  tab === 'activity' &&
                  answered &&
                  pickedId === region.id &&
                  region.id !== currentTarget.id;

                const markerColor = isCorrectTarget
                  ? '#00ffcc'
                  : isWrongPick
                    ? '#ff5252'
                    : isSelected
                      ? '#00ffcc'
                      : region.color;

                return (
                  <g
                    key={region.id}
                    onClick={() => handleMarkerClick(region)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleMarkerClick(region);
                      }
                    }}
                    aria-label={region.name[lang]}
                  >
                    <circle
                      cx={region.x}
                      cy={region.y}
                      r={isSelected || isCorrectTarget ? 22 : 17}
                      fill={markerColor}
                      fillOpacity={isSelected || isCorrectTarget ? 0.28 : 0.16}
                    />
                    <circle
                      cx={region.x}
                      cy={region.y}
                      r="9"
                      fill={markerColor}
                      stroke="#06060b"
                      strokeWidth="2"
                    />
                    {tab === 'explore' && (
                      <text
                        x={region.x}
                        y={region.y + 27}
                        fill="#f2eaf6"
                        fontSize="11"
                        fontWeight="700"
                        textAnchor="middle"
                        fontFamily="Cairo, Sora, sans-serif"
                      >
                        {region.name[lang].split(' ')[0]}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#b8adc8]">
              <span className="inline-flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-[#00ffcc]" aria-hidden="true" />
                {isAr
                  ? 'خريطة توضيحية مبسطة للأغراض التعليمية'
                  : 'Simplified illustrative map for educational study'}
              </span>
              {tab === 'activity' && !finished && (
                <span className="font-mono-tabular text-[#ffe04a]">
                  {isAr
                    ? `السؤال ${step + 1} من ${SYRIA_REGIONS.length}`
                    : `Item ${step + 1} of ${SYRIA_REGIONS.length}`}
                </span>
              )}
            </div>
          </div>

          {/* Side Panel: Region Details OR Activity Prompt */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {tab === 'explore' ? (
              <>
                <div className="p-5 rounded-xl bg-[#0d0c15] border border-[#00ffcc]/40 flex flex-col gap-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00ffcc]">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>{activeRegion.role[lang]}</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-[#f2eaf6]">
                    {activeRegion.name[lang]}
                  </h3>
                  <p className="text-sm text-[#d5cbe2] leading-relaxed">
                    {activeRegion.detail[lang]}
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  {SYRIA_REGIONS.map((r) => {
                    const active = r.id === selectedId;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setSelectedId(r.id)}
                        className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-md border text-start text-sm font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#1d182d] border-[#ff2d78] text-[#ff6ba8]'
                            : 'bg-[#0d0c15] border-[#322742] text-[#f2eaf6] hover:border-[#ff6ba8]'
                        }`}
                      >
                        <span>{r.name[lang]}</span>
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: r.color }}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </>
            ) : !finished ? (
              <div className="p-5 rounded-xl bg-[#0d0c15] border border-[#ff2d78]/45 flex flex-col gap-4">
                <div className="flex items-center justify-between text-xs font-mono-tabular">
                  <span className="text-[#ff6ba8] font-bold">
                    {isAr
                      ? `مهمة ${step + 1} / ${SYRIA_REGIONS.length}`
                      : `Task ${step + 1} / ${SYRIA_REGIONS.length}`}
                  </span>
                  <span className="text-[#00ffcc] font-bold">
                    {isAr ? `النقاط: ${score}` : `Score: ${score}`}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#f2eaf6] leading-relaxed">
                  {currentTarget.clue[lang]}
                </h3>

                <p className="text-xs text-[#b8adc8]">
                  {isAr
                    ? 'انقر مباشرة على النقطة الصحيحة في الخريطة المجاورة.'
                    : 'Click directly on the matching glowing point on the map.'}
                </p>

                {answered && (
                  <div
                    className={`p-3.5 rounded-lg border text-xs sm:text-sm leading-relaxed flex flex-col gap-1.5 ${
                      pickedId === currentTarget.id
                        ? 'bg-[#0d2424] border-[#00ffcc] text-[#e0fff8]'
                        : 'bg-[#2a1016] border-[#ff5252] text-[#ffe5e5]'
                    }`}
                  >
                    <div className="font-bold flex items-center gap-1.5">
                      {pickedId === currentTarget.id ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 shrink-0" />
                      )}
                      <span>
                        {pickedId === currentTarget.id
                          ? isAr
                            ? 'إجابة صحيحة!'
                            : 'Correct location!'
                          : isAr
                            ? `الموقع الصحيح هو: ${currentTarget.name.ar}`
                            : `Correct location: ${currentTarget.name.en}`}
                      </span>
                    </div>
                    <span className="opacity-90">
                      {currentTarget.detail[lang]}
                    </span>
                  </div>
                )}

                {answered && (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="btn-neon btn-neon-accent w-full"
                  >
                    {step + 1 >= SYRIA_REGIONS.length
                      ? isAr
                        ? 'عرض النتيجة النهائية'
                        : 'Show Final Score'
                      : isAr
                        ? 'السؤال التالي'
                        : 'Next Location'}
                  </button>
                )}
              </div>
            ) : (
              <div className="p-6 rounded-xl bg-[#0d0c15] border border-[#ffe04a]/60 flex flex-col items-center text-center gap-4">
                <Trophy className="w-10 h-10 text-[#ffe04a]" aria-hidden="true" />
                <h3 className="text-xl font-extrabold text-[#f2eaf6]">
                  {isAr ? 'أتممت نشاط الخريطة!' : 'Map Activity Complete!'}
                </h3>
                <div className="text-3xl font-mono-tabular font-extrabold text-[#00ffcc]">
                  {score} / {SYRIA_REGIONS.length}
                </div>
                <div className="flex flex-wrap justify-center gap-2.5 w-full pt-2">
                  <button
                    type="button"
                    onClick={startActivity}
                    className="btn-neon btn-neon-accent"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    {isAr ? 'إعادة النشاط' : 'Play Again'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('explore')}
                    className="btn-neon"
                  >
                    {isAr ? 'استكشاف الخريطة' : 'Explore Map'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
