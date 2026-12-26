import {
  ConceptCardItem,
  FinalExamConfig,
  GlossaryItem,
  LabFactorItem,
  LessonChapter,
  LocalizedText,
  PillarItem,
  PracticeQuizSet,
  QuizQuestion,
  SourceRow,
  TimelineStepItem,
} from '../types';

export const UI_COPY = {
  brandTitle: {
    ar: 'منصة المستقبل الوردي التعليمية ثلاثية الأبعاد',
    en: 'PINK FUTURE 3D Interactive Learning Platform',
  },
  brandSub: {
    ar: 'وحدة التاريخ المعاصر والجغرافيا السياسية · الصفوف الإعدادية (7–9)',
    en: 'Contemporary History & Geopolitics Unit · Grades 7–9',
  },
  langToggle: {
    ar: 'English',
    en: 'العربية',
  },
  finalExamsBtn: {
    ar: 'الاختبارات النهائية',
    en: 'Final Exams',
  },
  educationalGamesBtn: {
    ar: 'ألعاب تعليمية',
    en: 'Games',
  },
  mapActivityBtn: {
    ar: 'خريطة ونشاط',
    en: 'Map & Activity',
  },
  topicSummaryBtn: {
    ar: 'تلخيص الموضوع',
    en: 'Summary',
  },
  studyAssistantBtn: {
    ar: 'المساعد الشخصي',
    en: 'Assistant',
  },
  nav: {
    lesson: { ar: 'الشرح التفصيلي', en: 'Detailed Lesson' },
    concepts: { ar: 'المفاهيم', en: 'Concepts' },
    timeline: { ar: 'خط الزمن', en: 'Timeline' },
    lab: { ar: 'مختبر التحليل', en: 'Analysis Lab' },
    quizzes: { ar: 'الاختبارات', en: 'Quizzes' },
    sources: { ar: 'المصادر', en: 'Sources' },
  },
  hud: {
    pillars: { ar: 'المحاور المستكشفة', en: 'Pillars Explored' },
    chapters: { ar: 'الدروس المكتملة', en: 'Lessons Reviewed' },
    score: { ar: 'نتيجة التدريب', en: 'Practice Score' },
    finals: { ar: 'أفضل نتيجة نهائية', en: 'Best Final Score' },
  },
  hero: {
    kicker: {
      ar: 'مختبر التعلّم التفاعلي · سوريا 2024–2026',
      en: 'Interactive Learning Lab · Syria 2024–2026',
    },
    title: {
      ar: 'التحوّل التاريخي في سوريا: من المرحلة الانتقالية إلى آفاق إعادة الإعمار',
      en: "Syria's Historic Transition: From Interim Rule to Reconstruction Horizons",
    },
    leadBefore: {
      ar: 'عقب سقوط نظام بشار الأسد في ',
      en: 'Following the fall of the Bashar al-Assad regime in ',
    },
    leadHighlight: {
      ar: 'ديسمبر 2024',
      en: 'December 2024',
    },
    leadAfter: {
      ar: '، دخلت سوريا مرحلة انتقالية غير مسبوقة جمعت بين إعادة بناء مؤسسات الدولة، ورفع العقوبات الدولية، وانطلاق مشاريع الطاقة، في مواجهة تحديات أمنية واقتصادية دقيقة.',
      en: ', Syria entered an unprecedented transitional phase combining state-institution rebuilding, international sanctions relief, and energy investment initiatives alongside delicate security and economic challenges.',
    },
    ctaLesson: { ar: 'ابدأ الشرح التفصيلي', en: 'Start Detailed Lesson' },
    ctaFinal: { ar: 'الانتقال للاختبارات النهائية', en: 'Open Final Exams' },
    objectives: [
      {
        title: { ar: 'الهدف الأول:', en: 'Objective 1:' },
        text: {
          ar: 'فهم ملامح المرحلة الانتقالية في سوريا بقيادة أحمد الشرع وإعادة تفعيل المؤسسات الرسمية.',
          en: "Understand Syria's transitional phase under Ahmed al-Sharaa and the reactivation of official state institutions.",
        },
      },
      {
        title: { ar: 'الهدف الثاني:', en: 'Objective 2:' },
        text: {
          ar: 'استيعاب أثر إلغاء قانون قيصر ورفع عقوبات الاتحاد الأوروبي على الطاقة والبنية التحتية.',
          en: 'Analyze the impact of repealing the Caesar Act and lifting EU sanctions on energy and infrastructure.',
        },
      },
      {
        title: { ar: 'الهدف الثالث:', en: 'Objective 3:' },
        text: {
          ar: 'تحليل تحديات دمج القوات العسكرية والوضع الإنساني والقدرة الشرائية للمواطنين.',
          en: 'Evaluate the challenges of military integration, humanitarian recovery, and household purchasing power.',
        },
      },
    ],
  },
  stage3d: {
    kicker: { ar: 'نواة الفهم ثلاثية الأبعاد', en: '3D Interactive Core' },
    heading: {
      ar: 'استكشف ركائز المرحلة الانتقالية',
      en: 'Explore the Pillars of Transition',
    },
    pauseAuto: { ar: 'إيقاف التدوير التلقائي', en: 'Pause Auto-Rotate' },
    startAuto: { ar: 'تشغيل التدوير التلقائي', en: 'Start Auto-Rotate' },
    dragHint: {
      ar: 'اسحب للتدوير ثلاثي الأبعاد · انقر على أي عقدة مضيئة',
      en: 'Drag to orbit in 3D · Click any glowing node',
    },
    autoMode: { ar: 'وضع: تدوير تلقائي', en: 'Mode: Auto-Rotate' },
    manualMode: { ar: 'وضع: تدوير يدوي', en: 'Mode: Manual Orbit' },
  },
  detailedLesson: {
    kicker: {
      ar: 'الشرح التفصيلي للدرس وأهم العناصر',
      en: 'Detailed Lesson Explanation & Key Elements',
    },
    heading: {
      ar: 'دراسة معمّقة لأركان التطور في سوريا (2024–2026)',
      en: "In-Depth Study of Syria's Key Developments (2024–2026)",
    },
    subtitle: {
      ar: 'تنقّل بين المحاور الأربعة للاطلاع على الشرح الكامل، العناصر الأساسية، علاقات السبب والنتيجة، والمصطلحات المهمة قبل خوض الاختبارات.',
      en: 'Navigate through all four chapters for detailed explanations, key elements, cause-and-effect links, and essential terms before taking the exams.',
    },
    markReviewed: { ar: 'تحديد الدرس كمُراجَع', en: 'Mark Lesson Reviewed' },
    reviewed: { ar: 'تمت مراجعة الدرس', en: 'Lesson Reviewed' },
    keyElementsTitle: { ar: 'أهم العناصر والنقاط الأساسية', en: 'Key Elements & Core Takeaways' },
    causeEffectTitle: { ar: 'تحليل السبب والنتيجة', en: 'Cause & Effect Analysis' },
    causeLabel: { ar: 'السبب / العامل', en: 'Cause / Driver' },
    effectLabel: { ar: 'النتيجة / الأثر', en: 'Outcome / Effect' },
    summaryTakeaway: { ar: 'الخلاصة الامتحانية المهمة', en: 'Exam Key Takeaway' },
    glossaryTitle: {
      ar: 'مسرد أهم المصطلحات والعناصر الرئيسية',
      en: 'Glossary of Essential Terms & Key Elements',
    },
    glossarySub: {
      ar: 'مرجع سريع للمفاهيم السياسية والاقتصادية والأمنية التي يركز عليها الاختبار النهائي.',
      en: 'Quick reference guide covering the political, economic, and security concepts tested in the final exam.',
    },
    nextChapter: { ar: 'المحور التالي', en: 'Next Chapter' },
    prevChapter: { ar: 'المحور السابق', en: 'Previous Chapter' },
  },
  concepts: {
    kicker: {
      ar: 'بطاقات العمق ثلاثية الأبعاد · المفاهيم المفتاحية',
      en: '3D Depth Cards · Core Concepts',
    },
    heading: {
      ar: 'أربعة مفاهيم أساسية لفهم سوريا الجديدة',
      en: 'Four Essential Concepts to Understand Modern Syria',
    },
    subtitle: {
      ar: 'حرّك المؤشر أو انقر على أي بطاقة لاستعراض مثال تطبيقي موثّق من تقارير عام 2025.',
      en: 'Hover or click any card to reveal a verified real-world example from 2025 reports.',
    },
    expandHint: { ar: 'انقر لإظهار المثال التطبيقي', en: 'Click to reveal real-world example' },
    collapseHint: { ar: 'انقر لإخفاء المثال', en: 'Click to hide example' },
  },
  timeline: {
    kicker: { ar: 'خط الزمن التفاعلي · 2024 – 2026', en: 'Interactive Timeline · 2024 – 2026' },
    heading: {
      ar: 'كيف انتقلت سوريا من لحظة التغيير إلى مشاريع البناء؟',
      en: 'How Did Syria Move from Regime Change to Reconstruction?',
    },
    subtitle: {
      ar: 'اختر كل محطة زمنية لتتبع التحولات السياسية والاقتصادية والأمنية خطوة بخطوة.',
      en: 'Select each milestone to trace the political, economic, and security shifts step by step.',
    },
    focusLabel: { ar: 'المحور الرئيسي', en: 'Primary Focus' },
    intlLabel: { ar: 'الوضع الدولي', en: 'International Position' },
    priorityLabel: { ar: 'الأولوية الميدانية', en: 'Field Priority' },
  },
  lab: {
    kicker: {
      ar: 'مختبر العلاقات السببية · تحليل المعطيات',
      en: 'Cause & Effect Lab · Scenario Analysis',
    },
    heading: {
      ar: 'كيف تتفاعل الفرص الاقتصادية مع التحديات الأمنية؟',
      en: 'How Do Economic Opportunities Interact with Security Challenges?',
    },
    subtitle: {
      ar: 'فعّل العوامل الموثّقة في التقارير البحثية لترى أثر كل عامل على مسار التعافي وإعادة الإعمار.',
      en: 'Toggle the documented factors from the reports to observe how each shapes recovery and reconstruction.',
    },
    enabled: { ar: 'مُفعّل', en: 'Active' },
    disabled: { ar: 'متوقف', en: 'Off' },
    metrics: {
      dip: { ar: 'عودة العلاقات الإقليمية والدولية', en: 'Regional & International Diplomacy' },
      energy: { ar: 'جاهزية قطاعات الطاقة والكهرباء', en: 'Energy & Electricity Readiness' },
      sec: { ar: 'استقرار المؤسسات الأمنية الموحدة', en: 'Unified Security Institution Stability' },
      human: { ar: 'تحسّن الوضع الإنساني والقدرة الشرائية', en: 'Humanitarian & Purchasing Power Recovery' },
    },
  },
  quiz: {
    kicker: {
      ar: 'الاختبارات التدريبية وحفظ التقدم',
      en: 'Practice Quizzes & Auto-Saved Progress',
    },
    heading: {
      ar: 'اختبر معلوماتك عبر 3 اختبارات تدريبية ودوّن خلاصة الدرس',
      en: 'Test Your Knowledge Across 3 Practice Quizzes & Save Your Notes',
    },
    subtitle: {
      ar: 'اختر مجموعة الاختبار المناسبة لمراجعة كل محور، ثم انتقل عند الجاهزية إلى مركز الاختبارات النهائية.',
      en: 'Choose a practice quiz set to review each unit, then open the Final Exams Center when ready.',
    },
    questionWord: { ar: 'السؤال', en: 'Question' },
    ofWord: { ar: 'من', en: 'of' },
    scoreLabel: { ar: 'النتيجة:', en: 'Score:' },
    prevBtn: { ar: 'السؤال السابق', en: 'Previous' },
    nextBtn: { ar: 'السؤال التالي', en: 'Next' },
    retrySetBtn: { ar: 'إعادة هذا الاختبار', en: 'Retry Quiz' },
    correctPrefix: { ar: 'إجابة صحيحة!', en: 'Correct!' },
    wrongPrefix: { ar: 'إجابة غير دقيقة. التوضيح:', en: 'Not quite. Explanation:' },
    notebookTitle: { ar: 'مفكرة الطالب السريعة', en: 'Student Quick Notebook' },
    notebookLabel: {
      ar: 'لخّص بأسلوبك أهم فرصة وأهم تحدٍ تواجهه سوريا في المرحلة الانتقالية:',
      en: "Summarize in your own words Syria's biggest opportunity and biggest challenge during the transition:",
    },
    notebookPlaceholder: {
      ar: 'مثال: أبرز فرصة هي إلغاء قانون قيصر لجذب مشاريع الكهرباء والنفط، وأبرز تحدٍ هو دمج القوات العسكرية وتحسين القدرة الشرائية...',
      en: 'Example: The biggest opportunity is repealing the Caesar Act to attract power and oil investments; the biggest challenge is military integration and purchasing power...',
    },
    exportBtn: { ar: 'تنزيل ملخصي', en: 'Download Summary' },
    resetBtn: { ar: 'إعادة ضبط التقدم', en: 'Reset Progress' },
    resetConfirmBtn: { ar: 'اضغط مرة أخرى لتأكيد المسح', en: 'Click again to confirm reset' },
    savedAuto: { ar: 'تم حفظ إجابتك تلقائياً.', en: 'Answer saved automatically.' },
    noteSaved: { ar: 'تم حفظ ملاحظتك تلقائياً.', en: 'Note saved automatically.' },
    exportedMsg: { ar: 'تم تنزيل ملف الملخص بنجاح.', en: 'Summary file downloaded.' },
    resetDoneMsg: { ar: 'تمت إعادة ضبط التقدم والملاحظات.', en: 'Progress and notes cleared.' },
    readyForFinalTitle: { ar: 'جاهز للتقييم الرسمي؟', en: 'Ready for the Official Assessment?' },
    readyForFinalSub: {
      ar: 'افتح مركز الاختبارات النهائية لخوض 3 نماذج شاملة مع مؤقت، مراجعة الإجابات، وشهادة نتيجة قابلة للطباعة.',
      en: 'Open the Final Exams Center to take 3 comprehensive exams with timer, answer review, and printable score report.',
    },
  },
  sources: {
    kicker: { ar: 'التوثيق العلمي', en: 'Verified Documentation' },
    heading: { ar: 'مصادر التقرير البحثي المعتمد', en: 'Approved Research Report Sources' },
    subtitle: {
      ar: 'اعتمدت هذه الوحدة التعليمية على خمسة تقارير ومتابعات إخبارية منشورة خلال عام 2025.',
      en: 'This educational unit draws directly from five verified reports and news syntheses published in 2025.',
    },
    cols: {
      num: '#',
      title: { ar: 'عنوان التقرير أو المادة', en: 'Report / Article Title' },
      publisher: { ar: 'المصدر', en: 'Publisher' },
      type: { ar: 'التصنيف', en: 'Category' },
      year: { ar: 'السنة', en: 'Year' },
    },
  },
  footer: {
    left: {
      ar: 'PINK FUTURE · منصة تعليمية ثلاثية الأبعاد للصفوف الإعدادية (7–9)',
      en: 'PINK FUTURE · 3D Educational Platform for Grades 7–9',
    },
    right: {
      ar: 'المحتوى مبني على تقرير التطورات الأخيرة في سوريا (تحديث ديسمبر 2026)',
      en: 'Content based on the Syria Recent Developments Report (Updated Dec 2026)',
    },
  },
  examCenter: {
    title: { ar: 'مركز الاختبارات النهائية', en: 'Final Exams Center' },
    subtitle: {
      ar: 'اختر نموذج الاختبار النهائي المناسب لتقييم إتقانك الكامل لجميع محاور الدرس.',
      en: 'Choose a final exam model to evaluate your complete mastery of every lesson chapter.',
    },
    close: { ar: 'إغلاق', en: 'Close' },
    startExam: { ar: 'ابدأ الاختبار الآن', en: 'Start Exam' },
    retakeExam: { ar: 'إعادة الاختبار', en: 'Retake Exam' },
    bestScore: { ar: 'أفضل نتيجة:', en: 'Best Score:' },
    notTaken: { ar: 'لم يُختبَر بعد', en: 'Not taken yet' },
    minutes: { ar: 'دقيقة', en: 'min' },
    questions: { ar: 'سؤالاً', en: 'questions' },
    passing: { ar: 'درجة النجاح:', en: 'Passing:' },
    backToList: { ar: 'العودة لقائمة الاختبارات', en: 'Back to Exams List' },
    submitExam: { ar: 'إنهاء وتسليم الاختبار', en: 'Submit Final Exam' },
    confirmSubmit: { ar: 'تأكيد تسليم الاختبار', en: 'Confirm Submission' },
    answeredLabel: { ar: 'أُجيب عليها:', en: 'Answered:' },
    flagBtn: { ar: 'تمييز للمراجعة', en: 'Flag for Review' },
    flaggedBtn: { ar: 'مُميّز للمراجعة', en: 'Flagged' },
    timeLeft: { ar: 'الوقت المتبقي', en: 'Time Left' },
    passedBadge: { ar: 'ناجح — أداء متميز', en: 'Passed — Certified' },
    retryBadge: { ar: 'بحاجة لمراجعة إضافية', en: 'Needs Additional Review' },
    topicBreakdown: { ar: 'تحليل الإتقان حسب المحاور', en: 'Mastery Breakdown by Chapter' },
    reviewAnswers: { ar: 'مراجعة الإجابات والتفسيرات', en: 'Answer Review & Explanations' },
    printReport: { ar: 'طباعة النتيجة / الشهادة', en: 'Print Result / Certificate' },
    downloadCert: { ar: 'تنزيل تقرير النتيجة', en: 'Download Score Report' },
    yourAnswer: { ar: 'إجابتك:', en: 'Your answer:' },
    correctAnswer: { ar: 'الإجابة الصحيحة:', en: 'Correct answer:' },
    unanswered: { ar: 'لم يتم اختيار إجابة', en: 'Unanswered' },
  },
};

