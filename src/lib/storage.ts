import {
  AISettings,
  AttemptRecord,
  ExamMode,
  MistakeEntry,
  ModuleType,
  QuestionType,
  QuestionTypeStat,
  VocabEntry,
} from './types';

const KEYS = {
  settings: 'edinburgh_ielts_settings_v1',
  mode: 'edinburgh_ielts_mode_v1',
  history: 'edinburgh_ielts_history_v1',
  vocab: 'edinburgh_ielts_vocab_v1',
  mistakes: 'edinburgh_ielts_mistakes_v1',
  qstats: 'edinburgh_ielts_qstats_v1',
  savedTests: 'edinburgh_ielts_saved_tests_v1',
  onboarded: 'edinburgh_ielts_onboarded_v1',
  theme: 'edinburgh_ielts_theme_v1',
} as const;

type SyncKey = keyof typeof KEYS;

const STORAGE_TO_SYNC_KEY: Record<string, SyncKey> = Object.fromEntries(
  (Object.entries(KEYS) as [SyncKey, string][]).map(([syncKey, lsKey]) => [
    lsKey,
    syncKey,
  ])
);

let pendingSyncEntries: Record<string, unknown> = {};
let pushTimer: number | null = null;
let suppressPush = false;

function sanitizeForServer(syncKey: SyncKey, value: unknown): unknown {
  if (syncKey === 'settings' && value && typeof value === 'object') {
    return { ...(value as AISettings), apiKey: '' };
  }
  return value;
}

async function flushServerPush(): Promise<void> {
  if (typeof window === 'undefined') return;
  const entries = pendingSyncEntries;
  pendingSyncEntries = {};
  if (Object.keys(entries).length === 0) return;
  try {
    await fetch('/api/storage', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile: 'default', entries }),
    });
  } catch {
    // Offline or locked: keep localStorage data safely intact
  }
}

function scheduleServerPush(syncKey: SyncKey, value: unknown): void {
  if (typeof window === 'undefined' || suppressPush) return;
  pendingSyncEntries[syncKey] = sanitizeForServer(syncKey, value);
  if (pushTimer !== null) {
    window.clearTimeout(pushTimer);
  }
  pushTimer = window.setTimeout(() => {
    pushTimer = null;
    void flushServerPush();
  }, 300);
}

export type ThemeMode = 'dark' | 'light';

export const DEFAULT_SETTINGS: AISettings = {
  baseUrl: 'https://api.nusagate.com/v1',
  apiKey: '',
  generatorModel: 'gpt-6-luna',
  graderModel: 'deepseek-v4.1-flash',
  speakingSpeed: 0.96,
  preferredAccent: 'en-GB',
  learnerName: 'Love',
  targetBand: 7.5,
};

export const NUSAGATE_MODELS = [
  {
    id: 'gpt-6-luna',
    label: 'GPT 6 Luna',
    hint: 'Termurah input (Rp 850/1M) · Cepat buat Speaking & Listening',
  },
  {
    id: 'glm-5.3-flash',
    label: 'GLM 5.3 Flash',
    hint: 'Termurah output (Rp 3.000/1M) · Cocok buat generate soal & feedback panjang',
  },
  {
    id: 'deepseek-v4.1-flash',
    label: 'DeepSeek V4.1 Flash',
    hint: 'Reasoning kuat (Rp 1.200/1M) · Ketat buat grading Writing rubric',
  },
  {
    id: 'deepseek-v4-pro',
    label: 'DeepSeek V4 Pro',
    hint: 'Analisis mendalam untuk koreksi detail Band 8+',
  },
  {
    id: 'glm-5.3',
    label: 'GLM 5.3',
    hint: 'Generalist high-capacity model',
  },
] as const;

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors gracefully
  }
  const syncKey = STORAGE_TO_SYNC_KEY[key];
  if (syncKey) {
    scheduleServerPush(syncKey, value);
  }
}

export function loadSettings(): AISettings {
  return { ...DEFAULT_SETTINGS, ...readJson<Partial<AISettings>>(KEYS.settings, {}) };
}

export function saveSettings(settings: AISettings): void {
  writeJson(KEYS.settings, settings);
}

