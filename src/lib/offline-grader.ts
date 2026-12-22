import { averageIeltsBand, countWords, roundHalfBand } from './ielts';
import { SpeakingFeedback, SpeakingTurn } from './types';

const DISCOURSE_MARKERS = [
  'because',
  'although',
  'though',
  'however',
  'for example',
  'for instance',
  'such as',
  'moreover',
  'in addition',
  'on the other hand',
  'actually',
  'personally',
  'in my opinion',
  'therefore',
  'as a result',
  'especially',
  'compared to',
];

const COMPLEX_MARKERS = [
  'which',
  'that',
  'who',
  'where',
  'while',
  'even though',
  'unless',
  'despite',
  'would',
  'could',
  'might',
  'used to',
];

const STOPWORDS = new Set([
  'the', 'and', 'for', 'that', 'this', 'with', 'from', 'they', 'have', 'just',
  'about', 'when', 'what', 'which', 'there', 'their', 'would', 'could', 'some',
  'more', 'also', 'been', 'were', 'into', 'your', 'them', 'than', 'then', 'only',
  'because', 'really', 'very', 'much', 'many', 'most', 'will', 'can', 'are', 'was',
  'you', 'not', 'but', 'all', 'out', 'one', 'two', 'our', 'has', 'had', 'its',
]);

const UPGRADE_MAP: Record<string, { word: string; meaning: string; example: string }> = {
  good: {
    word: 'rewarding / beneficial',
    meaning: 'bermanfaat / memuaskan (pengganti "good")',
    example: 'Spending time in quiet cafés is genuinely rewarding for my focus.',
  },
  bad: {
    word: 'detrimental / challenging',
    meaning: 'merugikan / menantang (pengganti "bad")',
    example: 'Constant noise at home can be detrimental to deep concentration.',
  },
  very: {
    word: 'remarkably / particularly',
    meaning: 'sangat / secara khusus (pengganti "very")',
    example: 'The atmosphere in that library is particularly calming.',
  },
  important: {
    word: 'crucial / essential',
    meaning: 'sangat penting (pengganti "important")',
    example: 'Finding a quiet third place is essential for mental clarity.',
  },
  people: {
    word: 'individuals / residents',
    meaning: 'individu / warga (variasi kata "people")',
    example: 'Many urban residents prefer cafés over working alone at home.',
  },
  think: {
    word: 'consider / reckon',
    meaning: 'berpendapat / menilai (variasi kata "think")',
    example: 'Personally, I reckon a change of scenery boosts productivity.',
  },
  like: {
    word: 'appreciate / gravitate toward',
    meaning: 'menghargai / cenderung menyukai (variasi "like")',
    example: 'I tend to gravitate toward cozy spaces with natural light.',
  },
};

const GRAMMAR_TRAPS: {
  pattern: RegExp;
  correction: string;
  reason: string;
}[] = [
  {
    pattern: /\bi am agree\b/i,
    correction: 'I agree',
    reason: '"Agree" adalah verb, tidak memakai "am".',
  },
  {
    pattern: /\bpeople is\b/i,
    correction: 'people are',
    reason: '"People" selalu jamak (plural), gunakan "are".',
  },
  {
    pattern: /\bthere is many\b/i,
    correction: 'there are many',
    reason: 'Untuk benda jamak ("many ..."), gunakan "there are".',
  },
  {
    pattern: /\bmore better\b/i,
    correction: 'much better',
    reason: 'Hindari double comparative; gunakan "much better".',
  },
  {
    pattern: /\bdepend of\b/i,
    correction: 'depend on',
    reason: 'Preposisi yang tepat untuk "depend" adalah "on".',
  },
  {
    pattern: /\bdiscuss about\b/i,
    correction: 'discuss (tanpa about)',
    reason: '"Discuss" langsung diikuti objek tanpa "about".',
  },
  {
    pattern: /\bdifferent type of\b/i,
    correction: 'different types of',
    reason: 'Setelah "different", gunakan bentuk jamak "types".',
  },
  {
    pattern: /\bhelp they\b/i,
    correction: 'help them',
    reason: 'Setelah verb "help", gunakan object pronoun "them".',
  },
];

