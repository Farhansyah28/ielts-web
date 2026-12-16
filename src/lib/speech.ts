'use client';

export function unlockSpeech(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const synth = window.speechSynthesis;
    if (synth.paused) synth.resume();
    const silent = new SpeechSynthesisUtterance('');
    silent.volume = 0;
    synth.speak(silent);
  } catch {
    // Ignore unlock failure on unsupported browsers
  }
}

export function stopSpeaking(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
}

function splitIntoChunks(text: string, maxLen = 175): string[] {
  const sentences = text
    .replace(/\s+/g, ' ')
    .trim()
    .split(/(?<=[.!?])\s+/);
  const chunks: string[] = [];
  for (const s of sentences) {
    if (s.length <= maxLen) {
      if (s) chunks.push(s);
    } else {
      const words = s.split(' ');
      let current = '';
      for (const w of words) {
        if ((current + ' ' + w).trim().length > maxLen) {
          if (current) chunks.push(current.trim());
          current = w;
        } else {
          current = `${current} ${w}`.trim();
        }
      }
      if (current) chunks.push(current.trim());
    }
  }
  return chunks;
}

function pickVoice(
  voices: SpeechSynthesisVoice[],
  accent: 'en-GB' | 'en-AU' | 'en-US',
  gender: 'female' | 'male'
): SpeechSynthesisVoice | undefined {
  if (voices.length === 0) return undefined;
  const accentLower = accent.toLowerCase();
  const femaleHints = ['kate', 'serena', 'martha', 'libby', 'sonia', 'hazel', 'samantha', 'karen', 'fiona', 'moira', 'female', 'woman'];
  const maleHints = ['daniel', 'oliver', 'ryan', 'arthur', 'george', 'alex', 'james', 'male', 'man'];
  const hints = gender === 'female' ? femaleHints : maleHints;

  const exactLocale = voices.filter((v) => v.lang.toLowerCase().startsWith(accentLower));
  const english = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const pool = exactLocale.length > 0 ? exactLocale : english.length > 0 ? english : voices;

  const genderMatch = pool.find((v) =>
    hints.some((h) => v.name.toLowerCase().includes(h))
  );
  return genderMatch || pool[0];
}

export interface SpeechQueueItem {
  text: string;
  accent?: 'en-GB' | 'en-AU' | 'en-US';
  gender?: 'female' | 'male';
  rate?: number;
  onStart?: () => void;
}

export function playSpeechQueue(
  items: SpeechQueueItem[],
  options?: {
    onDone?: () => void;
    onError?: () => void;
  }
): () => void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onError?.();
    return () => {};
  }

  const synth = window.speechSynthesis;
  synth.cancel();

  let cancelled = false;
  const expanded: {
    chunk: string;
    accent: 'en-GB' | 'en-AU' | 'en-US';
    gender: 'female' | 'male';
    rate: number;
    onStart?: () => void;
  }[] = [];

  for (const item of items) {
    const parts = splitIntoChunks(item.text);
    parts.forEach((chunk, idx) => {
      expanded.push({
        chunk,
        accent: item.accent ?? 'en-GB',
        gender: item.gender ?? 'female',
        rate: item.rate ?? 0.96,
        onStart: idx === 0 ? item.onStart : undefined,
      });
    });
  }

  let index = 0;

  const speakNext = () => {
    if (cancelled) return;
    if (index >= expanded.length) {
      options?.onDone?.();
      return;
    }

    const current = expanded[index];
    index += 1;
    current.onStart?.();

    const voices = synth.getVoices();
    const utterance = new SpeechSynthesisUtterance(current.chunk);
    const voice = pickVoice(voices, current.accent, current.gender);
    if (voice) utterance.voice = voice;
    utterance.lang = current.accent;
    utterance.rate = current.rate;
    utterance.pitch = current.gender === 'female' ? 1.06 : 0.92;

    utterance.onend = () => {
      if (!cancelled) speakNext();
    };
    utterance.onerror = () => {
      if (!cancelled) speakNext();
    };

    synth.speak(utterance);
  };

  speakNext();

  return () => {
    cancelled = true;
    synth.cancel();
  };
}

export interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      0: { transcript: string };
    };
  };
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as unknown as Record<string, unknown>;
  return Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
}

export function createSpeechRecognizer(): SpeechRecognitionLike | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
  if (!Ctor) return null;
  const rec = new Ctor();
  rec.lang = 'en-GB';
  rec.interimResults = true;
  // Safari iOS is far more reliable when continuous=false with manual/auto chunking
  const isSafari =
    typeof navigator !== 'undefined' &&
    /Safari/i.test(navigator.userAgent) &&
    !/Chrome|CriOS|Android/i.test(navigator.userAgent);
  rec.continuous = !isSafari;
  return rec;
}

export function pickSupportedAudioMime(): string {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'audio/mp4',
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/ogg',
  ];
  for (const mime of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) return mime;
  }
  return '';
}
