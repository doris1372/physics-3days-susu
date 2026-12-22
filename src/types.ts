export type SectionId = 'mechanics' | 'thermo' | 'electrostatics' | 'current';

export type TicketStatus = 'new' | 'hard' | 'almost' | 'done';

export interface FormulaVar {
  symbol: string; // LaTeX
  name: string;
  unit: string;
}

export interface FormulaItem {
  id: string;
  title: string;
  latex: string;
  plainMeaning: string;
  vars: FormulaVar[];
  memoryHook: string;
  rearrangements?: { label: string; latex: string }[];
  isCore?: boolean;
}

export interface TheoryBlock {
  heading: string;
  points: string[];
  note?: string;
}

export interface WorkedTask {
  id: string;
  difficulty: 'Базовая' | 'Типичная на 4';
  statement: string;
  given: string[];
  siHint?: string;
  formulaHint: string; // LaTeX
  steps: string[];
  answer: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  questionLatex?: string;
  options: { label: string; isLatex?: boolean }[];
  correctIndex: number;
  explanation: string;
}

export interface Ticket {
  id: number;
  title: string;
  shortTitle: string;
  section: SectionId;
  daySuggested: 1 | 2 | 3;
  isDefaultCore20: boolean;
  minutes: number;
  difficulty: 1 | 2 | 3;
  overlap50: string[]; // Question numbers from the 50-question list
  whyInCore?: string;
  essence30s: string;
  lifeAnalogy: { title: string; text: string };
  theory: TheoryBlock[];
  formulas: FormulaItem[];
  sketchGuide: { title: string; steps: string[] };
  tasks: WorkedTask[];
  quiz: QuizQuestion[];
  oralPlan: string[]; // Opening phrases and bullet flow for speaking to the examiner
  commonTraps: string[];
  examChecklist4: string[];
}

export interface StudyDayBlock {
  label: string;
  durationMin: number;
  type: 'learn' | 'break' | 'warmup' | 'practice' | 'exam';
  ticketIds?: number[];
  note: string;
}

export interface StudyDayPlan {
  day: 1 | 2 | 3;
  title: string;
  subtitle: string;
  totalMinutes: number;
  blocks: StudyDayBlock[];
}

export interface MockExamRecord {
  id: string;
  date: string;
  ticketId: number;
  mode: 'core20' | 'all25';
  grade: 2 | 3 | 4 | 5;
  timeSpentSec: number;
}

export interface FormulaBuilderChallenge {
  id: string;
  ticketId: number;
  prompt: string;
  targetLabel: string; // e.g. "a ="
  mode: 'fraction' | 'product' | 'sum';
  numeratorTarget?: string[];
  denominatorTarget?: string[];
  productTarget?: string[];
  sumTarget?: string[];
  pool: string[];
  displayLatex: string;
  tip: string;
}

export interface SIConversionQuestion {
  id: string;
  rawValue: string;
  targetUnit: string;
  options: string[];
  correctIndex: number;
  rule: string;
  exampleTicketId: number;
}

export interface ExtraQuestion50 {
  num: number;
  title: string;
  mappedTickets: number[]; // empty if not in 1-25
  blitzEssence?: string;
  blitzFormula?: string;
  blitzExample?: string;
}

export interface StudyProgress {
  statuses: Record<number, TicketStatus>;
  core20Ids: number[];
  notes: Record<number, string>;
  flashcardStats: Record<string, { box: number; seen: number }>; // box: 0=hard, 1=ok, 2=known
  dailyMinutes: Record<1 | 2 | 3, number>;
  activeDay: 1 | 2 | 3;
  lastTicketId: number;
  streakDays: number;
  lastStudyDate: string;
  mockHistory: MockExamRecord[];
  quizStats: { answered: number; correct: number };
  theme: 'light' | 'dark';
}