export function loadExamMode(): ExamMode {
  const mode = readJson<string>(KEYS.mode, 'academic');
  return mode === 'general' ? 'general' : 'academic';
}

export function saveExamMode(mode: ExamMode): void {
  writeJson(KEYS.mode, mode);
}

export function loadOnboarded(): boolean {
  return readJson<boolean>(KEYS.onboarded, false);
}

export function saveOnboarded(done: boolean): void {
  writeJson(KEYS.onboarded, done);
}

export function loadTheme(): ThemeMode {
  const saved = readJson<string>(KEYS.theme, 'light');
  return saved === 'dark' ? 'dark' : 'light';
}

export function saveTheme(theme: ThemeMode): void {
  writeJson(KEYS.theme, theme);
}

export function loadHistory(): AttemptRecord[] {
  return readJson<AttemptRecord[]>(KEYS.history, []);
}

export function addAttemptRecord(record: Omit<AttemptRecord, 'id' | 'createdAt'>): AttemptRecord {
  const next: AttemptRecord = {
    ...record,
    id: `att_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  };
  const current = loadHistory();
  writeJson(KEYS.history, [next, ...current].slice(0, 100));
  return next;
}

export function loadVocab(): VocabEntry[] {
  return readJson<VocabEntry[]>(KEYS.vocab, []);
}

export function addVocabEntries(
  entries: Omit<VocabEntry, 'id' | 'createdAt'>[]
): VocabEntry[] {
  if (entries.length === 0) return loadVocab();
  const existing = loadVocab();
  const seen = new Set(existing.map((e) => e.word.toLowerCase()));
  const created: VocabEntry[] = [];
  for (const item of entries) {
    const clean = item.word.trim();
    if (!clean || seen.has(clean.toLowerCase())) continue;
    seen.add(clean.toLowerCase());
    created.push({
      ...item,
      id: `voc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    });
  }
  const merged = [...created, ...existing].slice(0, 300);
  writeJson(KEYS.vocab, merged);
  return merged;
}

export function removeVocabEntry(id: string): VocabEntry[] {
  const next = loadVocab().filter((item) => item.id !== id);
  writeJson(KEYS.vocab, next);
  return next;
}

export function loadMistakes(): MistakeEntry[] {
  return readJson<MistakeEntry[]>(KEYS.mistakes, []);
}

