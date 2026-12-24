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
import { OFFICIAL_LISTENING_SETS, OFFICIAL_READING_SETS, OFFICIAL_SPEAKING_SETS, OFFICIAL_WRITING_SETS } from './packs/official';

export const STARTER_LISTENING: ListeningTest = STARTER_LISTENING_SETS[0];

/** Starter + official sample sets, shown together in the exercise lobby. */
export const ALL_LISTENING_SETS: ListeningTest[] = [
  ...STARTER_LISTENING_SETS,
  ...OFFICIAL_LISTENING_SETS,
];
export const ALL_SPEAKING_SETS: SpeakingTest[] = [
  ...STARTER_SPEAKING_SETS,
  ...OFFICIAL_SPEAKING_SETS,
];

export {
  STARTER_LISTENING_SETS,
  STARTER_SPEAKING,
  STARTER_SPEAKING_SETS,
};

export function getStarterReadingSets(mode: ExamMode): ReadingTest[] {
  const base = mode === 'general' ? GENERAL_READING_SETS : ACADEMIC_READING_SETS;
  return [...base, ...OFFICIAL_READING_SETS.filter((s) => s.mode === mode)];
}

export function getStarterReading(mode: ExamMode): ReadingTest {
  return getStarterReadingSets(mode)[0];
}

export function getStarterWritingSets(mode: ExamMode): WritingTest[] {
  const base = mode === 'general' ? GENERAL_WRITING_SETS : ACADEMIC_WRITING_SETS;
  return [...base, ...OFFICIAL_WRITING_SETS.filter((s) => s.mode === mode)];
}

export function getStarterWriting(mode: ExamMode): WritingTest {
  return getStarterWritingSets(mode)[0];
}

export interface StarterMockBundle {
  index: number;
  isExclusive: boolean;
  isOfficial?: boolean;
  listening: ListeningTest;
  reading: ReadingTest;
  writing: WritingTest;
  speaking: SpeakingTest;
}

/** Composite official listening: Cambridge recordings 1 (P1), 7 (P2) & 9 (P3). */
function buildOfficialListening(): ListeningTest {
  const byId = new Map(OFFICIAL_LISTENING_SETS.map((s) => [s.id, s]));
  const rec1 = byId.get('official_listening_1_form_completion');
  const rec7 = byId.get('official_listening_7_map_labelling');
  const rec9 = byId.get('official_listening_9_short_answer_3');
  if (!rec1 || !rec7 || !rec9) return STARTER_LISTENING_SETS[0];
  return {
    id: 'official_listening_mock',
    title: 'Official Mock · Listening (3 Official Recordings)',
    topic: 'Cambridge Sample Recordings 1, 7 & 9',
    isOfficialSample: true,
    parts: [rec1.parts[0], rec7.parts[0], rec9.parts[0]],
  };
}

/**
 * Builds 20 Full Mock Starter Bundles for a given ExamMode:
 * - #1–#15 reuse standalone starter sets 0..14
 * - #16–#20 are unseen exclusive bundles distinct from all standalone sets
 * - #21 is the Official Mock bundle built from Cambridge sample material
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

  const officialReading = OFFICIAL_READING_SETS.find((s) => s.mode === mode);
  const officialWriting = OFFICIAL_WRITING_SETS.find((s) => s.mode === mode);
  const official: StarterMockBundle[] =
    officialReading && officialWriting
      ? [
          {
            index: 20,
            isExclusive: false,
            isOfficial: true,
            listening: buildOfficialListening(),
            reading: officialReading,
            writing: officialWriting,
            speaking: OFFICIAL_SPEAKING_SETS[0],
          },
        ]
      : [];

  return [...shared, ...exclusive, ...official];
}
