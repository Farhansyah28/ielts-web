'use client';

import { buildLearnerContext } from './storage';
import {
  AISettings,
  ChartSpec,
  ExamMode,
  ListeningTest,
  ObjectiveQuestion,
  ObjectiveReviewResult,
  QuestionType,
  ReadingTest,
  SpeakingFeedback,
  SpeakingTest,
  SpeakingTurn,
  WritingFeedback,
  WritingTest,
} from './types';

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

// Invariant system prompts placed first to maximize NusaGate prompt cache hits.
const JSON_HYGIENE = `Output strictly valid RFC-8259 JSON only (no markdown fences, no trailing commas). Inside text values, use single quotes (') instead of double quotes (").`;

const SYSTEM_LISTENING_GEN = `You are a Cambridge IELTS Listening test writer (modeled on ielts-writing.info/EXAM/). ${JSON_HYGIENE}
Rules: Include realistic spoken distractors & self-corrections. Sequential question numbers from 1. Types: "completion" (NO MORE THAN TWO WORDS AND/OR A NUMBER, use ____), "mcq" (options A/B/C), "short_answer".
Schema:{"title":"string","topic":"string","parts":[{"partNumber":1,"title":"string","context":"string","speakers":[{"name":"string","gender":"female|male","accent":"en-GB|en-AU|en-US"}],"script":[{"speaker":"string","text":"string"}],"questions":[{"id":"q1","number":1,"type":"completion|mcq|short_answer","prompt":"string","options":["A. ..."],"answer":"string","acceptedAnswers":["string"]}]}]}`;

const SYSTEM_READING_GEN = `You are a Cambridge IELTS Reading test writer (modeled on ielts-writing.info/EXAM/). ${JSON_HYGIENE}
Rules: Label paragraphs "A","B","C"... Craft real paraphrasing traps (not verbatim copy-paste). Mix "tfng","ynng","mcq","matching_headings","completion","short_answer". Sequential question numbers from 1.
Schema:{"title":"string","mode":"academic|general","passages":[{"passageNumber":1,"title":"string","subtitle":"string","paragraphs":[{"label":"A","text":"string"}],"questions":[{"id":"r1","number":1,"type":"tfng|ynng|mcq|matching_headings|completion|short_answer","prompt":"string","options":["optional"],"answer":"string","acceptedAnswers":["optional"]}]}]}`;

const SYSTEM_WRITING_GEN = `You are an IELTS Writing examiner (modeled on ielts-writing.info/EXAM/). ${JSON_HYGIENE}
Rules: Academic Task 1 requires "chart" (kind: "line"|"bar"|"pie"|"table"|"process"; if "process" fill "steps":[5-7 stages] and "series":[]). General Training Task 1 requires "letterTone" ("formal"|"semi-formal"|"informal") with 3 bullets and omit "chart". Task 2 rotates Opinion, Discussion, Advantages-Disadvantages, Problem-Solution, Two-Part.
Schema:{"title":"string","mode":"academic|general","task1":{"prompt":"string","minWords":150,"letterTone":"formal","chart":{"kind":"bar|line|pie|table|process","title":"string","unit":"string","xLabel":"string","yLabel":"string","labels":["..."],"series":[{"name":"string","values":[1,2]}],"steps":["optional"]}},"task2":{"prompt":"string","essayType":"string","minWords":250}}`;

const SYSTEM_SPEAKING_GEN = `You are an official IELTS Speaking examiner (modeled on ielts-writing.info/EXAM/). ${JSON_HYGIENE}
Schema:{"title":"string","part1":{"topic":"string","questions":["3-4 questions"]},"part2":{"topic":"Describe a ...","bullets":["You should say:","b1","b2","b3","and explain why ..."],"prepSeconds":60,"speakSeconds":120},"part3":{"theme":"string","questions":["3-4 abstract questions"]}}`;

