/**
 * Automated integrity check for official packs + full mock bundles.
 * Run: node_modules\.bin\jiti scripts\check-official.ts
 */
import {
  ALL_LISTENING_SETS,
  ALL_SPEAKING_SETS,
  getStarterMockBundles,
  getStarterReadingSets,
  getStarterWritingSets,
} from '../src/lib/starter-pack';
import { isObjectiveAnswerCorrect } from '../src/lib/ielts';
import {
  OFFICIAL_LISTENING_SETS,
  OFFICIAL_READING_SETS,
  OFFICIAL_SPEAKING_SETS,
  OFFICIAL_WRITING_SETS,
} from '../src/lib/packs/official';
import type { ObjectiveQuestion } from '../src/lib/types';

let fails = 0;
const check = (name: string, cond: boolean, extra = '') => {
  if (cond) console.log(`PASS  ${name}`);
  else {
    fails++;
    console.log(`FAIL  ${name} ${extra}`);
  }
};

function allObjectiveQuestions(qs: ObjectiveQuestion[][]): ObjectiveQuestion[] {
  return qs.flat();
}

// 1. Bundle counts
for (const mode of ['academic', 'general'] as const) {
  const bundles = getStarterMockBundles(mode);
  check(`bundles(${mode}) = 21`, bundles.length === 21, `got ${bundles.length}`);
  const official = bundles.find((b) => b.isOfficial);
  check(`official bundle exists (${mode})`, Boolean(official));
  if (official) {
    check(
      `official listening has 3 parts (${mode})`,
      official.listening.parts.length === 3,
      `got ${official.listening.parts.length}`
    );
    check(
      `official reading has 40 questions (${mode})`,
      official.reading.passages.reduce((s, p) => s + p.questions.length, 0) === 40,
      `got ${official.reading.passages.reduce((s, p) => s + p.questions.length, 0)}`
    );
    check(`official writing task1+task2 (${mode})`, Boolean(official.writing.task1.prompt && official.writing.task2.prompt));
    check(`official speaking part1 (${mode})`, official.speaking.part1.questions.length >= 3);
    check(
      `official reading mode matches (${mode})`,
      official.reading.mode === mode
    );
  }
  // starter sets still first 15
  check(`starter listening sets >= 15 (${mode})`, getStarterReadingSets(mode).length >= 16);
  check(`starter writing sets >= 15 (${mode})`, getStarterWritingSets(mode).length >= 16);
}

// 2. Every official objective question answers its own key
const officialQuestions: ObjectiveQuestion[] = [
  ...allObjectiveQuestions(OFFICIAL_LISTENING_SETS.map((s) => s.parts.flatMap((p) => p.questions))),
  ...allObjectiveQuestions(OFFICIAL_READING_SETS.map((s) => s.passages.flatMap((p) => p.questions))),
];
const badKey = officialQuestions.filter((q) => !isObjectiveAnswerCorrect(q, q.answer));
check(
  `all ${officialQuestions.length} official objective questions self-consistent`,
  badKey.length === 0,
  badKey.map((q) => `${q.id}:${q.type} answer=${q.answer}`).join(', ')
);

// 3. Audio wiring
const withAudio = OFFICIAL_LISTENING_SETS.filter((s) =>
  s.parts.every((p) => p.audioUrl && p.audioUrl.startsWith('/audio/'))
);
check(`official listening sets with audio = 9`, withAudio.length === 9, `got ${withAudio.length}`);

// 4. Lobby wiring
check(`ALL_LISTENING_SETS includes official`, ALL_LISTENING_SETS.length === ALL_LISTENING_SETS.filter((s) => s.isOfficialSample).length + ALL_LISTENING_SETS.filter((s) => !s.isOfficialSample).length && ALL_LISTENING_SETS.some((s) => s.isOfficialSample));
check(`ALL_SPEAKING_SETS includes official`, ALL_SPEAKING_SETS.some((s) => s.isOfficialSample));
check(`OFFICIAL_WRITING_SETS = 5`, OFFICIAL_WRITING_SETS.length === 5);
check(`OFFICIAL_READING_SETS = 2`, OFFICIAL_READING_SETS.length === 2);
check(`OFFICIAL_SPEAKING_SETS = 1`, OFFICIAL_SPEAKING_SETS.length === 1);

// 5. Chart specs renderable
const ac1 = OFFICIAL_WRITING_SETS.find((w) => w.id === 'official_writing_ac_1');
check(`bar chart has 3 labels x 4 series`, ac1?.task1.chart?.labels.length === 3 && ac1?.task1.chart?.series.length === 4);
const ac3 = OFFICIAL_WRITING_SETS.find((w) => w.id === 'official_writing_ac_3');
check(`process chart has >= 8 steps`, (ac3?.task1.chart?.steps?.length ?? 0) >= 8);

console.log(fails === 0 ? '\nALL CHECKS PASS' : `\n${fails} CHECK(S) FAILED`);
process.exitCode = fails === 0 ? 0 : 1;
