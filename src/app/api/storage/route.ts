import { isSyncAuthorized } from '@/lib/server-auth';
import { readProfileState, writeProfileEntries } from '@/lib/sqlite-db';

const MAX_BODY_BYTES = 2 * 1024 * 1024; // 2 MB cap per sync payload

export async function GET(request: Request) {
  if (!isSyncAuthorized(request)) {
    return Response.json(
      { error: 'SQLite sync memerlukan passcode aktif.' },
      { status: 401 }
    );
  }

  try {
    const url = new URL(request.url);
    const profile = url.searchParams.get('profile') || 'default';
    const state = readProfileState(profile);
    return Response.json({ ok: true, profile, ...state });
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : 'Gagal membaca SQLite.' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  if (!isSyncAuthorized(request)) {
    return Response.json(
      { error: 'SQLite sync memerlukan passcode aktif.' },
      { status: 401 }
    );
  }

  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return Response.json({ error: 'Payload melebihi batas 2MB.' }, { status: 413 });
    }
    const body = JSON.parse(raw) as {
      profile?: string;
      entries?: Record<string, unknown>;
    };

    if (!body.entries || typeof body.entries !== 'object' || Array.isArray(body.entries)) {
      return Response.json({ error: 'Format entries tidak valid.' }, { status: 400 });
    }

    const updatedAt = writeProfileEntries(body.profile, body.entries);
    return Response.json({ ok: true, updatedAt });
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : 'Gagal menulis SQLite.' },
      { status: 500 }
    );
  }
}
