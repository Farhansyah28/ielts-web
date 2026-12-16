import {
  ExamMode,
  ListeningTest,
  ReadingTest,
  SpeakingTest,
  WritingTest,
} from './types';
import {
  MOCK_EXCLUSIVE_LISTENING,
  STARTER_LISTENING_SETS,
} from './packs/listening';
import {
  ACADEMIC_READING_SETS,
  MOCK_EXCLUSIVE_READING_AC,
} from './packs/reading-academic';
import {
  GENERAL_READING_SETS,
  MOCK_EXCLUSIVE_READING_GEN,
} from './packs/reading-general';
import {
  ACADEMIC_WRITING_SETS,
  GENERAL_WRITING_SETS,
  MOCK_EXCLUSIVE_WRITING_AC,
  MOCK_EXCLUSIVE_WRITING_GEN,
} from './packs/writing';
import {
  MOCK_EXCLUSIVE_SPEAKING,
  STARTER_SPEAKING,
  STARTER_SPEAKING_SETS,
} from './packs/speaking';

export const STARTER_LISTENING: ListeningTest = STARTER_LISTENING_SETS[0];

export {
  STARTER_LISTENING_SETS,
  STARTER_SPEAKING,
  STARTER_SPEAKING_SETS,
};

export function getStarterReadingSets(mode: ExamMode): ReadingTest[] {
  return mode === 'general' ? GENERAL_READING_SETS : ACADEMIC_READING_SETS;
}

export function getStarterReading(mode: ExamMode): ReadingTest {
  return getStarterReadingSets(mode)[0];
}

export function getStarterWritingSets(mode: ExamMode): WritingTest[] {
  return mode === 'general' ? GENERAL_WRITING_SETS : ACADEMIC_WRITING_SETS;
}

export function getStarterWriting(mode: ExamMode): WritingTest {
  return getStarterWritingSets(mode)[0];
}

export interface StarterMockBundle {
  index: number;
  isExclusive: boolean;
  listening: ListeningTest;
  reading: ReadingTest;
  writing: WritingTest;
  speaking: SpeakingTest;
}

/**
 * Builds 20 Full Mock Starter Bundles for a given ExamMode:
 * - #1–#15 reuse standalone starter sets 0..14
 * - #16–#20 are unseen exclusive bundles distinct from all standalone sets
 */
export function getStarterMockBundles(mode: ExamMode): StarterMockBundle[] {
  const readingSets = getStarterReadingSets(mode);
  const writingSets = getStarterWritingSets(mode);
  const exclReading =
    mode === 'general' ? MOCK_EXCLUSIVE_READING_GEN : MOCK_EXCLUSIVE_READING_AC;
  const exclWriting =
    mode === 'general' ? MOCK_EXCLUSIVE_WRITING_GEN : MOCK_EXCLUSIVE_WRITING_AC;

  const shared: StarterMockBundle[] = Array.from({ length: 15 }, (_, i) => ({
    index: i,
    isExclusive: false,
    listening: STARTER_LISTENING_SETS[i],
    reading: readingSets[i],
    writing: writingSets[i],
    speaking: STARTER_SPEAKING_SETS[i],
  }));

  const exclusive: StarterMockBundle[] = Array.from({ length: 5 }, (_, i) => ({
    index: 15 + i,
    isExclusive: true,
    listening: MOCK_EXCLUSIVE_LISTENING[i],
    reading: exclReading[i],
    writing: exclWriting[i],
    speaking: MOCK_EXCLUSIVE_SPEAKING[i],
  }));

  return [...shared, ...exclusive];
}