export function addMistakeEntries(
  entries: Omit<MistakeEntry, 'id' | 'createdAt'>[]
): MistakeEntry[] {
  if (entries.length === 0) return loadMistakes();
  const existing = loadMistakes();
  const created: MistakeEntry[] = entries
    .filter((item) => item.original.trim() && item.correction.trim())
    .map((item) => ({
      ...item,
      id: `mis_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    }));
  const merged = [...created, ...existing].slice(0, 300);
  writeJson(KEYS.mistakes, merged);
  return merged;
}

export function removeMistakeEntry(id: string): MistakeEntry[] {
  const next = loadMistakes().filter((item) => item.id !== id);
  writeJson(KEYS.mistakes, next);
  return next;
}

export function loadQuestionStats(): Partial<Record<QuestionType, QuestionTypeStat>> {
  return readJson<Partial<Record<QuestionType, QuestionTypeStat>>>(KEYS.qstats, {});
}

export function recordQuestionStats(
  items: { type: QuestionType; isCorrect: boolean }[]
): void {
  const current = loadQuestionStats();
  for (const item of items) {
    const prev = current[item.type] ?? { correct: 0, total: 0 };
    current[item.type] = {
      correct: prev.correct + (item.isCorrect ? 1 : 0),
      total: prev.total + 1,
    };
  }
  writeJson(KEYS.qstats, current);
}

export function getWeakestQuestionTypes(): {
  type: QuestionType;
  accuracy: number;
  total: number;
}[] {
  const stats = loadQuestionStats();
  return (Object.entries(stats) as [QuestionType, QuestionTypeStat][])
    .filter(([, s]) => s && s.total > 0)
    .map(([type, s]) => ({
      type,
      accuracy: Math.round((s.correct / s.total) * 100),
      total: s.total,
    }))
    .sort((a, b) => a.accuracy - b.accuracy);
}

export function buildLearnerContext(focusModule?: ModuleType): string {
  const settings = loadSettings();
  const history = loadHistory();
  const mistakes = loadMistakes();
  const weakTypes = getWeakestQuestionTypes().filter((w) => w.accuracy < 80).slice(0, 3);

  const recentScores = (['listening', 'reading', 'writing', 'speaking'] as const)
    .map((mod) => {
      const hit = history.find((h) => h.module === mod);
      return hit ? `${mod}=${hit.band.toFixed(1)}` : null;
    })
    .filter(Boolean);

  const relevantMistakes = (focusModule
    ? [
        ...mistakes.filter((m) => m.sourceModule === focusModule),
        ...mistakes.filter((m) => m.sourceModule !== focusModule),
      ]
    : mistakes
  ).slice(0, 5);

  const parts: string[] = [
    `Learner target: Band ${settings.targetBand.toFixed(1)}.`,
  ];
  if (recentScores.length > 0) {
    parts.push(`Recent bands: ${recentScores.join(', ')}.`);
  }
  if (weakTypes.length > 0) {
    parts.push(
      `Weakest question types: ${weakTypes
        .map((w) => `${w.type} (${w.accuracy}% on ${w.total} Qs)`)
        .join('; ')}.`
    );
  }
  if (relevantMistakes.length > 0) {
    parts.push(
      `Recurring mistakes: ${relevantMistakes
        .map((m) => `"${m.original}" -> "${m.correction}" (${m.reason})`)
        .join(' | ')}.`
    );
  }
  return parts.join('\n');
}

export function loadSavedTests<T extends { id: string; title: string }>(
  module: ModuleType
): T[] {
  const bank = readJson<Partial<Record<ModuleType, T[]>>>(KEYS.savedTests, {});
  return bank[module] ?? [];
}

export function saveGeneratedTest<T extends { id: string; title: string }>(
  module: ModuleType,
  test: T
): T[] {
  const bank = readJson<Partial<Record<ModuleType, T[]>>>(KEYS.savedTests, {});
  const prev = bank[module] ?? [];
  const next = [test, ...prev.filter((t) => t.id !== test.id)].slice(0, 6);
  bank[module] = next;
  writeJson(KEYS.savedTests, bank);
  return next;
}

export function getCompletedTestMap(): Record<
  string,
  { attempts: number; bestBand: number }
> {
  const map: Record<string, { attempts: number; bestBand: number }> = {};
  for (const item of loadHistory()) {
    if (!item.testId) continue;
    const prev = map[item.testId];
    if (!prev) {
      map[item.testId] = { attempts: 1, bestBand: item.band };
    } else {
      map[item.testId] = {
        attempts: prev.attempts + 1,
        bestBand: Math.max(prev.bestBand, item.band),
      };
    }
  }
  return map;
}

export function getStudyActivity(): {
  streakDays: number;
  todayModules: ModuleType[];
} {
  const history = loadHistory();
  if (history.length === 0) return { streakDays: 0, todayModules: [] };

  const toDayKey = (iso: string) => {
    const d = new Date(iso);
    return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  };

  const today = new Date();
  const todayKey = toDayKey(today.toISOString());
  const todayModules = Array.from(
    new Set(
      history
        .filter(
          (h) =>
            h.module !== 'mock' && toDayKey(h.createdAt) === todayKey
        )
        .map((h) => h.module as ModuleType)
    )
  );

  const uniqueDays = new Set(history.map((h) => toDayKey(h.createdAt)));
  let streak = 0;
  const cursor = new Date(today);
  if (!uniqueDays.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (uniqueDays.has(toDayKey(cursor.toISOString()))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return { streakDays: streak, todayModules };
}

export function exportAllData(): string {
  return JSON.stringify(
    {
      version: 1,
      exportedAt: new Date().toISOString(),
      mode: loadExamMode(),
      settings: { ...loadSettings(), apiKey: '' },
      history: loadHistory(),
      vocab: loadVocab(),
      mistakes: loadMistakes(),
    },
    null,
    2
  );
}

export function importAllData(jsonText: string): boolean {
  try {
    const parsed = JSON.parse(jsonText) as {
      mode?: ExamMode;
      history?: AttemptRecord[];
      vocab?: VocabEntry[];
      mistakes?: MistakeEntry[];
    };
    if (parsed.mode === 'academic' || parsed.mode === 'general') {
      saveExamMode(parsed.mode);
    }
    if (Array.isArray(parsed.history)) writeJson(KEYS.history, parsed.history);
    if (Array.isArray(parsed.vocab)) writeJson(KEYS.vocab, parsed.vocab);
    if (Array.isArray(parsed.mistakes)) writeJson(KEYS.mistakes, parsed.mistakes);
    return true;
  } catch {
    return false;
  }
}

function writeLocalOnly(lsKey: string, value: unknown): void {
  suppressPush = true;
  try {
    window.localStorage.setItem(lsKey, JSON.stringify(value));
  } catch {
    // Ignore quota errors gracefully
  } finally {
    suppressPush = false;
  }
}

/**
 * Pulls synced user progress from server SQLite (`/api/storage`) and merges
 * cleanly with localStorage. Existing browser data not yet in SQLite is pushed
 * back once so Day-1 migration is automatic without losing offline history.
 */
export async function syncFromServer(): Promise<{ synced: boolean }> {
  if (typeof window === 'undefined') return { synced: false };
  try {
    const res = await fetch('/api/storage?profile=default', { cache: 'no-store' });
    if (!res.ok) return { synced: false };
    const payload = (await res.json()) as {
      ok?: boolean;
      data?: Partial<Record<SyncKey, unknown>>;
    };
    if (!payload.ok || !payload.data) return { synced: false };

    const serverData = payload.data;
    const toPush: Record<string, unknown> = {};

    const serverHistory = Array.isArray(serverData.history)
      ? (serverData.history as AttemptRecord[])
      : null;
    const localHistory = loadHistory();
    if (serverHistory) {
      const seenIds = new Set(serverHistory.map((h) => h.id));
      const localOnly = localHistory.filter((h) => !seenIds.has(h.id));
      const mergedHistory = [...localOnly, ...serverHistory]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 100);
      writeLocalOnly(KEYS.history, mergedHistory);
      if (localOnly.length > 0) toPush.history = mergedHistory;
    } else if (localHistory.length > 0) {
      toPush.history = localHistory;
    }

    if (serverData.settings && typeof serverData.settings === 'object') {
      const localSettings = loadSettings();
      const mergedSettings: AISettings = {
        ...DEFAULT_SETTINGS,
        ...(serverData.settings as Partial<AISettings>),
        apiKey: localSettings.apiKey,
      };
      writeLocalOnly(KEYS.settings, mergedSettings);
    } else if (window.localStorage.getItem(KEYS.settings)) {
      toPush.settings = sanitizeForServer('settings', loadSettings());
    }

    const directKeys: SyncKey[] = [
      'mode',
      'vocab',
      'mistakes',
      'qstats',
      'savedTests',
      'onboarded',
      'theme',
    ];
    for (const k of directKeys) {
      if (k in serverData && serverData[k] !== undefined) {
        writeLocalOnly(KEYS[k], serverData[k]);
      } else {
        const raw = window.localStorage.getItem(KEYS[k]);
        if (raw) {
          try {
            toPush[k] = JSON.parse(raw);
          } catch {
            // Skip invalid local JSON
          }
        }
      }
    }

    if (Object.keys(toPush).length > 0) {
      await fetch('/api/storage', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile: 'default', entries: toPush }),
      }).catch(() => {});
    }

    return { synced: true };
  } catch {
    return { synced: false };
  }
}

/** Load an in-progress practice draft for a specific module and test ID. */
export function loadModuleDraft<T>(module: string, testId: string): T | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(`ielts_draft_${module}_${testId}`);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

/** Persist or clear (when data is null) an in-progress practice draft. */
export function saveModuleDraft<T>(module: string, testId: string, data: T | null): void {
  if (typeof window === 'undefined') return;
  const key = `ielts_draft_${module}_${testId}`;
  try {
    if (data === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, JSON.stringify(data));
    }
  } catch {
    // Ignore storage quota errors
  }
}
