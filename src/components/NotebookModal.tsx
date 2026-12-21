'use client';

import { useState } from 'react';
import { removeMistakeEntry, removeVocabEntry } from '@/lib/storage';
import { MistakeEntry, VocabEntry } from '@/lib/types';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Check,
  RotateCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';

interface NotebookModalProps {
  vocab: VocabEntry[];
  mistakes: MistakeEntry[];
  initialTab?: 'vocab' | 'flashcards' | 'mistakes';
  onRefresh: () => void;
  onClose: () => void;
}

export function NotebookModal({
  vocab,
  mistakes,
  initialTab = 'vocab',
  onRefresh,
  onClose,
}: NotebookModalProps) {
  const [tab, setTab] = useState<'vocab' | 'flashcards' | 'mistakes'>(initialTab);
  const [query, setQuery] = useState('');
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const q = query.trim().toLowerCase();
  const filteredVocab = vocab.filter(
    (v) =>
      !q ||
      v.word.toLowerCase().includes(q) ||
      v.meaning.toLowerCase().includes(q)
  );
  const filteredMistakes = mistakes.filter(
    (m) =>
      !q ||
      m.original.toLowerCase().includes(q) ||
      m.correction.toLowerCase().includes(q) ||
      m.reason.toLowerCase().includes(q)
  );

  const safeIdx = vocab.length > 0 ? cardIdx % vocab.length : 0;
  const activeCard = vocab[safeIdx];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-md sm:p-4">
      <div className="ios-glass flex max-h-[90dvh] w-full max-w-2xl flex-col rounded-3xl p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BookMarked className="h-5 w-5 text-[#d4a373]" />
            <h3 className="text-lg font-semibold text-white">
              Vocabulary & Mistake Notebook
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-white/10 p-2 text-slate-300 hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('vocab')}
            className={`rounded-2xl px-3.5 py-1.5 text-xs font-semibold transition ${
              tab === 'vocab'
                ? 'bg-[#d4a373] text-[#0d1117]'
                : 'bg-white/10 text-slate-300'
            }`}
          >
            Vocab ({vocab.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('flashcards');
              setFlipped(false);
            }}
            className={`rounded-2xl px-3.5 py-1.5 text-xs font-semibold transition ${
              tab === 'flashcards'
                ? 'bg-[#68a37d] text-[#0d1117]'
                : 'bg-white/10 text-slate-300'
            }`}
          >
            Flashcards
          </button>
          <button
            type="button"
            onClick={() => setTab('mistakes')}
            className={`rounded-2xl px-3.5 py-1.5 text-xs font-semibold transition ${
              tab === 'mistakes'
                ? 'bg-[#9d7ce0] text-[#0d1117]'
                : 'bg-white/10 text-slate-300'
            }`}
          >
            Mistakes ({mistakes.length})
          </button>

          {tab !== 'flashcards' && (
            <div className="relative ml-auto flex-1 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notes..."
                className="w-full rounded-xl border border-white/15 bg-black/25 py-1.5 pl-8 pr-3 text-xs text-white placeholder-slate-500 outline-none focus:border-[#d4a373]"
              />
            </div>
          )}
        </div>

        <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
          {tab === 'flashcards' ? (
            !activeCard ? (
              <p className="py-12 text-center text-xs text-slate-400">
                Belum ada vocab untuk latihan Flashcard. Selesaikan latihan dulu agar AI menyimpan kosakata otomatis.
              </p>
            ) : (
              <div className="space-y-4 py-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>
                    Card {safeIdx + 1} / {vocab.length}
                  </span>
                  <span className="capitalize">{activeCard.sourceModule}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setFlipped((f) => !f)}
                  className="ios-glass-soft flex min-h-[210px] w-full flex-col items-center justify-center rounded-3xl p-6 text-center transition hover:border-[#d4a373]/40"
                >
                  {!flipped ? (
                    <>
                      {activeCard.bandLevel && (
                        <span className="mb-3 rounded-full bg-[#d4a373]/20 px-3 py-0.5 text-[11px] font-medium text-[#d4a373]">
                          {activeCard.bandLevel}
                        </span>
                      )}
                      <p className="font-serif text-3xl font-semibold text-white">
                        {activeCard.word}
                      </p>
                      <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-slate-400">
                        <RotateCw className="h-3.5 w-3.5" />
                        Tap untuk lihat arti & contoh
                      </p>
                    </>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-base font-semibold text-[#d4a373]">
                        {activeCard.meaning}
                      </p>
                      <p className="max-w-md text-xs italic leading-relaxed text-slate-200 sm:text-sm">
                        “{activeCard.example}”
                      </p>
                    </div>
                  )}
                </button>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFlipped(false);
                      setCardIdx((i) => (i - 1 + vocab.length) % vocab.length);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-2xl bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/20"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      removeVocabEntry(activeCard.id);
                      setFlipped(false);
                      onRefresh();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-2xl bg-[#68a37d] px-4 py-2 text-xs font-semibold text-[#0d1117] hover:brightness-110"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Mastered
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setFlipped(false);
                      setCardIdx((i) => (i + 1) % vocab.length);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-2xl bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/20"
                  >
                    Next
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )
          ) : tab === 'vocab' ? (
            filteredVocab.length === 0 ? (
              <p className="py-12 text-center text-xs text-slate-400">
                Belum ada vocab tersimpan. Selesaikan latihan Reading, Writing, Listening, atau Speaking dengan AI untuk mengisi otomatis.
              </p>
            ) : (
              filteredVocab.map((v) => (
                <div
                  key={v.id}
                  className="ios-glass-soft flex items-start justify-between gap-3 rounded-2xl p-3.5 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-white">{v.word}</span>
                      {v.bandLevel && (
                        <span className="rounded-full bg-[#d4a373]/20 px-2 py-0.5 text-[10px] text-[#d4a373]">
                          {v.bandLevel}
                        </span>
                      )}
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] capitalize text-slate-300">
                        {v.sourceModule}
                      </span>
                    </div>
                    <p className="text-slate-300">{v.meaning}</p>
                    <p className="italic text-slate-400">“{v.example}”</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      removeVocabEntry(v.id);
                      onRefresh();
                    }}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-rose-400"
                    aria-label="Delete vocab"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))
            )
          ) : filteredMistakes.length === 0 ? (
            <p className="py-12 text-center text-xs text-slate-400">
              Belum ada catatan kesalahan. Kesalahan dari koreksi AI akan masuk otomatis ke sini.
            </p>
          ) : (
            filteredMistakes.map((m) => (
              <div
                key={m.id}
                className="ios-glass-soft flex items-start justify-between gap-3 rounded-2xl p-3.5 text-xs"
              >
                <div className="space-y-1">
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] capitalize text-slate-300">
                    {m.sourceModule}
                  </span>
                  <p className="text-rose-300 line-through">{m.original}</p>
                  <p className="font-medium text-[#9ae6b4]">{m.correction}</p>
                  <p className="text-slate-400">{m.reason}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    removeMistakeEntry(m.id);
                    onRefresh();
                  }}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-rose-400"
                  aria-label="Delete mistake"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