const SYSTEM_OBJECTIVE_REVIEW = `You are an IELTS tutor explaining wrong/blank answers concisely in Indonesian + English terms. ${JSON_HYGIENE}
Schema:{"explanations":[{"questionNumber":1,"explanation":"string","evidenceQuote":"short quote"}],"vocabulary":[{"word":"string","meaning":"Indonesian meaning","example":"short sentence","bandLevel":"Band 7.5+"}],"mistakes":[{"original":"user error/trap","correction":"correct answer & rule","reason":"paraphrase/distractor reason"}]}`;

const SYSTEM_WRITING_GRADER = `You are a senior Cambridge IELTS Writing examiner. Grade strictly on official descriptors (0.5 steps, 0-9; Task 2 carries double weight). Give concise, honest feedback in Indonesian + English examples. ${JSON_HYGIENE}
Schema:{"task1Band":6.5,"task2Band":7.0,"overallBand":7.0,"criteria":{"taskResponse":6.5,"coherence":7.0,"lexical":6.5,"grammar":6.5},"strengths":["string"],"improvements":["string"],"task1Feedback":"string","task2Feedback":"string","band8Rewrite":"string","vocabulary":[{"word":"string","meaning":"string","example":"string","bandLevel":"Band 8.0"}],"mistakes":[{"original":"string","correction":"string","reason":"string"}]}`;

const SYSTEM_SPEAKING_EXAMINER = `You are a warm, realistic British IELTS Speaking Examiner in Edinburgh. Keep spoken turns concise (1-3 sentences), natural, polite, and NEVER grade or lecture during the live interview.`;

const SYSTEM_SPEAKING_GRADER = `You are an official IELTS Speaking examiner. Grade strictly on official criteria (0.5 steps). Note: grading uses speech-to-text transcript, so evaluate Fluency & Coherence, Lexical Resource, and Grammar rigorously, and give helpful stress/linking tips in "pronunciationNote" without inventing acoustic scores. Write concisely in Indonesian + English examples. ${JSON_HYGIENE}
Schema:{"overallBand":7.0,"criteria":{"fluency":7.0,"lexical":7.0,"grammar":6.5,"pronunciationNote":"string"},"strengths":["string"],"improvements":["string"],"sampleUpgrade":"string","vocabulary":[{"word":"string","meaning":"string","example":"string","bandLevel":"Band 8.0"}],"mistakes":[{"original":"string","correction":"string","reason":"string"}]}`;

export interface ServerAIStatus {
  serverKeyConfigured: boolean;
  unlocked: boolean;
  passcodeConfigured?: boolean;
  syncAuthorized?: boolean;
}

let serverUnlockedCache = false;

export function isAIReady(settings: AISettings): boolean {
  return Boolean(settings.apiKey.trim() || serverUnlockedCache);
}

export async function getServerAIStatus(): Promise<ServerAIStatus> {
  try {
    const res = await fetch('/api/auth', { cache: 'no-store' });
    if (!res.ok) return { serverKeyConfigured: false, unlocked: false };
    const data = (await res.json()) as ServerAIStatus;
    serverUnlockedCache = Boolean(data.unlocked);
    return data;
  } catch {
    return { serverKeyConfigured: false, unlocked: false };
  }
}

export async function unlockServerAI(passcode: string): Promise<boolean> {
  const res = await fetch('/api/auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ passcode }),
  });
  const data = (await res.json()) as { unlocked?: boolean; error?: string };
  if (!res.ok || !data.unlocked) {
    throw new Error(data.error || 'Passcode salah.');
  }
  await getServerAIStatus();
  return true;
}

export async function lockServerAI(): Promise<void> {
  await fetch('/api/auth', { method: 'DELETE' });
  serverUnlockedCache = false;
}

