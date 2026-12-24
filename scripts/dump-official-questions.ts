/**
 * Dump ordered question keys for the Official Mock bundle (academic mode)
 * so the Playwright E2E can answer correctly and assert bands.
 * Run: node_modules\.bin\jiti scripts\dump-official-questions.ts
 */
import { writeFileSync } from 'node:fs';
import { getStarterMockBundles } from '../src/lib/starter-pack';

const bundle = getStarterMockBundles('academic').find((b) => b.isOfficial);
if (!bundle) throw new Error('official bundle not found');

const q = (question: { type: string; answer: string }) => ({
  type: question.type,
  answer: question.answer,
});

const out = {
  listening: bundle.listening.parts.map((p) => p.questions.map(q)),
  reading: bundle.reading.passages.map((p) => p.questions.map(q)),
  speaking: {
    part1: bundle.speaking.part1.questions.length,
    part2: 1,
    part3: bundle.speaking.part3.questions.length,
  },
};

writeFileSync('scripts/official-bundle.json', JSON.stringify(out, null, 2));
console.log(
  `dumped: listening parts=${out.listening.length} (${out.listening.map((p) => p.length).join(',')}), reading passages=${out.reading.length} (${out.reading.map((p) => p.length).join(',')}), speaking turns=${out.speaking.part1 + 1 + out.speaking.part3}`
);