export const TOPIC_LABELS: Record<string, LocalizedText> = {
  politics: { ar: 'التحول السياسي والمؤسسات', en: 'Politics & Institutions' },
  sanctions: { ar: 'العقوبات وقانون قيصر', en: 'Sanctions & Caesar Act' },
  energy: { ar: 'الطاقة وإعادة الإعمار', en: 'Energy & Reconstruction' },
  security: { ar: 'الأمن والوضع الإنساني', en: 'Security & Humanitarian' },
};

export const PILLARS: PillarItem[] = [
  {
    id: 'politics',
    code: '2024',
    shortTitle: { ar: '1. التحول السياسي', en: '1. Political Shift' },
    tag: { ar: 'المحور 1 · التحول السياسي', en: 'Pillar 1 · Political Transition' },
    title: {
      ar: 'بداية المرحلة الانتقالية وإعادة تفعيل المؤسسات',
      en: 'Start of Transition & Institution Reactivation',
    },
    desc: {
      ar: 'عقب سقوط نظام الأسد في ديسمبر 2024، تولت حكومة انتقالية قيادة البلاد برئاسة أحمد الشرع، وركزت على إعادة تفعيل المؤسسات الرسمية وتشكيل مجلس الأمن القومي وبناء علاقات إقليمية ودولية جديدة.',
      en: 'Following the fall of the Assad regime in December 2024, a transitional government led by Ahmed al-Sharaa took office, focusing on reactivating official state institutions, forming a National Security Council, and building new regional and international ties.',
    },
  },
  {
    id: 'sanctions',
    code: '2025',
    shortTitle: { ar: '2. رفع العقوبات', en: '2. Sanctions Relief' },
    tag: { ar: 'المحور 2 · رفع العقوبات', en: 'Pillar 2 · Sanctions Relief' },
    title: {
      ar: 'إلغاء قانون قيصر وعودة سوريا إلى المجتمع الدولي',
      en: 'Caesar Act Repeal & Global Reintegration',
    },
    desc: {
      ar: 'ألغت الولايات المتحدة والاتحاد الأوروبي وكندا والمملكة المتحدة أغلب العقوبات الاقتصادية الشاملة وقانون قيصر، ما أتاح عودة سوريا إلى المحيطين الإقليمي والدولي.',
      en: 'The United States, European Union, Canada, and United Kingdom lifted most broad economic sanctions and repealed the Caesar Act, enabling Syria to re-engage with regional and international partners.',
    },
  },
  {
    id: 'energy',
    code: 'ECON',
    shortTitle: { ar: '3. مشاريع الطاقة', en: '3. Energy Projects' },
    tag: { ar: 'المحور 3 · مشاريع الطاقة', en: 'Pillar 3 · Energy & Economy' },
    title: {
      ar: 'اتفاقيات استثمارية في الكهرباء والنفط وإعادة الإعمار',
      en: 'Investment Deals in Electricity, Oil & Reconstruction',
    },
    desc: {
      ar: 'أتاح رفع العقوبات توقيع اتفاقيات استثمارية بمليارات الدولارات لتطوير البنية التحتية وقطاع الطاقة والتوليد الكهربائي والتنقيب عن النفط وإطلاق مشاريع إعادة الإعمار.',
      en: 'Lifting sanctions unlocked multi-billion-dollar investment agreements targeting infrastructure repair, electricity generation, oil exploration, and reconstruction initiatives.',
    },
  },
  {
    id: 'security',
    code: 'SEC',
    shortTitle: { ar: '4. التحديات والدمج', en: '4. Security & Merge' },
    tag: { ar: 'المحور 4 · التحديات والدمج', en: 'Pillar 4 · Security & Integration' },
    title: {
      ar: 'تحديات الأمن والدمج العسكري والوضع الإنساني',
      en: 'Security, Military Integration & Humanitarian Challenges',
    },
    desc: {
      ar: 'تتركز التحديات في استكمال دمج القوات والمجموعات العسكرية (مثل قوات سوريا الديمقراطية) في مؤسسات الدولة السورية، بالإضافة إلى تحديات الوضع الإنساني وإعادة الإعمار والقدرة الشرائية للمواطنين.',
      en: 'Primary challenges center on integrating armed factions—such as the Syrian Democratic Forces (SDF)—into state institutions, alongside humanitarian recovery, reconstruction pace, and citizen purchasing power.',
    },
  },
];

