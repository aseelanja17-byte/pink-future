export type Language = 'ar' | 'en';

export type LessonTopicId = 'politics' | 'sanctions' | 'energy' | 'security';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface PillarItem {
  id: LessonTopicId;
  code: string;
  shortTitle: LocalizedText;
  tag: LocalizedText;
  title: LocalizedText;
  desc: LocalizedText;
}

export interface KeyElementPoint {
  label: LocalizedText;
  detail: LocalizedText;
}

export interface GlossaryItem {
  term: LocalizedText;
  category: LocalizedText;
  definition: LocalizedText;
}

export interface LessonChapter {
  id: LessonTopicId;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  timeframe: LocalizedText;
  summary: LocalizedText;
  detailedParagraphs: LocalizedText[];
  keyElements: KeyElementPoint[];
  causeAndEffect: {
    cause: LocalizedText;
    effect: LocalizedText;
  }[];
  takeaway: LocalizedText;
}

export interface ConceptCardItem {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  example: LocalizedText;
  iconName: 'landmark' | 'unlock' | 'zap' | 'users';
}

export interface TimelineStepItem {
  date: LocalizedText;
  shortTitle: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
  focus: LocalizedText;
  intl: LocalizedText;
  priority: LocalizedText;
}

export interface LabFactorItem {
  title: LocalizedText;
  desc: LocalizedText;
}

export interface QuizQuestion {
  id: string;
  topic: LessonTopicId;
  type: 'mcq' | 'tf';
  q: LocalizedText;
  options: LocalizedText[];
  correct: number;
  explain: LocalizedText;
}

export interface PracticeQuizSet {
  id: string;
  topicLabel: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  questions: QuizQuestion[];
}

export interface FinalExamConfig {
  id: string;
  code: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  durationMinutes: number;
  passingScore: number;
  questionCount: number;
  questions: QuizQuestion[];
}

export interface SourceRow {
  id: number;
  title: LocalizedText;
  publisher: LocalizedText;
  type: LocalizedText;
  year: number;
}

export interface ExamResultRecord {
  examId: string;
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  completedAt: string;
  answers: Record<number, number>;
}

export interface PersistedProgress {
  language: Language;
  activePillar: number;
  visitedPillars: number[];
  reviewedChapters: LessonTopicId[];
  activeTimeline: number;
  factors: [boolean, boolean, boolean];
  practiceAnswers: Record<string, Record<number, number>>;
  note: string;
  finalExamResults: Record<string, ExamResultRecord>;
  gameBestScores?: {
    matchBestMoves?: number;
    timelineBestAttempts?: number;
    speedBestScore?: number;
    mapActivityBestScore?: number;
  };
}
