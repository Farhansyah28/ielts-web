import {
  isServerKeyConfigured,
  isSessionUnlocked,
  validateUpstreamUrl,
} from '@/lib/server-auth';

interface ProxyPayload {
  action?: 'chat' | 'models';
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
    const isModelsAction = body.action === 'models';
    const model = (body.model || '').trim();
    const messages = body.messages;

    if (!isModelsAction && (!model || !Array.isArray(messages) || messages.length === 0 || messages.length > 40)) {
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

    const validated = validateUpstreamUrl(
      rawBaseUrl,
      isModelsAction ? '/models' : '/chat/completions'
    );
    if (!validated.ok) {
      return Response.json({ error: validated.error }, { status: 400 });
    }

    if (isModelsAction) {
      const upstream = await fetch(validated.endpoint, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
        signal: AbortSignal.timeout(15000),
      });
      const text = await upstream.text();
      let parsed: unknown;
      try {
        parsed = JSON.parse(text);
      } catch {
        return Response.json(
          { error: `Upstream /models non-JSON (${upstream.status})` },
          { status: upstream.status || 502 }
        );
      }
      if (!upstream.ok) {
        const errObj = (parsed as { error?: { message?: string }; message?: string }) || {};
        return Response.json(
          { error: errObj.error?.message || errObj.message || `API Error ${upstream.status}` },
          { status: upstream.status }
        );
      }
      const rawList = Array.isArray(parsed)
        ? parsed
        : (parsed as { data?: unknown[]; models?: unknown[] }).data ??
          (parsed as { models?: unknown[] }).models ??
          [];
      const models = Array.from(
        new Set(
          rawList
            .map((item) =>
              typeof item === 'string'
                ? item.trim()
                : typeof (item as { id?: unknown })?.id === 'string'
                  ? ((item as { id: string }).id).trim()
                  : ''
            )
            .filter(Boolean)
        )
      ).sort((a, b) => a.localeCompare(b));

      return Response.json({ models });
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