export const LESSON_CHAPTERS: LessonChapter[] = [
  {
    id: 'politics',
    number: '01',
    title: {
      ar: 'التحول السياسي وإعادة بناء مؤسسات الدولة',
      en: 'Political Transition & Rebuilding State Institutions',
    },
    subtitle: {
      ar: 'من سقوط نظام الأسد إلى تشكيل مجلس الأمن القومي والانفتاح الدبلوماسي',
      en: 'From the fall of Assad to the National Security Council and diplomatic opening',
    },
    timeframe: { ar: 'ديسمبر 2024 – مطلع 2025', en: 'Dec 2024 – Early 2025' },
    summary: {
      ar: 'مثّل ديسمبر 2024 نهاية حقبة سياسية طويلة في سوريا وبداية مرحلة انتقالية تهدف إلى إعادة تنظيم الدولة واستعادة موقعها الإقليمي والدولي.',
      en: 'December 2024 marked the end of a long political era in Syria and the beginning of a transitional phase aimed at reorganizing the state and restoring regional and global relations.',
    },
    detailedParagraphs: [
      {
        ar: 'عقب سقوط نظام بشار الأسد في ديسمبر 2024، انتقلت سوريا إلى إدارة انتقالية برئاسة أحمد الشرع. واجهت الإدارة الجديدة مهمة فورية مزدوجة: منع الفراغ الإداري والأمني داخل البلاد، وتقديم صورة مؤسسية موثوقة للدول المجاورة والمجتمع الدولي.',
        en: 'Following the collapse of Bashar al-Assad’s regime in December 2024, Syria moved under a transitional administration led by Ahmed al-Sharaa. The leadership faced an immediate dual mandate: preventing an administrative and security vacuum at home while presenting a credible institutional partner to neighbors and the world.',
      },
      {
        ar: 'شملت الخطوات التنظيمية الأولى إعادة تفعيل الوزارات والإدارات الرسمية لضمان استمرار الخدمات المدنية، وتأسيس مجلس الأمن القومي لتوحيد القرار الأمني والسياسي، بالتوازي مع فتح قنوات تواصل دبلوماسي جديدة مع العواصم الإقليمية والدولية.',
        en: 'Early organizational steps included reactivating ministries and public offices to sustain basic civil services, establishing a National Security Council to unify security and political decision-making, and opening new diplomatic channels with regional and international capitals.',
      },
    ],
    keyElements: [
      {
        label: { ar: 'الحدث المفصلي', en: 'Turning Point' },
        detail: {
          ar: 'سقوط نظام بشار الأسد في ديسمبر 2024 وبدء المرحلة الانتقالية.',
          en: 'Fall of the Bashar al-Assad regime in December 2024 and start of the transition.',
        },
      },
      {
        label: { ar: 'القيادة الانتقالية', en: 'Transitional Leadership' },
        detail: {
          ar: 'تولي أحمد الشرع قيادة المرحلة الانتقالية وإدارة ملف إعادة بناء الدولة.',
          en: 'Ahmed al-Sharaa leads the transitional phase and state-rebuilding agenda.',
        },
      },
      {
        label: { ar: 'مجلس الأمن القومي', en: 'National Security Council' },
        detail: {
          ar: 'هيئة استراتيجية جديدة لتنسيق الملفات الأمنية والسياسية تحت مظلة الدولة.',
          en: 'A new strategic body coordinating national security and political affairs under state oversight.',
        },
      },
      {
        label: { ar: 'العلاقات الخارجية', en: 'Foreign Relations' },
        detail: {
          ar: 'الانفتاح التدريجي وبناء شبكة علاقات إقليمية ودولية جديدة.',
          en: 'Gradual diplomatic reopening and building new regional and international partnerships.',
        },
      },
    ],
    causeAndEffect: [
      {
        cause: {
          ar: 'سقوط النظام السابق في ديسمبر 2024',
          en: 'Collapse of the previous regime in December 2024',
        },
        effect: {
          ar: 'الحاجة الفورية لتشكيل قيادة انتقالية وإعادة تفعيل المؤسسات الرسمية',
          en: 'Immediate need for transitional governance and reactivating state ministries',
        },
      },
      {
        cause: {
          ar: 'تأسيس مجلس الأمن القومي وتنشيط الدبلوماسية',
          en: 'Forming the National Security Council & active diplomacy',
        },
        effect: {
          ar: 'ارتفاع ثقة الأطراف الإقليمية والدولية وتمهيد الطريق لرفع العقوبات',
          en: 'Increased international confidence paving the way for sanctions relief',
        },
      },
    ],
    takeaway: {
      ar: 'احفظ التاريخ والشخصية والمؤسسة: ديسمبر 2024 (سقوط الأسد) ← أحمد الشرع (قيادة المرحلة الانتقالية) ← إعادة تفعيل المؤسسات وتشكيل مجلس الأمن القومي.',
      en: 'Key exam triad: December 2024 (fall of Assad) -> Ahmed al-Sharaa (transitional leadership) -> reactivated state institutions and National Security Council.',
    },
  },
  {
    id: 'sanctions',
    number: '02',
    title: {
      ar: 'رفع العقوبات الدولية وإلغاء قانون قيصر',
      en: 'International Sanctions Relief & Repeal of the Caesar Act',
    },
    subtitle: {
      ar: 'كيف أعادت قرارات عام 2025 فتح الاقتصاد السوري أمام العالم؟',
      en: 'How 2025 policy decisions reopened Syria’s economy to global markets',
    },
    timeframe: { ar: 'عام 2025', en: '2025' },
    summary: {
      ar: 'شكّل إلغاء قانون قيصر ورفع أغلب العقوبات الأميركية والأوروبية والكندية والبريطانية نقطة التحول الاقتصادية الأبرز بعد التغيير السياسي.',
      en: 'Repealing the Caesar Act and lifting broad US, EU, Canadian, and UK sanctions served as the defining economic breakthrough after the political shift.',
    },
    detailedParagraphs: [
      {
        ar: 'طوال سنوات سابقة، فرضت العقوبات الاقتصادية الشاملة—وعلى رأسها قانون قيصر الأميركي—قيوداً صارمة منعت الشركات الأجنبية والمستثمرين من العمل في قطاعات البناء والطاقة والبنوك في سوريا خشية الملاحقة القانونية.',
        en: 'For years, sweeping economic sanctions—most prominently the US Caesar Act—restricted foreign firms and investors from engaging with Syrian construction, energy, and banking sectors due to secondary-sanction risks.',
      },
      {
        ar: 'خلال عام 2025، أقدمت الولايات المتحدة والاتحاد الأوروبي وكندا والمملكة المتحدة على إلغاء أغلب تلك العقوبات الشاملة وإلغاء قانون قيصر. وقد أشار التقرير الصحفي لتلفزيون سوريا إلى أهمية متابعة ما تبقى من عقوبات محددة أو تقنية لضمان امتثال الشركات العالمية، إلا أن الباب الرئيسي أمام الاستثمار الدولي بات مفتوحاً.',
        en: 'In 2025, the US, European Union, Canada, and United Kingdom lifted most broad sanctions and repealed the Caesar Act. While reports (such as Syria TV) noted the importance of tracking remaining targeted restrictions for corporate compliance, the primary legal barrier to international reconstruction investment was removed.',
      },
    ],
    keyElements: [
      {
        label: { ar: 'قانون قيصر الأميركي', en: 'US Caesar Act' },
        detail: {
          ar: 'ألغته الولايات المتحدة عام 2025 لإزالة القيود عن الاستثمار وإعادة الإعمار.',
          en: 'Repealed by the US in 2025 to remove legal barriers to reconstruction and foreign investment.',
        },
      },
      {
        label: { ar: 'الدول والجهات الرافعـة للعقوبات', en: 'Sanctions-Lifting Coalition' },
        detail: {
          ar: 'الولايات المتحدة، الاتحاد الأوروبي، كندا، والمملكة المتحدة.',
          en: 'United States, European Union, Canada, and the United Kingdom.',
        },
      },
      {
        label: { ar: 'العقوبات المتبقية', en: 'Remaining Restrictions' },
        detail: {
          ar: 'وجود ملفات محدودة تتطلب المتابعة القانونية الدقيقة لضمان تدفق آمن للاستثمارات.',
          en: 'Limited remaining rules that still require careful legal tracking for smooth capital flows.',
        },
      },
      {
        label: { ar: 'النتيجة الدولية', en: 'Global Outcome' },
        detail: {
          ar: 'عودة سوريا تدريجياً إلى المحيطين الإقليمي والدولي ومؤسسات التعاون.',
          en: 'Syria’s gradual reintegration into regional and international economic networks.',
        },
      },
    ],
    causeAndEffect: [
      {
        cause: {
          ar: 'إلغاء قانون قيصر ورفع العقوبات الشاملة',
          en: 'Repeal of the Caesar Act & lifting broad sanctions',
        },
        effect: {
          ar: 'تراجع المخاطر القانونية أمام الشركات العالمية وتدفق الاتفاقيات الاستثمارية',
          en: 'Lower legal risk for global firms and rapid signing of investment agreements',
        },
      },
      {
        cause: {
          ar: 'مشاركة الاتحاد الأوروبي وكندا والمملكة المتحدة والولايات المتحدة',
          en: 'Coordinated action by US, EU, Canada & UK',
        },
        effect: {
          ar: 'توسيع نطاق الشراكات المالية والفنية لإعادة الإعمار',
          en: 'Broader financial and technical partnerships available for reconstruction',
        },
      },
    ],
    takeaway: {
      ar: 'ركز على الترابط المباشر: رفع العقوبات (الولايات المتحدة + الاتحاد الأوروبي + كندا + بريطانيا) هو الشرط الأساسي الذي سمح بتوقيع اتفاقيات الطاقة والبنية التحتية.',
      en: 'Core link: Coordinated sanctions relief (US, EU, Canada, UK) was the decisive prerequisite that enabled multi-billion-dollar energy and infrastructure deals.',
    },
  },
  {
    id: 'energy',
    number: '03',
    title: {
      ar: 'مشاريع الطاقة والبنية التحتية وإعادة الإعمار',
      en: 'Energy, Infrastructure & Reconstruction Projects',
    },
    subtitle: {
      ar: 'استثمارات الكهرباء والنفط بمليارات الدولارات لتحريك عجلة الحياة اليومية',
      en: 'Multi-billion-dollar electricity and oil deals designed to revive daily life',
    },
    timeframe: { ar: '2025 – 2026', en: '2025 – 2026' },
    summary: {
      ar: 'مع زوال العوائق الدولية، أصبحت قطاعات الكهرباء والنفط والبنية التحتية في صدارة الاتفاقيات الاستثمارية لدعم إعادة الإعمار والخدمات الأساسية.',
      en: 'With international barriers eased, electricity, oil, and core infrastructure moved to the top of investment deals powering reconstruction and public services.',
    },
    detailedParagraphs: [
      {
        ar: 'تعد الطاقة عصب الاقتصاد الحديث؛ فبدون كهرباء مستقرة ووقود متاح لا يمكن إعادة تشغيل المصانع أو المستشفيات أو المدارس بكفاءة. لذلك ركزت الحكومة الانتقالية عقب رفع العقوبات على توقيع اتفاقيات استثمارية بمليارات الدولارات مخصصة لإعادة تأهيل شبكات التوليد الكهربائي وزيادة ساعات التغذية.',
        en: 'Energy is the backbone of a modern economy—without stable electricity and fuel, factories, hospitals, and schools cannot operate effectively. After sanctions relief, the transitional government prioritized multi-billion-dollar deals to rehabilitate power-generation grids and improve daily supply.',
      },
      {
        ar: 'كما شملت الاتفاقيات مشاريع التنقيب عن النفط وتطوير البنية التحتية الحيوية. ومع ذلك، توضح تقارير مثل الشرق بلومبرغ أن تحويل الاتفاقيات الموقعة إلى خدمات ملموسة في حياة المواطنين يتطلب وقتاً، وتنفيذاً هندسياً متواصلاً، واستقراراً أمنياً يشجع الشركات على تسريع أعمالها.',
        en: 'Agreements also targeted oil exploration and vital infrastructure upgrades. However, analytical reports such as Asharq Bloomberg emphasize that translating signed contracts into everyday improvements takes time, sustained engineering execution, and security stability that encourages contractors to accelerate delivery.',
      },
    ],
    keyElements: [
      {
        label: { ar: 'حجم الاتفاقيات', en: 'Scale of Deals' },
        detail: {
          ar: 'اتفاقيات استثمارية بمليارات الدولارات أُتيحت عقب إلغاء العقوبات الشاملة.',
          en: 'Multi-billion-dollar investment contracts unlocked after broad sanctions relief.',
        },
      },
      {
        label: { ar: 'قطاع الكهرباء', en: 'Electricity Sector' },
        detail: {
          ar: 'تأهيل محطات التوليد وشبكات النقل لدعم المنازل والمصانع والخدمات.',
          en: 'Rehabilitating power plants and transmission grids for homes, factories, and public services.',
        },
      },
      {
        label: { ar: 'التنقيب عن النفط', en: 'Oil Exploration' },
        detail: {
          ar: 'تطوير الموارد المحلية لتخفيف أزمة الطاقة وتوفير إيرادات لإعادة الإعمار.',
          en: 'Developing domestic energy reserves to ease shortages and finance reconstruction.',
        },
      },
      {
        label: { ar: 'البنية التحتية', en: 'Core Infrastructure' },
        detail: {
          ar: 'إصلاح الشبكات الأساسية والمنشآت التي تضررت خلال السنوات الماضية.',
          en: 'Repairing essential civic networks and facilities damaged during prior years of conflict.',
        },
      },
    ],
    causeAndEffect: [
      {
        cause: {
          ar: 'توقيع اتفاقيات التوليد الكهربائي والتنقيب عن النفط',
          en: 'Signing power-generation & oil-exploration contracts',
        },
        effect: {
          ar: 'تحسن تدريجي متوقع في الخدمات الأساسية وإعادة تشغيل القطاعات الإنتاجية',
          en: 'Expected gradual improvement in public utilities and industrial restart',
        },
      },
      {
        cause: {
          ar: 'الحاجة لتمويل طويل الأمد واستقرار ميداني',
          en: 'Need for long-term financing & field stability',
        },
        effect: {
          ar: 'وجود فجوة زمنية بين توقيع المشاريع وشعور المواطن بتحسن القدرة الشرائية',
          en: 'A time lag between contract signing and measurable relief in household purchasing power',
        },
      },
    ],
    takeaway: {
      ar: 'نقطة دقيقة للامتحان: توقيع اتفاقيات الطاقة بمليارات الدولارات يمثل «فرصة استراتيجية كبرى»، لكنه لا يحل أزمة القدرة الشرائية بين ليلة وضحاها.',
      en: 'Exam nuance: Multi-billion-dollar energy deals represent a major strategic opportunity, yet they do not instantly resolve purchasing-power pressures overnight.',
    },
  },
  {
    id: 'security',
    number: '04',
    title: {
      ar: 'تحديات الدمج العسكري والوضع الإنساني والمعيشي',
      en: 'Military Integration, Security & Humanitarian Challenges',
    },
    subtitle: {
      ar: 'أهم العقبات المتبقية أمام تحقيق استقرار شامل وتنمية مستدامة',
      en: 'The decisive remaining hurdles on the path to lasting stability and recovery',
    },
    timeframe: { ar: '2025 – 2026', en: '2025 – 2026' },
    summary: {
      ar: 'رغم الإنجازات السياسية والدولية، يبقى دمج القوى العسكرية في مؤسسة واحدة، وتحسين الوضع الإنساني والقدرة الشرائية، من أبرز اختبارات المرحلة الانتقالية.',
      en: 'Despite major political and diplomatic gains, unifying armed forces into one institution and addressing humanitarian needs and purchasing power remain defining tests.',
    },
    detailedParagraphs: [
      {
        ar: 'تُشير تقارير بحثية مثل مركز أسبار إلى أن بناء دولة مستقرة يستلزم احتكار السلاح ضمن جيش وطني ومؤسسات أمنية موحدة. لذلك يشكل دمج القوات والمجموعات العسكرية المنتشرة على الأرض—ومن أبرزها قوات سوريا الديمقراطية (قسد)—أحد أكثر الملفات حساسية في عامي 2025 و2026.',
        en: 'Research centers such as Asbar highlight that building a stable state requires unifying armed power within a single national army and security framework. Consequently, integrating active military factions—most notably the Syrian Democratic Forces (SDF)—stands as one of the most sensitive files of 2025–2026.',
      },
      {
        ar: 'على الصعيد الاجتماعي والاقتصادي، يواجه المواطنون تحديات مباشرة تتعلق بالوضع الإنساني، وتكاليف إعادة الإعمار الضخمة، وضعف القدرة الشرائية للأسر. وبالتالي فإن نجاح المرحلة الانتقالية يعتمد على التوازن بين المسارين: الأمني (الدمج والاستقرار) والاقتصادي (الطاقة والمعيشة).',
        en: 'On the socio-economic front, citizens continue to confront acute humanitarian pressures, vast reconstruction costs, and strained household purchasing power. Long-term success therefore depends on advancing both tracks together: security integration and tangible economic recovery.',
      },
    ],
    keyElements: [
      {
        label: { ar: 'الدمج العسكري', en: 'Military Integration' },
        detail: {
          ar: 'توحيد الفصائل والمجموعات المسلحة ضمن مؤسسات الدولة السورية الرسمية.',
          en: 'Consolidating factions and armed formations within official Syrian state institutions.',
        },
      },
      {
        label: { ar: 'قوات سوريا الديمقراطية', en: 'Syrian Democratic Forces (SDF)' },
        detail: {
          ar: 'أبرز المجموعات التي تناولتها التقارير في سياق تحدي الدمج العسكري الشامل.',
          en: 'A key group cited in reports regarding the complexity of comprehensive military integration.',
        },
      },
      {
        label: { ar: 'الوضع الإنساني', en: 'Humanitarian Situation' },
        detail: {
          ar: 'الحاجة المستمرة لتحسين الخدمات الصحية والاجتماعية ودعم الأسر المتضررة.',
          en: 'Ongoing demand to strengthen healthcare, basic shelter, and relief for affected communities.',
        },
      },
      {
        label: { ar: 'القدرة الشرائية', en: 'Purchasing Power' },
        detail: {
          ar: 'مدى قدرة دخل الأسرة على تغطية الاحتياجات اليومية الأساسية من غذاء وخدمات.',
          en: 'The ability of household incomes to cover essential daily goods, utilities, and living costs.',
        },
      },
    ],
    causeAndEffect: [
      {
        cause: {
          ar: 'تباطؤ دمج القوات والمجموعات العسكرية',
          en: 'Delays in integrating armed groups',
        },
        effect: {
          ar: 'بقاء مخاطر أمنية تعيق تنفيذ المشاريع الكبرى في بعض المناطق',
          en: 'Persistent security risks that can slow large-scale reconstruction projects',
        },
      },
      {
        cause: {
          ar: 'ضخامة تكاليف الإعمار مع محدودية الدخل الحالي',
          en: 'Massive reconstruction costs vs. low current incomes',
        },
        effect: {
          ar: 'استمرار الضغط على الوضع الإنساني والقدرة الشرائية للمواطنين',
          en: 'Continued strain on humanitarian conditions and household purchasing power',
        },
      },
    ],
    takeaway: {
      ar: 'الخلاصة الذهبية: الأمن والدمج العسكري ليسا منفصلين عن الاقتصاد؛ كلما توحدت المؤسسات الأمنية، تسارعت مشاريع الطاقة وتحسنت معيشة الناس.',
      en: 'Golden takeaway: Security and economics are tightly linked—unified institutions accelerate energy investments and translate growth into better daily living.',
    },
  },
];

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: { ar: 'المرحلة الانتقالية', en: 'Transitional Phase' },
    category: { ar: 'سياسي', en: 'Political' },
    definition: {
      ar: 'فترة مؤقتة تلي تغيّر النظام السياسي، تُدار فيها البلاد لإعادة تفعيل المؤسسات وتمهيد الاستقرار.',
      en: 'A temporary period following regime change focused on reactivating institutions and preparing stability.',
    },
  },
  {
    term: { ar: 'مجلس الأمن القومي', en: 'National Security Council' },
    category: { ar: 'مؤسسي', en: 'Institutional' },
    definition: {
      ar: 'هيئة رسمية شُكّلت في المرحلة الانتقالية لتنسيق القرارات الأمنية والسيادية للدولة.',
      en: 'An official body formed during the transition to coordinate strategic security and sovereign decisions.',
    },
  },
  {
    term: { ar: 'قانون قيصر', en: 'Caesar Act' },
    category: { ar: 'دولي / اقتصادي', en: 'International' },
    definition: {
      ar: 'عقوبات أميركية شاملة سابقة أُلغيت عام 2025، ما أتاح للشركات الدولية الاستثمار في سوريا.',
      en: 'Former sweeping US sanctions repealed in 2025, enabling international firms to invest in Syria.',
    },
  },
  {
    term: { ar: 'البنية التحتية', en: 'Infrastructure' },
    category: { ar: 'اقتصادي', en: 'Economic' },
    definition: {
      ar: 'الخدمات الأساسية كشبكات الكهرباء والطرق والمياه وقطاعات الطاقة الضرورية لعمل الدولة والمجتمع.',
      en: 'Foundational systems—power grids, roads, water, and energy—essential for society and commerce.',
    },
  },
  {
    term: { ar: 'الدمج العسكري', en: 'Military Integration' },
    category: { ar: 'أمني', en: 'Security' },
    definition: {
      ar: 'إلحاق القوات والفصائل المسلحة (مثل قوات سوريا الديمقراطية) ضمن جيش ومؤسسات الدولة الموحدة.',
      en: 'Bringing armed factions (such as the SDF) under one unified national army and state command.',
    },
  },
  {
    term: { ar: 'القدرة الشرائية', en: 'Purchasing Power' },
    category: { ar: 'اجتماعي / اقتصادي', en: 'Socio-Economic' },
    definition: {
      ar: 'كمية السلع والخدمات الأساسية التي يستطيع دخل المواطن شراؤها فعلياً لتلبية احتياجاته.',
      en: 'The actual quantity of essential goods and services a household income can afford.',
    },
  },
];

