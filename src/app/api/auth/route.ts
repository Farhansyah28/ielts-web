import {
  buildClearCookieHeader,
  buildSessionCookieHeader,
  isPasscodeConfigured,
  isServerKeyConfigured,
  isSessionUnlocked,
  isSyncAuthorized,
  verifyPasscode,
} from '@/lib/server-auth';

const MAX_ATTEMPTS = 5;
const LOCK_MS = 5 * 60 * 1000;
const attemptStore = new Map<string, { fails: number; lockUntil: number }>();

function getClientIp(request: Request): string {
  return (
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'local'
  );
}

export async function GET(request: Request) {
  return Response.json({
    serverKeyConfigured: isServerKeyConfigured(),
    unlocked: isSessionUnlocked(request),
    passcodeConfigured: isPasscodeConfigured(),
    syncAuthorized: isSyncAuthorized(request),
  });
}

export async function POST(request: Request) {
  if (!isPasscodeConfigured()) {
    return Response.json(
      { error: 'APP_PASSCODE belum dikonfigurasi di environment server.' },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  const now = Date.now();
  const entry = attemptStore.get(ip);
  if (entry && entry.lockUntil > now) {
    const waitSec = Math.ceil((entry.lockUntil - now) / 1000);
    return Response.json(
      { error: `Terlalu banyak percobaan gagal. Coba lagi dalam ${waitSec} detik.` },
      { status: 429 }
    );
  }

  try {
    const body = (await request.json()) as { passcode?: string };
    const passcode = body.passcode || '';
    if (!verifyPasscode(passcode)) {
      const fails = (entry?.fails || 0) + 1;
      attemptStore.set(ip, {
        fails,
        lockUntil: fails >= MAX_ATTEMPTS ? now + LOCK_MS : 0,
      });
      return Response.json({ error: 'Passcode salah.' }, { status: 401 });
    }

    attemptStore.delete(ip);
    return Response.json(
      { unlocked: true },
      {
        headers: {
          'Set-Cookie': buildSessionCookieHeader(request),
        },
      }
    );
  } catch {
    return Response.json({ error: 'Request tidak valid.' }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  return Response.json(
    { unlocked: false },
    {
      headers: {
        'Set-Cookie': buildClearCookieHeader(request),
      },
    }
  );
}
