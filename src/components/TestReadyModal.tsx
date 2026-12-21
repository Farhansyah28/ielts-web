'use client';

import { ArrowLeft, Clock, Play } from 'lucide-react';

interface TestReadyModalProps {
  visible: boolean;
  moduleLabel: string;
  title: string;
  durationLabel: string;
  rules: string[];
  onStart: () => void;
  onBack?: () => void;
}

/** Pre-test readiness modal that keeps the countdown paused until the learner starts. */
export function TestReadyModal({
  visible,
  moduleLabel,
  title,
  durationLabel,
  rules,
  onStart,
  onBack,
}: TestReadyModalProps) {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md">
      <div className="ios-glass w-full max-w-md space-y-4 rounded-3xl p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#d4a373]">
            {moduleLabel}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#d4a373]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#d4a373]">
            <Clock className="h-3 w-3" />
            {durationLabel}
          </span>
        </div>

        <div>
          <h3 className="font-serif text-xl font-semibold text-white">{title}</h3>
          <p className="mt-1 text-xs text-slate-400">
            Timer belum berjalan. Klik tombol mulai di bawah saat kamu sudah siap.
          </p>
        </div>

        <ul className="ios-glass-soft space-y-1.5 rounded-2xl p-3.5 text-xs leading-relaxed text-slate-300">
          {rules.map((rule, idx) => (
            <li key={idx} className="flex gap-2">
              <span className="text-[#d4a373]">•</span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-white/10 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:bg-white/15"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Lobby
            </button>
          )}
          <button
            type="button"
            onClick={onStart}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#d4a373] px-5 py-2.5 text-xs font-semibold text-[#0d1117] transition hover:brightness-110 sm:flex-initial"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Start Timer & Begin
          </button>
        </div>
      </div>
    </div>
  );
}
