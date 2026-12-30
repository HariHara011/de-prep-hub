export type ProvenanceTag = 'official' | 'snippet-indexed' | 'aggregator-cite' | 'untagged';

export type QuestionStatus = 'not-started' | 'practicing' | 'mastered' | 'review';

export type DepartmentId =
  | 'overview'
  | 'tracks'
  | 'plan'
  | 'questions'
  | 'genai'
  | 'resources'
  | 'tracker';

export type TrackId =
  | 'sql'
  | 'python'
  | 'system-design'
  | 'cloud'
  | 'spark'
  | 'streaming'
  | 'patterns'
  | 'genai'
  | 'behavioral';

export interface ResourceLink {
  id: string;
  title: string;
  url: string;
  department: string;
  subCategory?: string;
  type: 'doc' | 'course' | 'book' | 'repo' | 'article' | 'practice' | 'video' | 'other';
  provenance: ProvenanceTag;
  duration?: string;
  notes?: string;
  sourceScreenshots: string[];
}

export interface StudyBlock {
  slot: string;
  minutes: number;
  activity: string;
}

export interface TopicSplit {
  topic: string;
  share: string;
  percent: number;
  why: string;
  department?: string;
}

export interface PrepDay {
  id: string;
  dayLabel: string;
  title: string;
  duration?: string;
  focus?: string;
  drills: {
    id: string;
    text: string;
    questionRefs?: string[];
    links?: { label: string; url: string; provenance?: ProvenanceTag }[];
  }[];
  artifacts?: string[];
  resources?: string[];
  notes?: string;
}

export interface PrepCheckpoint {
  id: string;
  weekNumber: number;
  title: string;
  criteria: string;
  passThreshold?: string;
  questionRefs?: string[];
}

export interface PrepWeek {
  weekNumber: number;
  title: string;
  theme: string;
  goal?: string;
  hours?: string;
  reading?: { label: string; url?: string; provenance?: ProvenanceTag }[];
  days: PrepDay[];
  weekend?: PrepDay[];
  checkpoint?: PrepCheckpoint;
  artifacts?: string[];
  sourceScreenshots: string[];
}

export interface PrepSectionTable {
  heading: string;
  description?: string;
  columns: string[];
  rows: string[][];
}

export interface PlanSection {
  id: string;
  number: string;
  title: string;
  summary?: string;
  bullets?: string[];
  callout?: string;
  tables?: PrepSectionTable[];
  links?: { label: string; url: string; provenance?: ProvenanceTag }[];
  sourceScreenshots: string[];
}

export interface QuestionItem {
  id: string;
  qNum: string;
  section: string;
  department: string;
  prompt: string;
  details?: string;
  keyPoints?: string[];
  companies?: string[];
  difficulty?: string;
  frequency?: number; // 1-5
  importance?: number; // 1-5
  score?: number;
  provenance: ProvenanceTag;
  sourceLabel?: string;
  sourceUrl?: string;
  tags?: string[];
  isGenAI?: boolean;
  sourceScreenshots: string[];
}

export interface PriorityRankingRow {
  rank: number;
  topic: string;
  freqStars: number;
  impactStars: number;
  score: number;
  qRef?: string;
  department?: string;
}

export interface GenAISubTopic {
  rank: number;
  title: string;
  whyDE: string;
  weightStars: number;
  department?: string;
}

export interface GenAICourse {
  id: string;
  course: string;
  duration: string;
  url: string;
  provenance: ProvenanceTag;
  focus?: string;
}

export interface DailyActivityEntry {
  date: string; // YYYY-MM-DD in local time
  minutes: number;
  completedIds: string[];
  slotsDone: string[];
  journal: string;
  mood?: 'great' | 'solid' | 'tough';
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  department: string;
  createdAt: string;
  nextReviewDate: string; // YYYY-MM-DD
  intervalDays: number;
  repetitions: number;
  ease: number;
}

export interface ManualPatchItem {
  id: string;
  title: string;
  department: string;
  reason: string;
  resolved: boolean;
  createdAt: string;
}

export interface ProgressState {
  version: 1;
  completedItems: Record<string, string>; // id -> ISO timestamp
  questionStatus: Record<string, QuestionStatus>;
  itemNotes: Record<string, string>;
  checkpointScores: Record<string, number>; // checkpointId -> 0..5
  dailyActivity: Record<string, DailyActivityEntry>; // YYYY-MM-DD -> entry
  flashcards: FlashcardItem[];
  manualPatchItems: ManualPatchItem[];
  streakConfig: {
    dailyGoalMinutes: number;
    minMinutesForStreak: number;
    mode: 'weekday' | 'weekend';
    targetStartDate: string;
  };
  lastExportedAt: string | null;
  bookmarks: string[];
}

export interface PrepDataset {
  meta: {
    title: string;
    subtitle: string;
    sourceCount: number;
    totalHoursLabel: string;
    genAIQuestionCount: number;
    planDate: string;
    targetCompanies: string[];
    targetLocations: string[];
    targetLevels: string[];
  };
  provenanceLegend: {
    tag: ProvenanceTag;
    meaning: string;
  }[];
  planSections: PlanSection[];
  timeBudget: {
    totalCommitment: PrepSectionTable;
    weekdaySlots: StudyBlock[];
    weekendSlots: StudyBlock[];
    topicSplit: TopicSplit[];
    noIdeRule: string;
  };
  weeks: PrepWeek[];
  priorityRankings: PriorityRankingRow[];
  questions: QuestionItem[];
  questionSections: PlanSection[];
  genAI: {
    subTopics: GenAISubTopic[];
    courses: GenAICourse[];
    sections: PlanSection[];
    questions: QuestionItem[];
  };
  resources: ResourceLink[];
}