/**
 * Deterministic local Speaking evaluator used when AI is offline or times out.
 * Scores Fluency, Lexical, and Grammar from transcript metrics and ESL patterns.
 */
export function evaluateSpeakingOffline(turns: SpeakingTurn[]): SpeakingFeedback {
  const candidateTurns = turns.filter((t) => t.role === 'candidate' && t.text.trim());
  const fullText = candidateTurns.map((t) => t.text.trim()).join(' ');
  const lower = fullText.toLowerCase();
  const totalWords = countWords(fullText);
  const avgWords = candidateTurns.length > 0 ? totalWords / candidateTurns.length : 0;

  const part2Turns = candidateTurns.filter((t) => t.part === 2);
  const part3Turns = candidateTurns.filter((t) => t.part === 3);
  const partsCovered = new Set(candidateTurns.map((t) => t.part)).size;

  const markerHits = DISCOURSE_MARKERS.filter((m) => lower.includes(m));
  const complexHits = COMPLEX_MARKERS.filter((m) => lower.includes(m));

  const words = lower.match(/[a-z']+/g) || [];
  const uniqueWords = new Set(words);
  const ttr = words.length > 0 ? uniqueWords.size / words.length : 0;
  const longWords = words.filter((w) => w.length >= 7);
  const longRatio = words.length > 0 ? longWords.length / words.length : 0;

  // Detect overused words for actionable lexical advice
  const freq = new Map<string, number>();
  for (const w of words) {
    if (w.length < 4 || STOPWORDS.has(w)) continue;
    freq.set(w, (freq.get(w) || 0) + 1);
  }
  const repeated = Array.from(freq.entries())
    .filter(([, c]) => c >= 3)
    .sort((a, b) => b[1] - a[1]);

  // Detect common ESL mistakes
  const mistakes: SpeakingFeedback['mistakes'] = [];
  for (const rule of GRAMMAR_TRAPS) {
    const match = fullText.match(rule.pattern);
    if (match) {
      mistakes.push({
        original: match[0],
        correction: rule.correction,
        reason: rule.reason,
      });
    }
  }

  // Heuristic scoring calibrated to IELTS bands (low floor for very short/gibberish input)
  const validAlphaRatio = fullText.length > 0 ? words.join('').length / fullText.replace(/\s+/g, '').length : 0;
  const isVeryShort = totalWords < 15 || validAlphaRatio < 0.5;

  let fluencyRaw = 4.0;
  if (!isVeryShort) {
    fluencyRaw =
      4.5 +
      Math.min(1.5, avgWords / 28) +
      Math.min(1.0, markerHits.length * 0.25) +
      (partsCovered >= 3 ? 0.5 : 0);
  } else if (totalWords >= 5) {
    fluencyRaw = 3.0;
  } else {
    fluencyRaw = 2.0;
  }

  let lexicalRaw = 4.0;
  if (!isVeryShort) {
    lexicalRaw =
      4.5 +
      Math.min(1.3, ttr * 1.8) +
      Math.min(1.2, longRatio * 5) -
      Math.min(0.6, repeated.length * 0.2);
  } else {
    lexicalRaw = fluencyRaw;
  }

  let grammarRaw = 4.0;
  if (!isVeryShort) {
    grammarRaw =
      4.5 +
      Math.min(1.5, complexHits.length * 0.3) +
      (totalWords >= 80 ? 0.5 : 0) -
      Math.min(1.2, mistakes.length * 0.4);
  } else {
    grammarRaw = fluencyRaw;
  }

  const fluency = roundHalfBand(Math.min(8.0, Math.max(1.0, fluencyRaw)));
  const lexical = roundHalfBand(Math.min(8.0, Math.max(1.0, lexicalRaw)));
  const grammar = roundHalfBand(Math.min(8.0, Math.max(1.0, grammarRaw)));
  const overallBand = averageIeltsBand([fluency, lexical, grammar]);

  const strengths: string[] = [];
  if (avgWords >= 25) {
    strengths.push(
      `Rata-rata panjang jawaban cukup berkembang (${Math.round(avgWords)} kata per giliran, total ${totalWords} kata).`
    );
  }
  if (markerHits.length >= 2) {
    strengths.push(
      `Sudah memakai penghubung ide alami (${markerHits.slice(0, 4).join(', ')}).`
    );
  }
  if (complexHits.length >= 2) {
    strengths.push(
      `Sudah ada variasi klausa kompleks (${complexHits.slice(0, 4).join(', ')}).`
    );
  }
  if (strengths.length === 0) {
    strengths.push(
      `Berhasil menyelesaikan ${candidateTurns.length} giliran bicara (${totalWords} kata tercatat).`
    );
  }

  const improvements: string[] = [];
  if (avgWords < 22) {
    improvements.push(
      `Jawaban masih terlalu singkat (rata-rata ${Math.round(avgWords)} kata). Tambah alasan + 1 contoh nyata agar mendekati 25–45 kata di Part 1/3.`
    );
  }
  if (part2Turns.length > 0 && countWords(part2Turns[0].text) < 90) {
    improvements.push(
      `Part 2 baru ${countWords(part2Turns[0].text)} kata. Targetkan minimal 120–180 kata dengan alur cerita awal, detail, dan perasaan.`
    );
  }
  if (part3Turns.length > 0 && markerHits.length < 2) {
    improvements.push(
      `Di Part 3, tambahkan penanda diskusi seperti "For instance", "On the other hand", atau "As a result".`
    );
  }
  if (repeated.length > 0) {
    improvements.push(
      `Kurangi pengulangan kata "${repeated[0][0]}" (${repeated[0][1]}x). Variasikan dengan sinonim yang lebih spesifik.`
    );
  }
  if (mistakes.length > 0) {
    improvements.push(
      `Perbaiki pola tata bahasa yang terdeteksi (mis. "${mistakes[0].original}" → "${mistakes[0].correction}").`
    );
  }
  if (improvements.length === 0) {
    improvements.push(
      'Pertahankan kelancaran bicara dan tambah kosakata idiomatik atau contoh konkret di Part 3.'
    );
  }

  // Build vocabulary suggestions from words the learner actually used
  const vocabulary: SpeakingFeedback['vocabulary'] = [];
  for (const [base, info] of Object.entries(UPGRADE_MAP)) {
    if (uniqueWords.has(base) && vocabulary.length < 3) {
      vocabulary.push({ ...info, bandLevel: 'Band 7.5+' });
    }
  }
  if (vocabulary.length === 0) {
    vocabulary.push({
      word: 'a change of scenery',
      meaning: 'suasana baru untuk menyegarkan pikiran',
      example: 'Sometimes I study at a café simply for a change of scenery.',
      bandLevel: 'Band 7.5+',
    });
  }

  const longestTurn = [...candidateTurns].sort(
    (a, b) => countWords(b.text) - countWords(a.text)
  )[0];
  const sampleUpgrade = longestTurn
    ? `[Offline Estimate · Contoh pola pengembangan jawaban Part ${longestTurn.part}] "Personally, I tend to prefer ... because ... For instance, when ..., I find that it genuinely helps me ... On top of that, ..."`
    : 'Jawab minimal 2–4 kalimat dengan alasan dan contoh untuk melihat saran pengembangan.';

  return {
    overallBand,
    criteria: {
      fluency,
      lexical,
      grammar,
      pronunciationNote:
        'Mode Offline Heuristic: cek ulang Self-Playback audio untuk memastikan pelafalan akhiran -s/-ed, jeda kalimat, dan intonasi kata kunci terdengar jelas.',
    },
    strengths,
    improvements,
    sampleUpgrade,
    vocabulary,
    mistakes,
  };
}
