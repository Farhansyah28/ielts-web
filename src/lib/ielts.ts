import { ExamMode, ObjectiveQuestion } from './types';

export function roundHalfBand(score: number): number {
  const clamped = Math.max(0, Math.min(9, score));
  return Math.round(clamped * 2) / 2;
}

export function averageIeltsBand(bands: number[]): number {
  if (bands.length === 0) return 0;
  const avg = bands.reduce((sum, v) => sum + v, 0) / bands.length;
  // Official IELTS rounding: .25 -> .5, .75 -> next whole
  return Math.round(avg * 2) / 2;
}

export function rawScoreToBand(
  correct: number,
  total: number,
  module: 'listening' | 'reading',
  mode: ExamMode = 'academic'
): number {
  if (total <= 0) return 0;
  const scaled40 = Math.round((correct / total) * 40);

  if (module === 'reading' && mode === 'general') {
    if (scaled40 >= 40) return 9.0;
    if (scaled40 >= 39) return 8.5;
    if (scaled40 >= 37) return 8.0;
    if (scaled40 >= 36) return 7.5;
    if (scaled40 >= 34) return 7.0;
    if (scaled40 >= 32) return 6.5;
    if (scaled40 >= 30) return 6.0;
    if (scaled40 >= 27) return 5.5;
    if (scaled40 >= 23) return 5.0;
    if (scaled40 >= 19) return 4.5;
    if (scaled40 >= 15) return 4.0;
    return 3.5;
  }

  // Official Academic Reading / Listening 40-item band approximation
  if (scaled40 >= 39) return 9.0;
  if (scaled40 >= 37) return 8.5;
  if (scaled40 >= 35) return 8.0;
  if (scaled40 >= 33) return 7.5;
  if (scaled40 >= 30) return 7.0;
  if (scaled40 >= 27) return 6.5;
  if (scaled40 >= 23) return 6.0;
  if (scaled40 >= 19) return 5.5;
  if (scaled40 >= 15) return 5.0;
  if (scaled40 >= 12) return 4.5;
  if (scaled40 >= 9) return 4.0;
  return 3.5;
}

export function normalizeObjectiveAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:'"()]/g, '')
    .replace(/\s+/g, ' ');
}

export function isObjectiveAnswerCorrect(
  question: ObjectiveQuestion,
  userAnswer: string | undefined
): boolean {
  if (!userAnswer) return false;
  const normUser = normalizeObjectiveAnswer(userAnswer);
  if (!normUser) return false;

  const candidates = [question.answer, ...(question.acceptedAnswers ?? [])];
  for (const rawCandidate of candidates) {
    const normCand = normalizeObjectiveAnswer(rawCandidate);
    if (normUser === normCand) return true;
    // Match MCQ letter prefix e.g. "B" against "B. Something"
    if (
      question.type === 'mcq' ||
      question.type === 'matching_headings'
    ) {
      const userLetter = normUser.split(' ')[0];
      const candLetter = normCand.split(' ')[0];
      if (userLetter && candLetter && userLetter === candLetter && candLetter.length <= 4) {
        return true;
      }
    }
  }
  return false;
}

export function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
