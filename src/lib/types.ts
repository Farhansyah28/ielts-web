export type ExamMode = 'academic' | 'general';
export type ModuleType = 'listening' | 'reading' | 'writing' | 'speaking';

export interface AISettings {
  baseUrl: string;
  apiKey: string;
  generatorModel: string;
  graderModel: string;
  speakingSpeed: number;
  preferredAccent: 'en-GB' | 'en-AU' | 'en-US';
  learnerName: string;
  targetBand: number;
}

export type QuestionType =
  | 'tfng'
  | 'ynng'
  | 'mcq'
  | 'matching_headings'
  | 'completion'
  | 'short_answer';

export interface ObjectiveQuestion {
  id: string;
  number: number;
  type: QuestionType;
  prompt: string;
  options?: string[];
  answer: string;
  acceptedAnswers?: string[];
  explanation?: string;
  evidenceRef?: string;
}

export interface ListeningSpeaker {
  name: string;
  gender: 'female' | 'male';
  accent: 'en-GB' | 'en-AU' | 'en-US';
}

export interface ListeningLine {
  speaker: string;
  text: string;
}

export interface ListeningPart {
  partNumber: 1 | 2 | 3 | 4;
  title: string;
  context: string;
  speakers: ListeningSpeaker[];
  script: ListeningLine[];
  questions: ObjectiveQuestion[];
  /** Official recording (e.g. /audio/listening-1-form-completion.mp3). When set, playback uses this file instead of TTS. */
  audioUrl?: string;
}

export interface ListeningTest {
  id: string;
  title: string;
  topic: string;
  isAiGenerated?: boolean;
  isOfficialSample?: boolean;
  parts: ListeningPart[];
}

export interface ReadingPassage {
  passageNumber: 1 | 2 | 3;
  title: string;
  subtitle?: string;
  paragraphs: { label: string; text: string }[];
  questions: ObjectiveQuestion[];
}

export interface ReadingTest {
  id: string;
  title: string;
  mode: ExamMode;
  isAiGenerated?: boolean;
  isOfficialSample?: boolean;
  passages: ReadingPassage[];
}

export interface ChartSeries {
  name: string;
  color?: string;
  values: number[];
}

export interface ChartSpec {
  kind: 'line' | 'bar' | 'pie' | 'table' | 'process';
  title: string;
  unit?: string;
  xLabel?: string;
  yLabel?: string;
  labels: string[];
  series: ChartSeries[];
  steps?: string[];
}

export interface QuestionTypeStat {
  correct: number;
  total: number;
}

export interface WritingTest {
  id: string;
  title: string;
  mode: ExamMode;
  isAiGenerated?: boolean;
  isOfficialSample?: boolean;
  task1: {
    prompt: string;
    minWords: number;
    letterTone?: 'formal' | 'semi-formal' | 'informal';
    chart?: ChartSpec;
  };
  task2: {
    prompt: string;
    essayType: string;
    minWords: number;
  };
}

export interface VocabEntry {
  id: string;
  word: string;
  meaning: string;
  example: string;
  bandLevel?: string;
  sourceModule: ModuleType;
  createdAt: string;
}

export interface MistakeEntry {
  id: string;
  original: string;
  correction: string;
  reason: string;
  sourceModule: ModuleType;
  createdAt: string;
}

export interface WritingFeedback {
  task1Band: number;
  task2Band: number;
  overallBand: number;
  criteria: {
    taskResponse: number;
    coherence: number;
    lexical: number;
    grammar: number;
  };
  strengths: string[];
  improvements: string[];
  task1Feedback: string;
  task2Feedback: string;
  band8Rewrite: string;
  vocabulary: Omit<VocabEntry, 'id' | 'sourceModule' | 'createdAt'>[];
  mistakes: Omit<MistakeEntry, 'id' | 'sourceModule' | 'createdAt'>[];
}

export interface SpeakingTest {
  id: string;
  title: string;
  isAiGenerated?: boolean;
  isOfficialSample?: boolean;
  topic?: string;
  part1: {
    topic: string;
    questions: string[];
  };
  part2: {
    topic: string;
    bullets: string[];
    prepSeconds: number;
    speakSeconds: number;
  };
  part3: {
    theme: string;
    questions: string[];
  };
}

export interface SpeakingTurn {
  role: 'examiner' | 'candidate';
  part: 1 | 2 | 3;
  text: string;
  timestamp: number;
}

export interface SpeakingFeedback {
  overallBand: number;
  criteria: {
    fluency: number;
    lexical: number;
    grammar: number;
    pronunciationNote: string;
  };
  strengths: string[];
  improvements: string[];
  sampleUpgrade: string;
  vocabulary: Omit<VocabEntry, 'id' | 'sourceModule' | 'createdAt'>[];
  mistakes: Omit<MistakeEntry, 'id' | 'sourceModule' | 'createdAt'>[];
}

export interface ObjectiveExplanation {
  questionNumber: number;
  explanation: string;
  evidenceQuote: string;
}

export interface ObjectiveReviewResult {
  explanations: ObjectiveExplanation[];
  vocabulary: Omit<VocabEntry, 'id' | 'sourceModule' | 'createdAt'>[];
  mistakes: Omit<MistakeEntry, 'id' | 'sourceModule' | 'createdAt'>[];
}

export interface AttemptRecord {
  id: string;
  testId?: string;
  module: ModuleType | 'mock';
  mode: ExamMode;
  title: string;
  band: number;
  rawScore?: string;
  subBands?: {
    listening?: number;
    reading?: number;
    writing?: number;
    speaking?: number;
  };
  summary: string;
  reviewText?: string;
  createdAt: string;
}
