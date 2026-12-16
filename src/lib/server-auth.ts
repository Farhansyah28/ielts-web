import crypto from 'node:crypto';
import net from 'node:net';

export const SESSION_COOKIE_NAME = 'edinburgh_ai_session';

export function isPasscodeConfigured(): boolean {
  return Boolean(process.env.APP_PASSCODE?.trim());
}

export function isServerKeyConfigured(): boolean {
  return Boolean(
    process.env.AI_API_KEY?.trim() && isPasscodeConfigured()
  );
}

function getHmacSecret(): string {
  return `${process.env.APP_PASSCODE || ''}::${process.env.AI_API_KEY || ''}`;
}

function createSessionToken(): string {
  const payload = `unlocked:${Date.now()}`;
  const sig = crypto
    .createHmac('sha256', getHmacSecret())
    .update(payload)
    .digest('hex');
  return `${payload}.${sig}`;
}

export function verifyPasscode(input: string): boolean {
  const expected = process.env.APP_PASSCODE?.trim();
  if (!expected) return false;
  const a = crypto.createHash('sha256').update(input.trim()).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

export function parseCookieValue(
  cookieHeader: string | null,
  name: string
): string | null {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    if (k === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return null;
}

export function hasValidSessionCookie(request: Request): boolean {
  if (!isPasscodeConfigured()) return false;
  const token = parseCookieValue(
    request.headers.get('cookie'),
    SESSION_COOKIE_NAME
  );
  if (!token) return false;
  const dotIdx = token.lastIndexOf('.');
  if (dotIdx === -1) return false;
  const payload = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  const expectedSig = crypto
    .createHmac('sha256', getHmacSecret())
    .update(payload)
    .digest('hex');
  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function isSessionUnlocked(request: Request): boolean {
  return isServerKeyConfigured() && hasValidSessionCookie(request);
}

export function isSyncAuthorized(request: Request): boolean {
  if (isPasscodeConfigured()) {
    return hasValidSessionCookie(request);
  }
  return process.env.NODE_ENV !== 'production';
}

function isHttpsRequest(request?: Request): boolean {
  if (!request) return false;
  const proto = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim().toLowerCase();
  if (proto === 'https') return true;
  if (proto === 'http') return false;
  try {
    return new URL(request.url).protocol === 'https:';
  } catch {
    return false;
  }
}

export function buildSessionCookieHeader(request?: Request): string {
  const token = createSessionToken();
  const secure = isHttpsRequest(request) ? '; Secure' : '';
  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000${secure}`;
}

export function buildClearCookieHeader(request?: Request): string {
  const secure = isHttpsRequest(request) ? '; Secure' : '';
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
}

function isPrivateIp(host: string): boolean {
  const clean = host.replace(/^\[|\]$/g, '').toLowerCase();
  const ipVer = net.isIP(clean);

  if (ipVer === 4) {
    const octets = clean.split('.').map(Number);
    if (octets.length !== 4) return true;
    const [a, b] = octets;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true; // Cloud metadata / link-local
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
    return false;
  }

  if (ipVer === 6) {
    if (clean === '::1' || clean === '::') return true;
    if (clean.startsWith('fc') || clean.startsWith('fd')) return true;
    if (clean.startsWith('fe80:') || clean.startsWith('::ffff:')) return true;
    return false;
  }

  return false;
}

export function validateUpstreamUrl(
  rawBaseUrl: string,
  suffix: '/chat/completions' | '/models' = '/chat/completions'
): {
  ok: true;
  endpoint: string;
} | {
  ok: false;
  error: string;
} {
  let parsed: URL;
  try {
    parsed = new URL(rawBaseUrl.trim());
  } catch {
    return { ok: false, error: 'Base URL tidak valid.' };
  }

  if (parsed.username || parsed.password) {
    return { ok: false, error: 'Base URL tidak boleh berisi kredensial.' };
  }

  const host = parsed.hostname.toLowerCase();
  const isDevLocal =
    process.env.NODE_ENV !== 'production' &&
    (host === 'localhost' || host === '127.0.0.1');

  if (!isDevLocal) {
    if (parsed.protocol !== 'https:') {
      return { ok: false, error: 'Base URL wajib menggunakan HTTPS.' };
    }
    if (
      host === 'localhost' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      isPrivateIp(host)
    ) {
      return {
        ok: false,
        error: 'Base URL tidak diizinkan mengarah ke alamat lokal/internal.',
      };
    }
  } else if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { ok: false, error: 'Protocol Base URL harus http atau https.' };
  }

  const cleanBase = rawBaseUrl
    .trim()
    .replace(/\/+$/, '')
    .replace(/\/chat\/completions$/i, '');
  const endpoint = `${cleanBase}${suffix}`;
  return { ok: true, endpoint };
}