export const CONCEPT_CARDS: ConceptCardItem[] = [
  {
    id: 'transition',
    iconName: 'landmark',
    badge: { ar: 'مفهوم سياسي', en: 'Political Concept' },
    title: { ar: 'المرحلة الانتقالية', en: 'Transitional Phase' },
    summary: {
      ar: 'فترة مؤقتة تلي تغيّر النظام السياسي، تُدار فيها الدولة لإعادة بناء المؤسسات وتنظيم الأمن وتمهيد الاستقرار.',
      en: 'A temporary period after regime change in which leadership rebuilds institutions, organizes security, and prepares stability.',
    },
    example: {
      ar: 'في سوريا: بدأت بعد ديسمبر 2024 برئاسة أحمد الشرع، وشملت إعادة تفعيل المؤسسات وتشكيل مجلس الأمن القومي.',
      en: 'In Syria: Started after December 2024 under Ahmed al-Sharaa, reactivating ministries and forming the National Security Council.',
    },
  },
  {
    id: 'caesar',
    iconName: 'unlock',
    badge: { ar: 'مفهوم دولي', en: 'International Concept' },
    title: { ar: 'إلغاء قانون قيصر', en: 'Caesar Act Repeal' },
    summary: {
      ar: 'رفع القيود الاقتصادية الأميركية السابقة التي كانت تمنع الشركات العالمية من الاستثمار أو التعامل مع القطاعات السورية.',
      en: 'Removing prior US legal restrictions that barred global companies from investing in or trading with Syrian sectors.',
    },
    example: {
      ar: 'إلغاء قانون قيصر إلى جانب رفع عقوبات الاتحاد الأوروبي وكندا والمملكة المتحدة فتح الباب أمام اتفاقيات استثمارية بمليارات الدولارات.',
      en: 'Repealing the Caesar Act alongside EU, Canadian, and UK sanctions relief opened the door to multi-billion-dollar investment deals.',
    },
  },
  {
    id: 'energy',
    iconName: 'zap',
    badge: { ar: 'مفهوم اقتصادي', en: 'Economic Concept' },
    title: { ar: 'إصلاح البنية التحتية والطاقة', en: 'Infrastructure & Energy Repair' },
    summary: {
      ar: 'مشاريع إعادة تأهيل شبكات الكهرباء والتنقيب عن النفط لإعادة تشغيل المصانع والخدمات الأساسية في المدن.',
      en: 'Projects rehabilitating electricity grids and oil exploration to restart factories and daily urban services.',
    },
    example: {
      ar: 'تركزت الاتفاقيات الجديدة على التوليد الكهربائي والتنقيب عن النفط لدعم إعادة الإعمار وتحسين الخدمات اليومية.',
      en: 'New contracts concentrated on power generation and oil exploration to support reconstruction and everyday utilities.',
    },
  },
  {
    id: 'merge',
    iconName: 'users',
    badge: { ar: 'مفهوم أمني واجتماعي', en: 'Security & Social Concept' },
    title: { ar: 'الدمج العسكري والقدرة الشرائية', en: 'Military Merge & Purchasing Power' },
    summary: {
      ar: 'توحيد الفصائل والقوى المسلحة ضمن جيش ومؤسسات واحدة، بالتوازي مع دعم قدرة الأسر على تأمين احتياجاتها المعيشية.',
      en: 'Unifying armed groups inside one national army while strengthening families’ ability to afford daily necessities.',
    },
    example: {
      ar: 'تواجه الحكومة تحدي دمج مجموعات مثل قوات سوريا الديمقراطية، إلى جانب تحسين الوضع الإنساني والقدرة الشرائية للمواطنين.',
      en: 'The government faces integrating groups like the SDF alongside improving humanitarian conditions and purchasing power.',
    },
  },
];