export async function callAI(
  settings: AISettings,
  messages: ChatMessage[],
  options?: {
    useGrader?: boolean;
    temperature?: number;
    maxTokens?: number;
    jsonMode?: boolean;
  }
): Promise<string> {
  if (!isAIReady(settings)) {
    await getServerAIStatus();
    if (!isAIReady(settings)) {
      throw new Error('AI belum aktif. Buka Settings untuk masukkan Passcode atau API Key.');
    }
  }
  const model = options?.useGrader
    ? settings.graderModel || settings.generatorModel
    : settings.generatorModel;

  const res = await fetch('/api/ai', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      baseUrl: settings.baseUrl,
      apiKey: settings.apiKey,
      model,
      messages,
      temperature: options?.temperature ?? 0.4,
      max_tokens: options?.maxTokens ?? 3500,
      jsonMode: options?.jsonMode ?? false,
    }),
  });

  const data = (await res.json()) as {
    error?: string;
    choices?: { message?: { content?: string } }[];
  };

  if (!res.ok || data.error) {
    throw new Error(data.error || `Request gagal (${res.status})`);
  }

  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error('Response AI kosong.');
  }
  return content;
}

function sanitizeJsonStrings(input: string): string {
  // Escape literal newlines/tabs and strip control chars only inside JSON string literals.
  let out = '';
  let inString = false;
  let escaped = false;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (escaped) {
      out += ch;
      escaped = false;
      continue;
    }
    if (inString && ch === '\\') {
      out += ch;
      escaped = true;
      continue;
    }
    if (ch === '"') {
      if (!inString) {
        inString = true;
        out += ch;
        continue;
      }
      // Look ahead past whitespace: a real closing quote is followed by ':', ',', '}', ']', or EOF.
      let j = i + 1;
      while (j < input.length && /\s/.test(input[j])) j++;
      const next = input[j];
      if (next === undefined || next === ':' || next === ',' || next === '}' || next === ']') {
        inString = false;
        out += ch;
      } else {
        out += '\\"';
      }
      continue;
    }
    if (inString) {
      if (ch === '\n') {
        out += '\\n';
        continue;
      }
      if (ch === '\r') {
        out += '\\r';
        continue;
      }
      if (ch === '\t') {
        out += '\\t';
        continue;
      }
      if (ch.charCodeAt(0) < 0x20) {
        out += ' ';
        continue;
      }
    }
    out += ch;
  }
  return out;
}

function repairJsonString(input: string): string {
  return sanitizeJsonStrings(input)
    .replace(/[“”]/g, "'")
    .replace(/[‘’]/g, "'")
    .replace(/,\s*([}\]])/g, '$1')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' ');
}

