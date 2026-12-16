import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export const ALLOWED_SYNC_KEYS = [
  'settings',
  'mode',
  'history',
  'vocab',
  'mistakes',
  'qstats',
  'savedTests',
  'onboarded',
  'theme',
] as const;

export type SyncKey = (typeof ALLOWED_SYNC_KEYS)[number];

const ALLOWED_KEY_SET = new Set<string>(ALLOWED_SYNC_KEYS);

const globalForSqlite = globalThis as typeof globalThis & {
  __ieltsSqliteDb?: DatabaseSync;
};

function getDbPath(): string {
  const custom = process.env.SQLITE_DB_PATH?.trim();
  return custom ? path.resolve(custom) : path.join(process.cwd(), 'data', 'ielts.db');
}

function getDb(): DatabaseSync {
  if (globalForSqlite.__ieltsSqliteDb) {
    return globalForSqlite.__ieltsSqliteDb;
  }
  const dbPath = getDbPath();
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 3000;
    CREATE TABLE IF NOT EXISTS kv_store (
      profile_id TEXT NOT NULL,
      key TEXT NOT NULL,
      value_json TEXT NOT NULL,
      updated_at INTEGER NOT NULL,
      PRIMARY KEY (profile_id, key)
    );
  `);
  globalForSqlite.__ieltsSqliteDb = db;
  return db;
}

export function normalizeProfileId(raw?: string | null): string {
  const cleaned = (raw || 'default')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '');
  return cleaned.slice(0, 32) || 'default';
}

function sanitizeSyncValue(key: SyncKey, value: unknown): unknown {
  if (key === 'settings' && value && typeof value === 'object' && !Array.isArray(value)) {
    const copy = { ...(value as Record<string, unknown>) };
    copy.apiKey = '';
    return copy;
  }
  return value;
}

export function readProfileState(profileId?: string): {
  data: Partial<Record<SyncKey, unknown>>;
  updatedAt: number;
} {
  const pid = normalizeProfileId(profileId);
  const db = getDb();
  const rows = db
    .prepare('SELECT key, value_json, updated_at FROM kv_store WHERE profile_id = ?')
    .all(pid) as { key: string; value_json: string; updated_at: number }[];

  const data: Partial<Record<SyncKey, unknown>> = {};
  let latest = 0;

  for (const row of rows) {
    if (!ALLOWED_KEY_SET.has(row.key)) continue;
    try {
      data[row.key as SyncKey] = JSON.parse(row.value_json);
      if (row.updated_at > latest) latest = row.updated_at;
    } catch {
      // Skip corrupted JSON row cleanly
    }
  }

  return { data, updatedAt: latest };
}

export function writeProfileEntries(
  profileId: string | undefined,
  entries: Partial<Record<string, unknown>>
): number {
  const pid = normalizeProfileId(profileId);
  const db = getDb();
  const now = Date.now();
  const stmt = db.prepare(`
    INSERT INTO kv_store (profile_id, key, value_json, updated_at)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(profile_id, key) DO UPDATE SET
      value_json = excluded.value_json,
      updated_at = excluded.updated_at
  `);

  db.exec('BEGIN');
  try {
    for (const [key, rawVal] of Object.entries(entries)) {
      if (!ALLOWED_KEY_SET.has(key) || rawVal === undefined) continue;
      const safeVal = sanitizeSyncValue(key as SyncKey, rawVal);
      stmt.run(pid, key, JSON.stringify(safeVal), now);
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  return now;
}