export const TIMELINE_STEPS: TimelineStepItem[] = [
  {
    date: { ar: 'ديسمبر 2024', en: 'December 2024' },
    shortTitle: {
      ar: 'سقوط نظام بشار الأسد وبداية الانتقال',
      en: 'Fall of Assad Regime & Start of Transition',
    },
    title: {
      ar: 'تحول تاريخي ينهي حقبة نظام بشار الأسد',
      en: 'A Historic Shift Ending the Bashar al-Assad Era',
    },
    body: {
      ar: 'شكّل ديسمبر 2024 نقطة تحول مفصلية في تاريخ سوريا الحديث بسقوط نظام بشار الأسد، ما فتح الطريق أمام ترتيبات سياسية جديدة تهدف إلى إعادة البلاد إلى مسار الاستقرار المؤسسي.',
      en: 'December 2024 marked a decisive turning point in modern Syrian history with the fall of Bashar al-Assad, clearing the path for new political arrangements aimed at institutional stability.',
    },
    focus: {
      ar: 'تغيّر النظام وبداية المرحلة الانتقالية',
      en: 'Regime change & transitional launch',
    },
    intl: {
      ar: 'ترقّب إقليمي ودولي للمشهد الجديد',
      en: 'Regional & global watchful reassessment',
    },
    priority: {
      ar: 'تأمين الانتقال وتفعيل الإدارات',
      en: 'Securing transition & activating offices',
    },
  },
  {
    date: { ar: 'مطلع 2025', en: 'Early 2025' },
    shortTitle: {
      ar: 'قيادة أحمد الشرع وتفعيل المؤسسات',
      en: 'Ahmed al-Sharaa Leadership & Institutions',
    },
    title: {
      ar: 'قيادة أحمد الشرع وتشكيل مجلس الأمن القومي',
      en: 'Leadership of Ahmed al-Sharaa & National Security Council',
    },
    body: {
      ar: 'تولت حكومة انتقالية برئاسة أحمد الشرع إدارة شؤون الدولة، وعملت على إعادة تفعيل المؤسسات الرسمية وتشكيل مجلس الأمن القومي وبناء شبكة علاقات إقليمية ودولية جديدة.',
      en: 'A transitional government led by Ahmed al-Sharaa assumed state governance, reactivating official institutions, forming a National Security Council, and building new diplomatic ties.',
    },
    focus: {
      ar: 'إعادة تفعيل المؤسسات ومجلس الأمن القومي',
      en: 'Institutions & National Security Council',
    },
    intl: {
      ar: 'انفتاح دبلوماسي وعلاقات إقليمية جديدة',
      en: 'Diplomatic opening & new regional ties',
    },
    priority: {
      ar: 'تنظيم عمل الدولة وإدارة الأمن',
      en: 'Organizing state work & security',
    },
  },
  {
    date: { ar: 'عام 2025', en: 'Year 2025' },
    shortTitle: {
      ar: 'إنهاء العقوبات الدولية وإلغاء قانون قيصر',
      en: 'Ending Sanctions & Repealing the Caesar Act',
    },
    title: {
      ar: 'إلغاء قانون قيصر ورفع العقوبات الشاملة',
      en: 'Repeal of the Caesar Act & Broad Sanctions Relief',
    },
    body: {
      ar: 'أقدمت الولايات المتحدة والاتحاد الأوروبي وكندا والمملكة المتحدة على إلغاء أغلب العقوبات الاقتصادية الشاملة وقانون قيصر، ما أزال أبرز العوائق القانونية أمام الاستثمار وإعادة الإعمار.',
      en: 'The US, EU, Canada, and UK lifted most comprehensive sanctions and repealed the Caesar Act, removing major legal obstacles to investment and reconstruction.',
    },
    focus: {
      ar: 'رفع العقوبات الدولية وإلغاء قانون قيصر',
      en: 'Sanctions relief & Caesar Act repeal',
    },
    intl: {
      ar: 'عودة سوريا إلى المجتمع الدولي والإقليمي',
      en: 'Reintegration into global community',
    },
    priority: {
      ar: 'توقيع اتفاقيات استثمارية بمليارات الدولارات',
      en: 'Multi-billion-dollar investment deals',
    },
  },
  {
    date: { ar: '2025 – 2026', en: '2025 – 2026' },
    shortTitle: {
      ar: 'استثمارات الطاقة أمام تحديات الدمج والإعمار',
      en: 'Energy Deals Meet Integration Challenges',
    },
    title: {
      ar: 'مشاريع الطاقة والبنية التحتية في مواجهة التحديات',
      en: 'Energy & Infrastructure Projects Facing Core Tests',
    },
    body: {
      ar: 'انطلقت مشاريع إصلاح قطاعات النفط والكهرباء وإعادة الإعمار، في وقت بقيت فيه ملفات الدمج العسكري (مثل قوات سوريا الديمقراطية) والوضع الإنساني والقدرة الشرائية للمواطنين تحديات رئيسية تنتظر الحل.',
      en: 'Oil, electricity, and reconstruction projects moved forward while military integration (such as the SDF), humanitarian recovery, and citizen purchasing power remained key challenges.',
    },
    focus: {
      ar: 'استثمارات الكهرباء والنفط وإعادة الإعمار',
      en: 'Electricity, oil & reconstruction',
    },
    intl: {
      ar: 'شراكات اقتصادية لتطوير البنية التحتية',
      en: 'Economic infrastructure partnerships',
    },
    priority: {
      ar: 'الدمج العسكري وتحسين القدرة الشرائية',
      en: 'Military integration & living standards',
    },
  },
];

