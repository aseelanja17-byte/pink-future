import { useEffect } from 'react';
import {
  CheckCircle2,
  Download,
  FileText,
  Printer,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { LESSON_CHAPTERS, TIMELINE_STEPS } from '../data/content';
import { Language } from '../types';

interface TopicSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export function TopicSummaryModal({
  isOpen,
  onClose,
  lang,
}: TopicSummaryModalProps) {
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleDownloadSummary = () => {
    const lines = [
      isAr
        ? 'PINK FUTURE — ورقة تلخيص الموضوع (سوريا 2024–2026)'
        : 'PINK FUTURE — Topic Study Summary (Syria 2024–2026)',
      '======================================================',
      '',
      isAr ? '1. الخلاصة العامة:' : '1. Overview:',
      isAr
        ? 'عقب سقوط نظام بشار الأسد في ديسمبر 2024، دخلت سوريا مرحلة انتقالية بقيادة أحمد الشرع ركزت على إعادة تفعيل المؤسسات، إلغاء قانون قيصر ورفع العقوبات الدولية في 2025، وإطلاق مشاريع الطاقة والكهرباء والنفط بمليارات الدولارات، بالتوازي مع تحديات الدمج العسكري والوضع الإنساني والقدرة الشرائية.'
        : 'Following the fall of the Bashar al-Assad regime in December 2024, Syria entered a transitional phase under Ahmed al-Sharaa focused on reactivating institutions, repealing the Caesar Act and lifting international sanctions in 2025, and launching multi-billion-dollar energy projects alongside military integration and humanitarian challenges.',
      '',
      isAr ? '2. أهم المحاور:' : '2. Core Pillars:',
      ...LESSON_CHAPTERS.map(
        (c) => `- ${c.number}. ${c.title[lang]}: ${c.takeaway[lang]}`
      ),
      '',
      isAr ? '3. خط الزمن السريع:' : '3. Key Timeline:',
      ...TIMELINE_STEPS.map((t) => `- ${t.date[lang]}: ${t.shortTitle[lang]}`),
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = isAr
      ? 'syria-topic-summary-ar.txt'
      : 'syria-topic-summary-en.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  const opportunities = isAr
    ? [
        'إعادة تفعيل مؤسسات الدولة وتشكيل مجلس الأمن القومي.',
        'إلغاء قانون قيصر ورفع عقوبات الولايات المتحدة والاتحاد الأوروبي وكندا والمملكة المتحدة.',
        'اتفاقيات استثمارية بمليارات الدولارات للكهرباء والتنقيب عن النفط والبنية التحتية.',
        'عودة سوريا تدريجياً إلى المحيطين الإقليمي والدولي.',
      ]
    : [
        'Reactivating official state institutions and forming the National Security Council.',
        'Repealing the Caesar Act and lifting US, EU, Canadian, and UK broad sanctions.',
        'Multi-billion-dollar deals for electricity generation, oil exploration, and infrastructure.',
        'Gradual reintegration into regional and international diplomacy.',
      ];

  const challenges = isAr
    ? [
        'استكمال دمج القوات والمجموعات العسكرية (مثل قوات سوريا الديمقراطية) في مؤسسات الدولة.',
        'ضخامة احتياجات إعادة الإعمار والبنية التحتية المتضررة.',
        'تحديات الوضع الإنساني واستقرار الخدمات اليومية.',
        'تحسين القدرة الشرائية للأسر والمواطنين.',
      ]
    : [
        'Completing military integration of armed groups (such as the SDF) into state institutions.',
        'Vast reconstruction costs across damaged infrastructure.',
        'Ongoing humanitarian pressures and public service recovery.',
        'Strengthening household purchasing power and daily affordability.',
      ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#06060b]/90 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="summary-modal-title"
    >
      <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-xl bg-[#13111e] border border-[#ff6ba8]/55 shadow-[0_0_40px_rgba(255,107,168,0.22)] flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-4 bg-[#13111e] border-b border-[#322742] no-print">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#1d182d] border border-[#ff6ba8]/60 flex items-center justify-center text-[#ff6ba8] shrink-0">
              <FileText className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="summary-modal-title"
                className="text-lg sm:text-xl font-extrabold text-[#f2eaf6] truncate"
              >
                {isAr
                  ? 'تلخيص الموضوع — ورقة المراجعة السريعة'
                  : 'Topic Summary — Quick Study Sheet'}
              </h2>
              <p className="text-xs text-[#b8adc8] truncate">
                {isAr
                  ? 'كل ما تحتاج مراجعته قبل الاختبار النهائي في صفحة واحدة منظمة.'
                  : 'Everything you need to review before the final exam on one structured sheet.'}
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

        {/* Body */}
        <div className="p-5 sm:p-6 flex flex-col gap-6">
          {/* Top Overview */}
          <div className="p-5 rounded-xl bg-[#0d0c15] border border-[#322742] flex flex-col gap-2">
            <span className="text-xs font-bold text-[#ff6ba8]">
              {isAr ? 'الفكرة المحورية للدرس' : 'Central Lesson Thesis'}
            </span>
            <p className="text-sm sm:text-base text-[#f2eaf6] leading-[1.8]">
              {isAr
                ? 'بعد سقوط نظام بشار الأسد في ديسمبر 2024، انتقلت سوريا إلى مرحلة انتقالية بقيادة أحمد الشرع توازن بين فرص كبرى (إلغاء قانون قيصر ورفع العقوبات الدولية واستثمارات الطاقة) وتحديات حساسة (الدمج العسكري والوضع الإنساني والقدرة الشرائية).'
                : 'After the fall of Bashar al-Assad in December 2024, Syria moved into a transitional phase led by Ahmed al-Sharaa balancing major opportunities (Caesar Act repeal, sanctions relief, energy investment) with sensitive challenges (military integration, humanitarian recovery, purchasing power).'}
            </p>
          </div>

          {/* 4-Pillar Mini Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {LESSON_CHAPTERS.map((chap) => (
              <div
                key={chap.id}
                className="p-4 rounded-lg bg-[#0d0c15] border border-[#322742] flex flex-col gap-1.5"
              >
                <div className="text-xs font-mono-tabular font-bold text-[#00ffcc]">
                  {chap.number} · {chap.timeframe[lang]}
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[#f2eaf6]">
                  {chap.title[lang]}
                </h3>
                <p className="text-xs sm:text-sm text-[#b8adc8] leading-relaxed">
                  {chap.takeaway[lang]}
                </p>
              </div>
            ))}
          </div>

          {/* Opportunities vs Challenges Table */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#0d2424]/45 border border-[#00ffcc]/45 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#00ffcc]">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>{isAr ? 'أبرز الفرص والإنجازات' : 'Key Opportunities & Gains'}</span>
              </div>
              <ul className="flex flex-col gap-2 m-0 p-0 list-none text-xs sm:text-sm text-[#e0fff8]">
                {opportunities.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00ffcc] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[#2a1016]/45 border border-[#ff2d78]/45 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#ff6ba8]">
                <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                <span>{isAr ? 'أبرز التحديات القائمة' : 'Key Remaining Challenges'}</span>
              </div>
              <ul className="flex flex-col gap-2 m-0 p-0 list-none text-xs sm:text-sm text-[#ffe4ef]">
                {challenges.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#ff6ba8] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick Timeline Strip */}
          <div className="p-4 rounded-xl bg-[#0d0c15] border border-[#322742] flex flex-col gap-3">
            <h3 className="text-sm font-bold text-[#ffe04a]">
              {isAr ? 'تسلسل التواريخ المهمة للامتحان' : 'Exam Quick Timeline'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {TIMELINE_STEPS.map((step, i) => (
                <div
                  key={i}
                  className="p-3 rounded-md bg-[#13111e] border border-[#322742] flex flex-col gap-1"
                >
                  <span className="font-mono-tabular text-xs font-bold text-[#ff6ba8]">
                    {step.date[lang]}
                  </span>
                  <span className="text-xs text-[#f2eaf6] leading-snug">
                    {step.shortTitle[lang]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[#322742] no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-neon btn-neon-cyan"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>{isAr ? 'طباعة التلخيص' : 'Print Summary'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadSummary}
              className="btn-neon btn-neon-accent"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{isAr ? 'تنزيل ورقة التلخيص' : 'Download Sheet'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