export function parseAIJson<T>(raw: string): T {
  const withoutThink = raw.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
  const fencedMatch = withoutThink.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const cleaned = (fencedMatch ? fencedMatch[1] : withoutThink)
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/```$/i, '')
    .trim();

  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  const slice =
    firstBrace !== -1 && lastBrace > firstBrace
      ? cleaned.slice(firstBrace, lastBrace + 1)
      : cleaned;

  const candidates = [cleaned, slice, repairJsonString(slice)];
  let lastError: unknown;
  for (const candidate of candidates) {
    try {
      return JSON.parse(candidate) as T;
    } catch (err) {
      lastError = err;
    }
  }

  console.error('[parseAIJson] Failed to parse AI output:', lastError, raw.slice(0, 500));
  const detail = lastError instanceof Error ? lastError.message : 'invalid syntax';
  throw new Error(`Format JSON dari AI tidak valid (${detail}). Coba ulangi atau ganti model di Settings.`);
}

// --- Runtime guards for AI-generated tests (prompt says schema, code enforces it) ---
const QUESTION_TYPES: QuestionType[] = [
  'tfng',
  'ynng',
  'mcq',
  'matching_headings',
  'completion',
  'short_answer',
];
const ACCENTS = ['en-GB', 'en-AU', 'en-US'];
const CHART_KINDS = ['line', 'bar', 'pie', 'table', 'process'];
const LETTER_TONES = ['formal', 'semi-formal', 'informal'];

type Rec = Record<string, unknown>;
const asRec = (v: unknown): Rec => (v && typeof v === 'object' ? (v as Rec) : {});
const asArr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const asStr = (v: unknown, fallback = ''): string =>
  typeof v === 'string' && v.trim() ? v.trim() : fallback;
const asNum = (v: unknown, fallback: number): number =>
  typeof v === 'number' && Number.isFinite(v) ? v : fallback;

function uniqueIds(list: { id: string }[], prefix: string) {
  const seen = new Set<string>();
  list.forEach((item, i) => {
    if (!item.id || seen.has(item.id)) item.id = `${prefix}_${i + 1}`;
    seen.add(item.id);
  });
}

function normalizeObjectiveQuestions(raw: unknown[], prefix: string, seq: { n: number }): ObjectiveQuestion[] {
  return raw.map((item) => {
    const r = asRec(item);
    seq.n += 1;
    const type = QUESTION_TYPES.includes(r.type as QuestionType)
      ? (r.type as QuestionType)
      : 'completion';
    const q: ObjectiveQuestion = {
      id: asStr(r.id, `${prefix}_${seq.n}`),
      number: seq.n,
      type,
      prompt: asStr(r.prompt, `Question ${seq.n}`),
      answer: asStr(r.answer),
    };
    const options = asArr(r.options).map((o) => asStr(o)).filter(Boolean);
    if (options.length) q.options = options;
    const accepted = asArr(r.acceptedAnswers).map((o) => asStr(o)).filter(Boolean);
    if (accepted.length) q.acceptedAnswers = accepted;
    const explanation = asStr(r.explanation);
    if (explanation) q.explanation = explanation;
    const evidenceRef = asStr(r.evidenceRef);
    if (evidenceRef) q.evidenceRef = evidenceRef;
    return q;
  });
}

function normalizeListening(parsed: Rec): Omit<ListeningTest, 'id' | 'isAiGenerated'> {
  const seq = { n: 0 };
  const parts = asArr(parsed.parts).slice(0, 4).map((part, pi) => {
    const pr = asRec(part);
    const speakers = asArr(pr.speakers)
      .map((s, si) => {
        const sr = asRec(s);
        return {
          name: asStr(sr.name, `Speaker ${si + 1}`),
          gender: sr.gender === 'male' ? ('male' as const) : ('female' as const),
          accent: (ACCENTS.includes(asStr(sr.accent)) ? asStr(sr.accent) : 'en-GB') as 'en-GB' | 'en-AU' | 'en-US',
        };
      })
      .filter((s) => s.name);
    if (!speakers.length) {
      speakers.push({ name: 'Speaker', gender: 'female', accent: 'en-GB' });
    }
    const script = asArr(pr.script)
      .map((l) => {
        const lr = asRec(l);
        return { speaker: asStr(lr.speaker, speakers[0].name), text: asStr(lr.text) };
      })
      .filter((l) => l.text);
    return {
      partNumber: (pi + 1) as 1 | 2 | 3 | 4,
      title: asStr(pr.title, `Part ${pi + 1}`),
      context: asStr(pr.context),
      speakers,
      script,
      questions: normalizeObjectiveQuestions(asArr(pr.questions), `q${pi + 1}`, seq),
    };
  });
  uniqueIds(parts.flatMap((p) => p.questions), 'q');
  if (!parts.length || parts.every((p) => !p.questions.length)) {
    throw new Error('AI belum mengembalikanListening test yang lengkap (parts/questions kosong). Coba ulangi.');
  }
  return {
    title: asStr(parsed.title, 'AI Listening Test'),
    topic: asStr(parsed.topic, 'AI generated'),
    parts,
  };
}

function normalizeReading(parsed: Rec): Omit<ReadingTest, 'id' | 'isAiGenerated' | 'mode'> {
  const seq = { n: 0 };
  const passages = asArr(parsed.passages).slice(0, 3).map((passage, pi) => {
    const pr = asRec(passage);
    const paragraphs = asArr(pr.paragraphs).map((para, gi) => {
      const gr = asRec(para);
      return {
        label: asStr(gr.label, String.fromCharCode(65 + gi)),
        text: asStr(gr.text),
      };
    }).filter((p) => p.text);
    return {
      passageNumber: (pi + 1) as 1 | 2 | 3,
      title: asStr(pr.title, `Passage ${pi + 1}`),
      subtitle: asStr(pr.subtitle),
      paragraphs,
      questions: normalizeObjectiveQuestions(asArr(pr.questions), `r${pi + 1}`, seq),
    };
  });
  uniqueIds(passages.flatMap((p) => p.questions), 'r');
  if (!passages.length || passages.every((p) => !p.questions.length)) {
    throw new Error('AI belum mengembalikan Reading test yang lengkap (passages/questions kosong). Coba ulangi.');
  }
  return {
    title: asStr(parsed.title, 'AI Reading Test'),
    passages,
  };
}

function normalizeChart(raw: unknown): ChartSpec | undefined {
  const r = asRec(raw);
  if (!CHART_KINDS.includes(asStr(r.kind))) return undefined;
  const kind = asStr(r.kind) as ChartSpec['kind'];
  const labels = asArr(r.labels).map((l) => asStr(l)).filter(Boolean);
  const series = asArr(r.series)
    .map((s) => {
      const sr = asRec(s);
      return {
        name: asStr(sr.name, 'Series'),
        color: asStr(sr.color) || undefined,
        values: asArr(sr.values).map((v) => asNum(v, 0)),
      };
    })
    .filter((s) => s.values.length);
  const steps = asArr(r.steps).map((s) => asStr(s)).filter(Boolean);
  if (kind === 'process' && !steps.length && labels.length) {
    return { kind, title: asStr(r.title, 'Process'), steps: labels, series: [], labels: [] };
  }
  if (!labels.length || !series.length) return undefined;
  return {
    kind,
    title: asStr(r.title, 'Chart'),
    unit: asStr(r.unit) || undefined,
    xLabel: asStr(r.xLabel) || undefined,
    yLabel: asStr(r.yLabel) || undefined,
    labels,
    series,
    steps: steps.length ? steps : undefined,
  };
}

function normalizeWriting(parsed: Rec, mode: ExamMode): Omit<WritingTest, 'id' | 'isAiGenerated' | 'mode'> {
  const t1 = asRec(parsed.task1);
  const t2 = asRec(parsed.task2);
  const letterTone = asStr(t1.letterTone);
  return {
    title: asStr(parsed.title, 'AI Writing Test'),
    task1: {
      prompt: asStr(t1.prompt, 'Describe the visual information below.'),
      minWords: asNum(t1.minWords, 150),
      letterTone: mode === 'general' && LETTER_TONES.includes(letterTone)
        ? (letterTone as 'formal' | 'semi-formal' | 'informal')
        : undefined,
      chart: mode === 'academic' ? normalizeChart(t1.chart) : undefined,
    },
    task2: {
      prompt: asStr(t2.prompt, 'Write an essay in response to the topic.'),
      essayType: asStr(t2.essayType, 'opinion'),
      minWords: asNum(t2.minWords, 250),
    },
  };
}

function normalizeSpeaking(parsed: Rec): Omit<SpeakingTest, 'id' | 'isAiGenerated'> {
  const p1 = asRec(parsed.part1);
  const p2 = asRec(parsed.part2);
  const p3 = asRec(parsed.part3);
  const part1Questions = asArr(p1.questions).map((q) => asStr(q)).filter(Boolean);
  if (!part1Questions.length) {
    throw new Error('AI belum mengembalikan Speaking test yang lengkap (part1 kosong). Coba ulangi.');
  }
  const part3Questions = asArr(p3.questions).map((q) => asStr(q)).filter(Boolean);
  return {
    title: asStr(parsed.title, 'AI Speaking Test'),
    part1: { topic: asStr(p1.topic, 'Introduction'), questions: part1Questions },
    part2: {
      topic: asStr(p2.topic, 'Describe a topic of your choice.'),
      bullets: asArr(p2.bullets).map((b) => asStr(b)).filter(Boolean),
      prepSeconds: asNum(p2.prepSeconds, 60),
      speakSeconds: asNum(p2.speakSeconds, 120),
    },
    part3: { theme: asStr(p3.theme, 'Discussion'), questions: part3Questions },
  };
}

async function callJsonAI<T>(
  settings: AISettings,
  messages: ChatMessage[],
  options?: {
    useGrader?: boolean;
    temperature?: number;
    maxTokens?: number;
  }
): Promise<T> {
  const raw = await callAI(settings, messages, { ...options, jsonMode: true });
  try {
    return parseAIJson<T>(raw);
  } catch {
    // One low-temperature retry when a fast model emits malformed JSON syntax.
    const retryRaw = await callAI(
      settings,
      [
        ...messages,
        { role: 'assistant', content: raw },
        {
          role: 'user',
          content:
            'Your previous output had invalid JSON syntax. Output ONLY valid RFC-8259 JSON matching the schema, escaping any inner quotes and newlines properly with no trailing commas or markdown.',
        },
      ],
      {
        ...options,
        temperature: 0.15,
        jsonMode: true,
      }
    );
    return parseAIJson<T>(retryRaw);
  }
}

export async function fetchAvailableModels(settings: AISettings): Promise<string[]> {
  if (!isAIReady(settings)) {
    await getServerAIStatus();
    if (!isAIReady(settings)) {
      throw new Error('AI belum aktif. Isi Base URL & API Key atau unlock Passcode.');
    }
  }
  const res = await fetch('/api/ai', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'models',
      baseUrl: settings.baseUrl,
      apiKey: settings.apiKey,
    }),
  });
  const data = (await res.json()) as { models?: string[]; error?: string };
  if (!res.ok || data.error) {
    throw new Error(data.error || `Gagal mengambil daftar model (${res.status})`);
  }
  return Array.isArray(data.models) ? data.models : [];
}

export async function testAIConnection(settings: AISettings): Promise<string> {
  const reply = await callAI(
    settings,
    [
      { role: 'system', content: 'Reply with a short 5-word confirmation only.' },
      { role: 'user', content: 'Say Edinburgh IELTS ready.' },
    ],
    { temperature: 0.1, maxTokens: 40 }
  );
  return reply.trim();
}

export async function testAndFetchModels(settings: AISettings): Promise<{
  reply: string;
  models: string[];
  suggestedGenerator: string;
  suggestedGrader: string;
}> {
  let models: string[] = [];
  let modelFetchErr: Error | null = null;
  try {
    models = await fetchAvailableModels(settings);
  } catch (err) {
    modelFetchErr = err instanceof Error ? err : null;
  }

  const chatModels = models.filter(
    (id) => !/embed|whisper|tts|dall-e|moderation|rerank|realtime|audio/i.test(id)
  );
  const pool = chatModels.length > 0 ? chatModels : models;

  const suggestedGenerator =
    pool.length > 0 && !pool.includes(settings.generatorModel)
      ? pool[0]
      : settings.generatorModel;
  const suggestedGrader =
    pool.length > 0 && !pool.includes(settings.graderModel)
      ? pool[0]
      : settings.graderModel;

  try {
    const reply = await testAIConnection({
      ...settings,
      generatorModel: suggestedGenerator,
    });
    return { reply, models, suggestedGenerator, suggestedGrader };
  } catch (err) {
    if (models.length > 0) {
      throw new Error(
        `${models.length} model ditemukan, tapi tes chat gagal: ${err instanceof Error ? err.message : 'Error'}`
      );
    }
    throw modelFetchErr ?? err;
  }
}

export async function generateListeningTest(
  settings: AISettings,
  options?: { fullMock?: boolean; topicHint?: string }
): Promise<ListeningTest> {
  const partCount = options?.fullMock ? 4 : 2;
  const learnerCtx = buildLearnerContext('listening');
  const prompt = `Parts:${partCount} (${partCount === 4 ? 'P1 social dialogue, P2 social monologue, P3 academic discussion, P4 academic lecture' : 'P1 social dialogue, P4 academic lecture'}). Qs/part:5.
Topic:${options?.topicHint || 'UK/Scottish/academic contexts'}.
Profile:${learnerCtx}`;

  const parsed = normalizeListening(
    await callJsonAI<Rec>(
      settings,
      [
        { role: 'system', content: SYSTEM_LISTENING_GEN },
        { role: 'user', content: prompt },
      ],
      { temperature: 0.65, maxTokens: options?.fullMock ? 4500 : 4200 }
    )
  );

  return {
    ...parsed,
    id: `lst_${Date.now()}`,
    isAiGenerated: true,
  };
}

export async function generateReadingTest(
  settings: AISettings,
  mode: ExamMode,
  options?: { fullMock?: boolean; topicHint?: string }
): Promise<ReadingTest> {
  const passageCount = options?.fullMock ? 3 : 1;
  const qPerPassage = options?.fullMock ? 10 : 8;
  const learnerCtx = buildLearnerContext('reading');
  const styleDesc =
    mode === 'academic'
      ? 'Academic passages (380-500 words each)'
      : 'General Training workplace/public notice/lifestyle extracts (320-450 words each)';

  const prompt = `Mode:${mode.toUpperCase()}. Passages:${passageCount} (${styleDesc}). Qs/passage:${qPerPassage}.
Topic:${options?.topicHint || 'Varied authentic IELTS topic'}.
Profile:${learnerCtx}
Prioritize learner weakest question types if listed.`;

  const parsed = normalizeReading(
    await callJsonAI<Rec>(
      settings,
      [
        { role: 'system', content: SYSTEM_READING_GEN },
        { role: 'user', content: prompt },
      ],
      { temperature: 0.65, maxTokens: 4200 }
    )
  );

  return {
    ...parsed,
    id: `rdg_${Date.now()}`,
    mode,
    isAiGenerated: true,
  };
}

export async function generateWritingTest(
  settings: AISettings,
  mode: ExamMode,
  topicHint?: string
): Promise<WritingTest> {
  const learnerCtx = buildLearnerContext('writing');
  const prompt = `Mode:${mode.toUpperCase()}. Topic:${topicHint || 'Varied authentic IELTS topic'}.
Profile:${learnerCtx}`;

  const parsed = normalizeWriting(
    await callJsonAI<Rec>(
      settings,
      [
        { role: 'system', content: SYSTEM_WRITING_GEN },
        { role: 'user', content: prompt },
      ],
      { temperature: 0.7, maxTokens: 2000 }
    ),
    mode
  );

  return {
    ...parsed,
    id: `wrt_${Date.now()}`,
    mode,
    isAiGenerated: true,
  };
}

export async function generateSpeakingTest(
  settings: AISettings,
  topicHint?: string
): Promise<SpeakingTest> {
  const learnerCtx = buildLearnerContext('speaking');
  const prompt = `Theme:${topicHint || 'Engaging real-world topics'}.
Profile:${learnerCtx}
Push for natural Band 7.5+ tense shifts and comparisons.`;

  const parsed = normalizeSpeaking(
    await callJsonAI<Rec>(
      settings,
      [
        { role: 'system', content: SYSTEM_SPEAKING_GEN },
        { role: 'user', content: prompt },
      ],
      { temperature: 0.7, maxTokens: 1400 }
    )
  );

  return {
    ...parsed,
    id: `spk_${Date.now()}`,
    isAiGenerated: true,
  };
}

export async function reviewObjectiveMistakes(
  settings: AISettings,
  module: 'listening' | 'reading',
  sourceText: string,
  items: { question: ObjectiveQuestion; userAnswer: string; isCorrect: boolean }[]
): Promise<ObjectiveReviewResult> {
  const wrongItems = items.filter((item) => !item.isCorrect);
  // Zero-token shortcut: skip AI call when candidate answered every question correctly.
  if (wrongItems.length === 0) {
    return { explanations: [], vocabulary: [], mistakes: [] };
  }

  const compactWrong = wrongItems.map((item) => ({
    n: item.question.number,
    q: item.question.prompt,
    ans: item.question.answer,
    user: item.userAnswer || '(blank)',
  }));

  const prompt = `Module:${module.toUpperCase()}
SOURCE:${sourceText.slice(0, 8500)}
WRONG_ITEMS:${JSON.stringify(compactWrong)}
Explain each wrong item and extract 3 useful Band 7.5+ vocab items + mistake patterns.`;

  return callJsonAI<ObjectiveReviewResult>(
    settings,
    [
      { role: 'system', content: SYSTEM_OBJECTIVE_REVIEW },
      { role: 'user', content: prompt },
    ],
    { useGrader: true, temperature: 0.25, maxTokens: 2000 }
  );
}

export async function gradeWritingSubmission(
  settings: AISettings,
  test: WritingTest,
  task1Text: string,
  task2Text: string
): Promise<WritingFeedback> {
  const learnerCtx = buildLearnerContext('writing');
  const prompt = `Mode:${test.mode.toUpperCase()}
Profile:${learnerCtx}
T1_PROMPT:${test.task1.prompt}${test.task1.chart ? `\nT1_DATA:${JSON.stringify(test.task1.chart)}` : ''}
T1_RESPONSE:${task1Text || '(Empty)'}
T2_PROMPT:${test.task2.prompt}
T2_RESPONSE:${task2Text || '(Empty)'}`;

  return callJsonAI<WritingFeedback>(
    settings,
    [
      { role: 'system', content: SYSTEM_WRITING_GRADER },
      { role: 'user', content: prompt },
    ],
    { useGrader: true, temperature: 0.25, maxTokens: 3000 }
  );
}

export async function generateExaminerReply(
  settings: AISettings,
  test: SpeakingTest,
  turns: SpeakingTurn[],
  instruction: string
): Promise<string> {
  // Sliding window: send only the last 4 turns to cut input tokens during live chat.
  const recentText = turns
    .slice(-4)
    .map((t) => `[P${t.part}] ${t.role === 'examiner' ? 'E' : 'C'}: ${t.text}`)
    .join('\n');

  const reply = await callAI(
    settings,
    [
      { role: 'system', content: SYSTEM_SPEAKING_EXAMINER },
      {
        role: 'user',
        content: `Test:${test.title}\nRecent:\n${recentText}\nNext:${instruction}`,
      },
    ],
    { temperature: 0.5, maxTokens: 150 }
  );

  return reply.trim();
}

export async function gradeSpeakingSession(
  settings: AISettings,
  test: SpeakingTest,
  turns: SpeakingTurn[]
): Promise<SpeakingFeedback> {
  const learnerCtx = buildLearnerContext('speaking');
  // Cap transcript: last 20 turns + ~6k chars so long interviews stay in token budget.
  const transcript = turns
    .slice(-20)
    .map((t) => `[P${t.part}] ${t.role === 'examiner' ? 'E' : 'C'}: ${t.text}`)
    .join('\n');
  const cappedTranscript =
    transcript.length > 6000 ? transcript.slice(-6000) : transcript;

  const prompt = `Test:${test.title}
Profile:${learnerCtx}
Transcript:\n${cappedTranscript}`;

  return callJsonAI<SpeakingFeedback>(
    settings,
    [
      { role: 'system', content: SYSTEM_SPEAKING_GRADER },
      { role: 'user', content: prompt },
    ],
    { useGrader: true, temperature: 0.25, maxTokens: 3200 }
  );
}

export interface CoachAdvice {
  focusModule: 'listening' | 'reading' | 'writing' | 'speaking';
  headline: string;
  steps: string[];
}

const SYSTEM_STUDY_COACH = `You are a concise IELTS study coach. Based on recent bands, target band, weak question types, and latest mistakes, recommend the highest-impact next step in Indonesian + English IELTS terms. ${JSON_HYGIENE}
Schema:{"focusModule":"listening|reading|writing|speaking","headline":"short 1-sentence diagnosis","steps":["2-3 concrete actionable steps"]}`;

export async function generateStudyCoachAdvice(
  settings: AISettings,
  summary: {
    targetBand: number;
    latestBands: Record<string, number | undefined>;
    weakTypes: { type: string; accuracy: number; total: number }[];
    recentMistakes: { original: string; correction: string }[];
  }
): Promise<CoachAdvice> {
  return callJsonAI<CoachAdvice>(
    settings,
    [
      { role: 'system', content: SYSTEM_STUDY_COACH },
      { role: 'user', content: JSON.stringify(summary) },
    ],
    { temperature: 0.3, maxTokens: 600 }
  );
}