export const LAB_FACTORS: LabFactorItem[] = [
  {
    title: {
      ar: '1. رفع العقوبات الدولية وإلغاء قانون قيصر',
      en: '1. Lifting Sanctions & Repealing Caesar Act',
    },
    desc: {
      ar: 'قرارات الولايات المتحدة والاتحاد الأوروبي وكندا والمملكة المتحدة.',
      en: 'Coordinated policy shifts by the US, EU, Canada, and UK.',
    },
  },
  {
    title: {
      ar: '2. اتفاقيات البنية التحتية والكهرباء والنفط',
      en: '2. Infrastructure, Power & Oil Agreements',
    },
    desc: {
      ar: 'مشروعات استثمارية بمليارات الدولارات لتوليد الكهرباء والتنقيب عن النفط.',
      en: 'Multi-billion-dollar projects for electricity generation and oil exploration.',
    },
  },
  {
    title: {
      ar: '3. استكمال الدمج العسكري وتوحيد المؤسسات',
      en: '3. Completing Military Integration',
    },
    desc: {
      ar: 'دمج القوات والمجموعات العسكرية ومنها قوات سوريا الديمقراطية في الدولة.',
      en: 'Integrating armed groups including the SDF into unified state institutions.',
    },
  },
];

export const LAB_STATUS_TEXT = {
  dipHigh: { ar: 'انفتاح واسع', en: 'Broad Openness' },
  dipLow: { ar: 'تواصل محدود', en: 'Limited Engagement' },
  energyHigh: { ar: 'انطلاقة استثمارية', en: 'Investment Momentum' },
  energyLow: { ar: 'نمو بطيء', en: 'Slow Growth' },
  secHigh: { ar: 'توحيد متقدم', en: 'Advanced Unification' },
  secLow: { ar: 'قيد الاستكمال', en: 'In Progress' },
  humanHigh: { ar: 'تعافٍ متكامل', en: 'Integrated Recovery' },
  humanLow: { ar: 'يتطلب دعماً مستمراً', en: 'Needs Ongoing Support' },
  summaryAll: {
    ar: 'اجتماع رفع العقوبات واستثمارات الطاقة مع استكمال الدمج العسكري يخلق أفضل بيئة مترابطة لإعادة الإعمار وتحسين القدرة الشرائية للمواطنين.',
    en: 'Combining sanctions relief, energy investments, and full military integration creates the strongest interconnected foundation for reconstruction and purchasing power.',
  },
  summaryNoSec: {
    ar: 'تشير التقارير إلى أن إلغاء قانون قيصر وبدء استثمارات الطاقة والكهرباء فتحا آفاقاً واسعة للنمو، غير أن ترجمة هذه الاستثمارات إلى تحسن كامل في القدرة الشرائية والاستقرار تتطلب استكمال دمج القوات العسكرية ومعالجة الوضع الإنساني.',
    en: 'Reports show that repealing the Caesar Act and launching power and oil deals opened major growth horizons, yet turning them into lasting stability requires completing military integration and addressing humanitarian needs.',
  },
  summaryNoSanctions: {
    ar: 'بدون رفع العقوبات الدولية وإلغاء قانون قيصر، تواجه اتفاقيات الطاقة وإعادة الإعمار عوائق قانونية ومالية تحدّ من تدفق الاستثمارات.',
    en: 'Without international sanctions relief and Caesar Act repeal, energy and reconstruction contracts face legal and financial barriers that limit capital inflows.',
  },
  summaryBase: {
    ar: 'المرحلة الانتقالية تحتاج إلى تلازم المسار الدبلوماسي والاقتصادي مع استكمال الدمج العسكري لضمان تعافي الوضع الإنساني.',
    en: 'The transitional phase requires diplomatic, economic, and military integration tracks advancing together to sustain humanitarian recovery.',
  },
};

