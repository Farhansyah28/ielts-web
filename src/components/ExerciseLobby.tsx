'use client';

import { useState } from 'react';
import { getModuleStrategy } from '@/lib/strategies';
import { ExamMode, ModuleType } from '@/lib/types';
import {
  BookOpenCheck,
  Check,
  Clock,
  Layers,
  Loader2,
  Play,
  Plus,
} from 'lucide-react';

export interface LobbySetItem {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  isSavedAI?: boolean;
  bestBand?: number;
  attempts?: number;
}

interface ExerciseLobbyProps {
  module: ModuleType;
  title: string;
  description: string;
  durationLabel: string;
  mode: ExamMode;
  showModeSwitch?: boolean;
  onModeChange?: (mode: ExamMode) => void;
  items: LobbySetItem[];
  selectedId: string;
  onSelectItem: (id: string) => void;
  onStartSelected: () => void;
  topicHint: string;
  onTopicHintChange: (val: string) => void;
  onGenerateAndStart: () => void;
  loadingGen: boolean;
  errorMsg?: string;
  extraControls?: React.ReactNode;
}

export function ExerciseLobby({
  module,
  title,
  description,
  durationLabel,
  mode,
  showModeSwitch = false,
  onModeChange,
  items,
  selectedId,
  onSelectItem,
  onStartSelected,
  topicHint,
  onTopicHintChange,
  onGenerateAndStart,
  loadingGen,
  errorMsg,
  extraControls,
}: ExerciseLobbyProps) {
  const [sourceTab, setSourceTab] = useState<'bank' | 'ai' | 'guide'>('bank');

  const starterItems = items.filter((i) => !i.isSavedAI);
  const savedAiItems = items.filter((i) => i.isSavedAI);
  const strategy = getModuleStrategy(module, mode);

  const renderCard = (item: LobbySetItem, isAiCard: boolean) => {
    const active = item.id === selectedId;
    const completed = typeof item.bestBand === 'number' && item.bestBand > 0;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => onSelectItem(item.id)}
        className={`flex items-start justify-between gap-3 rounded-2xl border p-3.5 text-left transition ${
          active
            ? isAiCard
              ? 'border-[#8f74c2] bg-[#8f74c2]/15'
              : 'border-[#d4a574] bg-[#d4a574]/12'
            : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
        }`}
      >
        <div className="min-w-0">
          <p className="text-xs font-semibold text-white sm:text-sm">
            {item.title}
          </p>
          {item.subtitle && (
            <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-400">
              {item.subtitle}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {item.badge && (
              <span
                className={`rounded-lg bg-white/10 px-2 py-0.5 font-mono text-[10px] ${
                  isAiCard ? 'text-[#cbb6f8]' : 'text-slate-300'
                }`}
              >
                {item.badge}
              </span>
            )}
            {completed && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#68a37d]/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#9ae6b4]">
                <Check className="h-2.5 w-2.5" />
                Best {item.bestBand!.toFixed(1)}
              </span>
            )}
          </div>
        </div>
        {active && (
          <span
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
              isAiCard
                ? 'bg-[#8f74c2] text-white'
                : 'bg-[#d4a574] text-[#0c0f14]'
            }`}
          >
            <Check className="h-3 w-3" />
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="ios-glass mx-auto max-w-4xl rounded-[28px] p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d4a574]">
            LMS Practice Lobby · {module}
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-[#f4f1ea]">
            {title}
          </h2>
          <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
            {description}
          </p>
        </div>

        <span className="ios-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-[#d4a574]">
          <Clock className="h-3.5 w-3.5" />
          {durationLabel} · Timer standby
        </span>
      </div>

      {/* Track Switcher (Academic vs General) */}
      {showModeSwitch && onModeChange && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-white">Pilih Jenis Tes</p>
            <p className="text-[11px] text-slate-400">
              Materi & penilaian otomatis mengikuti track yang dipilih.
            </p>
          </div>
          <div className="ios-glass-soft grid grid-cols-2 rounded-2xl p-1 text-xs font-semibold">
            {(['academic', 'general'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => onModeChange(m)}
                className={`rounded-xl px-4 py-2 capitalize transition ${
                  mode === m
                    ? 'bg-[#d4a574] text-[#0c0f14]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {m === 'academic' ? 'Academic' : 'General Training'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 3 LMS Lobby Tabs */}
      <div className="mt-5 grid grid-cols-3 gap-1 rounded-2xl border border-white/10 bg-white/[0.03] p-1 text-[11px] font-semibold sm:gap-1.5 sm:text-xs">
        <button
          type="button"
          onClick={() => setSourceTab('bank')}
          className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-xl px-2 py-2.5 transition sm:gap-1.5 ${
            sourceTab === 'bank'
              ? 'bg-white text-[#0d1117]'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Layers className="h-3.5 w-3.5 shrink-0" />
          <span>Bank ({items.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setSourceTab('ai')}
          className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-xl px-2 py-2.5 transition sm:gap-1.5 ${
            sourceTab === 'ai'
              ? 'bg-white text-[#0d1117]'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Plus className="h-3.5 w-3.5 shrink-0" />
          <span>AI Baru</span>
        </button>
        <button
          type="button"
          onClick={() => setSourceTab('guide')}
          className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-xl px-2 py-2.5 transition sm:gap-1.5 ${
            sourceTab === 'guide'
              ? 'bg-white text-[#0d1117]'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <BookOpenCheck className="h-3.5 w-3.5 shrink-0" />
          <span>Strategy</span>
        </button>
      </div>

      {sourceTab === 'bank' && (
        <div className="mt-5 space-y-4">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Starter Pack Bawaan (0 Token)
            </p>
            <div className="grid max-h-[380px] gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
              {starterItems.map((item) => renderCard(item, false))}
            </div>
          </div>

          {savedAiItems.length > 0 && (
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Riwayat Soal AI Tersimpan (0 Token)
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {savedAiItems.map((item) => renderCard(item, true))}
              </div>
            </div>
          )}

          {extraControls && (
            <div className="ios-glass-soft rounded-2xl p-3.5">{extraControls}</div>
          )}

          <div className="flex items-center justify-end border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={onStartSelected}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#d4a574] px-6 py-3 text-xs font-semibold text-[#0c0f14] transition hover:brightness-110 sm:text-sm"
            >
              <Play className="h-4 w-4 fill-current" />
              Mulai Latihan Sekarang
            </button>
          </div>
        </div>
      )}

      {sourceTab === 'ai' && (
        <div className="mt-5 space-y-4">
          <div className="ios-glass-soft space-y-3 rounded-2xl p-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-white">
                Topik Custom (Opsional)
              </span>
              <input
                type="text"
                value={topicHint}
                onChange={(e) => onTopicHintChange(e.target.value)}
                placeholder="Kosongkan untuk topik acak, atau tulis misal: Scottish architecture, Renewable energy..."
                className="w-full rounded-xl border border-white/15 bg-black/25 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 outline-none focus:border-[#d4a574] sm:text-sm"
              />
            </label>
            <p className="text-[11px] leading-relaxed text-slate-400">
              AI membuat soal berformat resmi IELTS dan otomatis menargetkan tipe soal atau kesalahan yang masih perlu ditingkatkan. Hasil soal tersimpan ke bank lokal agar bisa diulang tanpa biaya token.
            </p>
          </div>

          {extraControls && (
            <div className="ios-glass-soft rounded-2xl p-3.5">{extraControls}</div>
          )}

          {errorMsg && (
            <p className="rounded-xl bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-300">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center justify-end border-t border-white/10 pt-4">
            <button
              type="button"
              disabled={loadingGen}
              onClick={onGenerateAndStart}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#d4a574] px-6 py-3 text-xs font-semibold text-[#0c0f14] transition hover:brightness-110 disabled:opacity-60 sm:text-sm"
            >
              {loadingGen ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
              {loadingGen ? 'Membuat Soal...' : 'Generate & Mulai Latihan'}
            </button>
          </div>
        </div>
      )}

      {sourceTab === 'guide' && (
        <div className="mt-5 space-y-4">
          <div className="ios-glass-soft rounded-2xl p-4">
            <h3 className="font-serif text-xl font-semibold text-white">
              {strategy.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              {strategy.summary}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {strategy.sections.map((sec) => (
              <div key={sec.heading} className="ios-glass-soft rounded-2xl p-4">
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#d4a574]">
                  {sec.heading}
                </h4>
                <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-200">
                  {sec.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => setSourceTab('bank')}
              className="rounded-2xl bg-[#d4a574] px-5 py-2.5 text-xs font-semibold text-[#0c0f14] transition hover:brightness-110"
            >
              Pilih Soal & Mulai →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
