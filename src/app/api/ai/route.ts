import {
  isServerKeyConfigured,
  isSessionUnlocked,
  validateUpstreamUrl,
} from '@/lib/server-auth';

interface ProxyPayload {
  baseUrl?: string;
  apiKey?: string;
  model?: string;
  messages?: { role: string; content: string }[];
  temperature?: number;
  max_tokens?: number;
  jsonMode?: boolean;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ProxyPayload;
    const model = (body.model || '').trim();
    const messages = body.messages;

    if (!model || !Array.isArray(messages) || messages.length === 0 || messages.length > 40) {
      return Response.json(
        { error: 'Model dan messages (1–40 item) wajib valid.' },
        { status: 400 }
      );
    }

    const clientApiKey = (body.apiKey || '').trim();
    const usingServerKey = !clientApiKey && isSessionUnlocked(request);

    if (!clientApiKey && !usingServerKey) {
      const msg = isServerKeyConfigured()
        ? 'Masukkan Passcode di Settings untuk memakai AI server, atau isi API Key sendiri.'
        : 'API Key belum diisi. Buka Settings untuk menghubungkan AI.';
      return Response.json({ error: msg }, { status: 401 });
    }

    const rawBaseUrl = usingServerKey
      ? (process.env.AI_BASE_URL || 'https://api.nusagate.com/v1').trim()
      : (body.baseUrl || '').trim();
    const apiKey = usingServerKey
      ? (process.env.AI_API_KEY || '').trim()
      : clientApiKey;

    if (!rawBaseUrl || !apiKey) {
      return Response.json(
        { error: 'Base URL dan API Key wajib diisi.' },
        { status: 400 }
      );
    }

    const validated = validateUpstreamUrl(rawBaseUrl);
    if (!validated.ok) {
      return Response.json({ error: validated.error }, { status: 400 });
    }

    const clampedMaxTokens = Math.min(4500, Math.max(16, Number(body.max_tokens ?? 3500)));

    const payload: Record<string, unknown> = {
      model,
      messages,
      temperature: body.temperature ?? 0.4,
      max_tokens: clampedMaxTokens,
    };

    if (body.jsonMode) {
      payload.response_format = { type: 'json_object' };
    }

    const upstream = await fetch(validated.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(45000),
    });

    const text = await upstream.text();
    let data: Record<string, unknown>;
    try {
      data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      return Response.json(
        { error: `Upstream returned non-JSON (${upstream.status}): ${text.slice(0, 240)}` },
        { status: upstream.status || 502 }
      );
    }

    if (!upstream.ok) {
      const errObj = data.error as { message?: string } | undefined;
      const msg = errObj?.message || (data.message as string) || `API Error ${upstream.status}`;
      return Response.json({ error: msg }, { status: upstream.status });
    }

    return Response.json(data);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server proxy error';
    return Response.json({ error: message }, { status: 500 });
  }
}