export const QUESTION_BANK: QuizQuestion[] = [
  // Politics (4)
  {
    id: 'p1',
    topic: 'politics',
    type: 'mcq',
    q: {
      ar: 'متى سقط نظام بشار الأسد ودخلت سوريا المرحلة الانتقالية؟',
      en: 'When did the Bashar al-Assad regime fall and Syria enter its transitional phase?',
    },
    options: [
      { ar: 'ديسمبر 2024', en: 'December 2024' },
      { ar: 'يناير 2020', en: 'January 2020' },
      { ar: 'نوفمبر 2026', en: 'November 2026' },
      { ar: 'أغسطس 2018', en: 'August 2018' },
    ],
    correct: 0,
    explain: {
      ar: 'سقط نظام بشار الأسد في ديسمبر 2024، لتبدأ بعدها مباشرة المرحلة الانتقالية في سوريا.',
      en: 'The Bashar al-Assad regime fell in December 2024, directly launching Syria’s transitional phase.',
    },
  },
  {
    id: 'p2',
    topic: 'politics',
    type: 'mcq',
    q: {
      ar: 'من تولى قيادة المرحلة الانتقالية في سوريا، وما أبرز خطوة مؤسسية وردت في التقرير؟',
      en: 'Who led Syria’s transitional phase, and what key institutional step was highlighted?',
    },
    options: [
      {
        ar: 'أحمد الشرع، مع إعادة تفعيل المؤسسات وتشكيل مجلس الأمن القومي',
        en: 'Ahmed al-Sharaa, reactivating institutions & forming the National Security Council',
      },
      {
        ar: 'إلغاء جميع الوزارات واستبدالها بمجالس محلية فقط',
        en: 'Abolishing all ministries and replacing them with local councils only',
      },
      {
        ar: 'تأجيل بناء العلاقات الإقليمية والدولية حتى عام 2030',
        en: 'Postponing all foreign and regional diplomacy until 2030',
      },
      {
        ar: 'تجميد العمل في قطاعي النفط والكهرباء بالكامل',
        en: 'Freezing operations across the oil and electricity sectors',
      },
    ],
    correct: 0,
    explain: {
      ar: 'تولت حكومة انتقالية برئاسة أحمد الشرع، وركزت على إعادة تفعيل المؤسسات الرسمية وتشكيل مجلس الأمن القومي وبناء علاقات جديدة.',
      en: 'A transitional government led by Ahmed al-Sharaa reactivated official institutions, formed the National Security Council, and built new diplomatic ties.',
    },
  },
  {
    id: 'p3',
    topic: 'politics',
    type: 'tf',
    q: {
      ar: 'صح أم خطأ: اقتصر دور الحكومة الانتقالية على الشؤون المحلية دون بناء أي علاقات إقليمية أو دولية جديدة.',
      en: 'True or False: The transitional government focused solely on domestic affairs without building new regional or international relations.',
    },
    options: [
      { ar: 'صح', en: 'True' },
      { ar: 'خطأ', en: 'False' },
    ],
    correct: 1,
    explain: {
      ar: 'خطأ. عملت الحكومة الانتقالية بالتوازي مع تفعيل المؤسسات على بناء علاقات إقليمية ودولية جديدة.',
      en: 'False. Alongside reactivating institutions, the transitional government actively built new regional and international relations.',
    },
  },
  {
    id: 'p4',
    topic: 'politics',
    type: 'mcq',
    q: {
      ar: 'ما الهدف الرئيسي من تشكيل مجلس الأمن القومي في مطلع عام 2025؟',
      en: 'What was the main purpose of forming the National Security Council in early 2025?',
    },
    options: [
      {
        ar: 'تنسيق القرار الأمني والسياسي تحت مظلة الدولة الرسمية',
        en: 'Coordinating security and political decisions under official state oversight',
      },
      {
        ar: 'إغلاق الموانئ والمطارات أمام التجارة الدولية',
        en: 'Closing ports and airports to international trade',
      },
      {
        ar: 'استبدال الوزارات الاقتصادية بمجموعات خاصة',
        en: 'Replacing economic ministries with private entities',
      },
      {
        ar: 'منع التواصل الدبلوماسي مع دول الجوار',
        en: 'Blocking diplomatic engagement with neighboring countries',
      },
    ],
    correct: 0,
    explain: {
      ar: 'شُكّل مجلس الأمن القومي لتوحيد وتنظيم الملفات الأمنية والسياسية ضمن مؤسسات الدولة الجديدة.',
      en: 'The National Security Council was established to unify and organize security and strategic policy within state institutions.',
    },
  },

  // Sanctions (4)
  {
    id: 's1',
    topic: 'sanctions',
    type: 'mcq',
    q: {
      ar: 'ما الأثر المباشر لإلغاء قانون قيصر ورفع عقوبات الاتحاد الأوروبي وكندا والمملكة المتحدة؟',
      en: 'What was the direct result of repealing the Caesar Act and lifting EU, Canadian, and UK sanctions?',
    },
    options: [
      {
        ar: 'إتاحة توقيع اتفاقيات استثمارية بمليارات الدولارات للطاقة والبنية التحتية',
        en: 'Enabling multi-billion-dollar investment deals in energy and infrastructure',
      },
      {
        ar: 'توقف جميع المشاريع التنموية في المدن السورية',
        en: 'Halting all development projects across Syrian cities',
      },
      {
        ar: 'قطع العلاقات الدبلوماسية مع دول الجوار',
        en: 'Severing diplomatic ties with neighboring nations',
      },
      {
        ar: 'إغلاق قطاع التوليد الكهربائي والتنقيب عن النفط',
        en: 'Shutting down electricity generation and oil exploration',
      },
    ],
    correct: 0,
    explain: {
      ar: 'إلغاء قانون قيصر وأغلب العقوبات الاقتصادية الشاملة أتاح توقيع اتفاقيات استثمارية بمليارات الدولارات لتطوير البنية التحتية والكهرباء والنفط.',
      en: 'Repealing the Caesar Act and lifting broad sanctions unlocked multi-billion-dollar deals for infrastructure, power, and oil.',
    },
  },
  {
    id: 's2',
    topic: 'sanctions',
    type: 'mcq',
    q: {
      ar: 'أي من الأطراف التالية شارك في رفع أغلب العقوبات الاقتصادية الشاملة عن سوريا عام 2025؟',
      en: 'Which group of actors lifted most broad economic sanctions on Syria in 2025?',
    },
    options: [
      {
        ar: 'الولايات المتحدة، الاتحاد الأوروبي، كندا، والمملكة المتحدة',
        en: 'United States, European Union, Canada, and United Kingdom',
      },
      {
        ar: 'منظمة الصحة العالمية فقط',
        en: 'World Health Organization only',
      },
      {
        ar: 'اتحاد شركات النقل البحري فقط',
        en: 'Maritime shipping federation only',
      },
      {
        ar: 'لم تقم أي دولة برفع العقوبات عام 2025',
        en: 'No countries lifted sanctions in 2025',
      },
    ],
    correct: 0,
    explain: {
      ar: 'قامت كل من الولايات المتحدة والاتحاد الأوروبي وكندا والمملكة المتحدة برفع أغلب العقوبات الشاملة وإلغاء قانون قيصر عام 2025.',
      en: 'The US, EU, Canada, and UK all lifted most broad sanctions and repealed the Caesar Act in 2025.',
    },
  },
  {
    id: 's3',
    topic: 'sanctions',
    type: 'tf',
    q: {
      ar: 'صح أم خطأ: كان قانون قيصر الأميركي في السابق يشجع الشركات الأجنبية على الاستثمار في سوريا دون قيود.',
      en: 'True or False: Previously, the US Caesar Act encouraged foreign firms to invest in Syria without restriction.',
    },
    options: [
      { ar: 'صح', en: 'True' },
      { ar: 'خطأ', en: 'False' },
    ],
    correct: 1,
    explain: {
      ar: 'خطأ. قانون قيصر فرض قيوداً اقتصادية شديدة ردعت الشركات العالمية عن الاستثمار قبل إلغائه في عام 2025.',
      en: 'False. The Caesar Act imposed strict restrictions that deterred foreign investors until its repeal in 2025.',
    },
  },
  {
    id: 's4',
    topic: 'sanctions',
    type: 'mcq',
    q: {
      ar: 'لماذا شدد تقرير تلفزيون سوريا على متابعة «العقوبات المتبقية» رغم إلغاء قانون قيصر؟',
      en: 'Why did Syria TV highlight tracking "remaining sanctions" despite the repeal of the Caesar Act?',
    },
    options: [
      {
        ar: 'لضمان الوضوح القانوني أمام الشركات العالمية والمستثمرين عند عقد الشراكات',
        en: 'To ensure legal clarity and compliance for global investors forming partnerships',
      },
      {
        ar: 'لأن قانون قيصر لم يؤثر مطلقاً على أي قطاع اقتصادي',
        en: 'Because the Caesar Act never affected any economic sector',
      },
      {
        ar: 'لمنع إعادة إعمار شبكات الكهرباء والنفط',
        en: 'To block electricity and oil infrastructure repair',
      },
      {
        ar: 'لإيقاف التعاون مع الاتحاد الأوروبي',
        en: 'To suspend cooperation with the European Union',
      },
    ],
    correct: 0,
    explain: {
      ar: 'متابعة أي قيود متبقية محدودة أمر ضروري للشركات والمؤسسات المالية كي تعمل بأمان وقانونية خلال مرحلة الإعمار.',
      en: 'Monitoring any remaining targeted restrictions is crucial so companies and banks can operate safely and compliantly during reconstruction.',
    },
  },

  // Energy (3)
  {
    id: 'e1',
    topic: 'energy',
    type: 'mcq',
    q: {
      ar: 'على أي قطاعات ركزت الاتفاقيات الاستثمارية الجديدة بمليارات الدولارات عقب رفع العقوبات؟',
      en: 'Which sectors were prioritized by the multi-billion-dollar investment deals after sanctions relief?',
    },
    options: [
      {
        ar: 'البنية التحتية والتوليد الكهربائي والتنقيب عن النفط وإعادة الإعمار',
        en: 'Infrastructure, electricity generation, oil exploration & reconstruction',
      },
      {
        ar: 'صناعة السفن الفضائية فقط',
        en: 'Deep-space spacecraft manufacturing only',
      },
      {
        ar: 'إغلاق المصانع القديمة دون بديل',
        en: 'Shutting down factories with no replacement',
      },
      {
        ar: 'خفض إنتاج الكهرباء لتقليل الاستخدام',
        en: 'Reducing electricity generation to limit usage',
      },
    ],
    correct: 0,
    explain: {
      ar: 'تركزت الاستثمارات على إصلاح البنية التحتية، توليد الكهرباء، التنقيب عن النفط، ودفع عجلة إعادة الإعمار.',
      en: 'Investments targeted infrastructure repair, electricity generation, oil exploration, and reconstruction.',
    },
  },
  {
    id: 'e2',
    topic: 'energy',
    type: 'tf',
    q: {
      ar: 'صح أم خطأ: توقيع اتفاقيات الطاقة بمليارات الدولارات يؤدي تلقائياً إلى حل أزمة القدرة الشرائية بين ليلة وضحاها.',
      en: 'True or False: Signing multi-billion-dollar energy deals automatically solves purchasing-power challenges overnight.',
    },
    options: [
      { ar: 'صح', en: 'True' },
      { ar: 'خطأ', en: 'False' },
    ],
    correct: 1,
    explain: {
      ar: 'خطأ. تحويل الاتفاقيات إلى تحسن ملموس في حياة المواطنين يتطلب وقتاً، وتنفيذاً متواصلاً، واستقراراً أمنياً.',
      en: 'False. Turning signed deals into daily living improvements requires time, sustained execution, and security stability.',
    },
  },
  {
    id: 'e3',
    topic: 'energy',
    type: 'mcq',
    q: {
      ar: 'ما الدور الحيوي الذي يلعبه تأهيل قطاع الكهرباء في مرحلة إعادة الإعمار؟',
      en: 'Why is rehabilitating the electricity sector vital during reconstruction?',
    },
    options: [
      {
        ar: 'تشغيل المصانع والمستشفيات والمدارس والخدمات اليومية للمواطنين',
        en: 'Powering factories, hospitals, schools, and essential daily services',
      },
      {
        ar: 'استبدال الحاجة لإعادة دمج القوات العسكرية',
        en: 'Eliminating the need for military integration',
      },
      {
        ar: 'وقف مشاريع التنقيب عن النفط',
        en: 'Ending oil exploration projects',
      },
      {
        ar: 'تقليص العلاقات التجارية الدولية',
        en: 'Reducing international trade ties',
      },
    ],
    correct: 0,
    explain: {
      ar: 'الطاقة الكهربائية المستقرة هي عصب الاقتصاد الحديث لإعادة تشغيل الإنتاج والخدمات الصحية والتعليمية.',
      en: 'Reliable electricity powers industrial recovery as well as healthcare, education, and civic services.',
    },
  },

  // Security & Humanitarian (4)
  {
    id: 'sec1',
    topic: 'security',
    type: 'mcq',
    q: {
      ar: 'أي من المجموعات التالية أشار التقرير إلى تحدي دمجها ضمن مؤسسات الدولة السورية؟',
      en: 'Which group did the report cite regarding the challenge of integration into Syrian state institutions?',
    },
    options: [
      { ar: 'قوات سوريا الديمقراطية', en: 'Syrian Democratic Forces (SDF)' },
      { ar: 'منظمة التجارة العالمية', en: 'World Trade Organization' },
      { ar: 'الاتحاد الأوروبي للطاقة', en: 'European Energy Union' },
      { ar: 'صندوق النقد الدولي', en: 'International Monetary Fund' },
    ],
    correct: 0,
    explain: {
      ar: 'تواجه المرحلة الانتقالية تحديات أمنية تتركز في استكمال دمج القوات والمجموعات العسكرية، ومنها قوات سوريا الديمقراطية، في مؤسسات الدولة.',
      en: 'The transition faces security challenges focused on integrating armed formations, including the SDF, into state institutions.',
    },
  },
  {
    id: 'sec2',
    topic: 'security',
    type: 'mcq',
    q: {
      ar: 'ما التحديات الاقتصادية والاجتماعية التي لا تزال قائمة إلى جانب الدمج العسكري؟',
      en: 'What economic and social challenges persist alongside military integration?',
    },
    options: [
      {
        ar: 'الوضع الإنساني وإعادة الإعمار والقدرة الشرائية للمواطنين',
        en: 'Humanitarian situation, reconstruction costs & citizen purchasing power',
      },
      {
        ar: 'فائض فائق في إنتاج الكهرباء يفوق حاجة السكان',
        en: 'A massive electricity surplus far exceeding demand',
      },
      {
        ar: 'عدم وجود أي مصادر أو تقارير تغطي التطورات',
        en: 'A complete absence of reports covering developments',
      },
      {
        ar: 'انعدام الاتفاقيات الاستثمارية الموقعة في الطاقة',
        en: 'Zero investment agreements signed in energy',
      },
    ],
    correct: 0,
    explain: {
      ar: 'رغم الإنجازات والاتفاقيات الاستثمارية، لا تزال سوريا تواجه تحديات الوضع الإنساني وإعادة الإعمار والقدرة الشرائية للمواطنين.',
      en: 'Despite diplomatic and investment progress, humanitarian pressures, reconstruction needs, and purchasing power remain critical challenges.',
    },
  },
  {
    id: 'sec3',
    topic: 'security',
    type: 'tf',
    q: {
      ar: 'صح أم خطأ: يمكن أن تتسارع مشاريع الإعمار والطاقة بشكل كامل دون الحاجة لتحقيق استقرار أمني ودمج عسكري.',
      en: 'True or False: Energy and reconstruction projects can fully accelerate without security stability or military integration.',
    },
    options: [
      { ar: 'صح', en: 'True' },
      { ar: 'خطأ', en: 'False' },
    ],
    correct: 1,
    explain: {
      ar: 'خطأ. الاستقرار الأمني وتوحيد المؤسسات العسكرية يعززان ثقة المستثمرين ويسرّعان تنفيذ مشاريع الإعمار.',
      en: 'False. Security stability and unified military institutions strengthen investor confidence and accelerate reconstruction delivery.',
    },
  },
  {
    id: 'sec4',
    topic: 'security',
    type: 'mcq',
    q: {
      ar: 'ماذا يُقصد بمفهوم «القدرة الشرائية» للمواطنين في سياق الدرس؟',
      en: 'What does "purchasing power" mean for citizens in the context of this lesson?',
    },
    options: [
      {
        ar: 'مدى قدرة دخل الأسرة على تأمين احتياجاتها اليومية الأساسية من سلع وخدمات',
        en: "A household income's ability to afford essential daily goods and services",
      },
      {
        ar: 'عدد الوزارات الرسمية في العاصمة',
        en: 'The total number of official ministries in the capital',
      },
      {
        ar: 'حجم اتفاقيات التنقيب عن النفط الموقعة مع الخارج',
        en: 'The size of foreign oil exploration contracts signed',
      },
      {
        ar: 'تاريخ إلغاء قانون قيصر في عام 2025',
        en: 'The calendar date the Caesar Act was repealed in 2025',
      },
    ],
    correct: 0,
    explain: {
      ar: 'القدرة الشرائية تعكس قيمة الدخل الفعلي للمواطن مقارنة بأسعار الغذاء والطاقة والخدمات اليومية.',
      en: 'Purchasing power measures how much real food, energy, and basic services a family can afford with its income.',
    },
  },
];

const qById = (id: string): QuizQuestion => {
  const found = QUESTION_BANK.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Missing question ${id}`);
  }
  return found;
};

export const PRACTICE_QUIZ_SETS: PracticeQuizSet[] = [
  {
    id: 'core',
    topicLabel: { ar: 'مراجعة أساسية · 5 أسئلة', en: 'Core Review · 5 Questions' },
    title: { ar: 'الاختبار التأسيسي الشامل', en: 'Core Comprehension Quiz' },
    description: {
      ar: 'الأسئلة الخمسة الأساسية التي تغطي أهم نقاط التحول في سوريا (2024–2026).',
      en: 'The five foundational questions covering Syria’s main 2024–2026 milestones.',
    },
    questions: [qById('p1'), qById('p2'), qById('s1'), qById('sec1'), qById('sec2')],
  },
  {
    id: 'politics-sanctions',
    topicLabel: { ar: 'المحور 1 و 2 · 5 أسئلة', en: 'Units 1 & 2 · 5 Questions' },
    title: { ar: 'السياسة والعقوبات الدولية', en: 'Politics & Sanctions Relief' },
    description: {
      ar: 'اختبار مركّز حول المرحلة الانتقالية ومجلس الأمن القومي وإلغاء قانون قيصر.',
      en: 'Focused quiz on the transitional government, National Security Council, and Caesar Act.',
    },
    questions: [qById('p3'), qById('p4'), qById('s2'), qById('s3'), qById('s4')],
  },
  {
    id: 'energy-security',
    topicLabel: { ar: 'المحور 3 و 4 · 5 أسئلة', en: 'Units 3 & 4 · 5 Questions' },
    title: { ar: 'الطاقة والدمج العسكري والمعيشة', en: 'Energy, Security & Living Standards' },
    description: {
      ar: 'اختبار تطبيقي حول مشاريع الكهرباء والنفط والدمج العسكري والقدرة الشرائية.',
      en: 'Applied quiz on power/oil projects, military integration, and purchasing power.',
    },
    questions: [qById('e1'), qById('e2'), qById('e3'), qById('sec3'), qById('sec4')],
  },
];

export const FINAL_EXAMS: FinalExamConfig[] = [
  {
    id: 'final-a',
    code: 'EXAM A',
    title: {
      ar: 'الاختبار النهائي الشامل (النموذج أ)',
      en: 'Comprehensive Final Exam (Form A)',
    },
    subtitle: {
      ar: 'تقييم متكامل يشمل جميع المحاور الأربعة: السياسة، العقوبات، الطاقة، والأمن والإنسانيات.',
      en: 'Full assessment spanning all four units: Politics, Sanctions, Energy, and Security.',
    },
    durationMinutes: 15,
    passingScore: 70,
    questionCount: 12,
    questions: [
      qById('p1'),
      qById('p2'),
      qById('p4'),
      qById('s1'),
      qById('s2'),
      qById('s4'),
      qById('e1'),
      qById('e2'),
      qById('e3'),
      qById('sec1'),
      qById('sec2'),
      qById('sec4'),
    ],
  },
  {
    id: 'final-b',
    code: 'EXAM B',
    title: {
      ar: 'اختبار التحليل وصح أم خطأ (النموذج ب)',
      en: 'Analytical & True/False Final (Form B)',
    },
    subtitle: {
      ar: 'يركز على الفهم النقدي، التمييز بين الفرص والتحديات، وأسئلة الصواب والخطأ.',
      en: 'Focuses on critical reasoning, opportunities vs. challenges, and True/False items.',
    },
    durationMinutes: 10,
    passingScore: 70,
    questionCount: 10,
    questions: [
      qById('p3'),
      qById('s3'),
      qById('e2'),
      qById('sec3'),
      qById('p2'),
      qById('s4'),
      qById('e3'),
      qById('sec1'),
      qById('sec4'),
      qById('s1'),
    ],
  },
  {
    id: 'final-c',
    code: 'EXAM C',
    title: {
      ar: 'تحدي السرعة النهائي (النموذج ج)',
      en: 'Timed Speed Challenge Final (Form C)',
    },
    subtitle: {
      ar: 'اختبار سريع ومكثف لقياس الجاهزية الفورية لأهم التواريخ والمفاهيم الأساسية.',
      en: 'Fast-paced check testing instant recall of key dates, actors, and core concepts.',
    },
    durationMinutes: 6,
    passingScore: 75,
    questionCount: 8,
    questions: [
      qById('p1'),
      qById('p4'),
      qById('s2'),
      qById('s3'),
      qById('e1'),
      qById('sec1'),
      qById('sec2'),
      qById('sec3'),
    ],
  },
];

export const VERIFIED_SOURCES: SourceRow[] = [
  {
    id: 1,
    title: {
      ar: 'بعد إلغاء "قيصر".. ما العقوبات الأميركية المتبقية على سوريا؟',
      en: 'After Repealing "Caesar": Which US Sanctions Remain on Syria?',
    },
    publisher: { ar: 'تلفزيون سوريا', en: 'Syria TV' },
    type: { ar: 'تقرير إخباري', en: 'News Report' },
    year: 2025,
  },
  {
    id: 2,
    title: {
      ar: 'حصاد عام 2025 في سوريا.. أحداث مفصلية ومرحلة جديدة',
      en: '2025 Year in Review for Syria: Defining Events & a New Phase',
    },
    publisher: { ar: 'قناة الجزيرة', en: 'Al Jazeera' },
    type: { ar: 'تقرير إخباري', en: 'News Report' },
    year: 2025,
  },
  {
    id: 3,
    title: {
      ar: 'سوريا في 2025.. عام التحولات الكبرى',
      en: 'Syria in 2025: The Year of Major Transformations',
    },
    publisher: { ar: 'Ultra Syria', en: 'Ultra Syria' },
    type: { ar: 'نظرة شاملة', en: 'Overview' },
    year: 2025,
  },
  {
    id: 4,
    title: {
      ar: 'سوريا بعد عام التحول: إنجازات تحققت وتحديات تنتظر',
      en: 'Syria One Year After the Transition: Achievements & Remaining Challenges',
    },
    publisher: { ar: 'الشرق بلومبرغ', en: 'Asharq Bloomberg' },
    type: { ar: 'تقرير تحليلي', en: 'Analytical Report' },
    year: 2025,
  },
  {
    id: 5,
    title: {
      ar: 'الوضع الأمني والإنساني في سوريا بعد سقوط الأسد',
      en: 'The Security and Humanitarian Situation in Syria After Assad',
    },
    publisher: { ar: 'مركز أسبار', en: 'Asbar Center' },
    type: { ar: 'تقرير بحثي', en: 'Research Report' },
    year: 2025,
  },
];
