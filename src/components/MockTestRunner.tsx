'use client';

import { useEffect, useState } from 'react';
import {
  generateListeningTest,
  generateReadingTest,
  generateSpeakingTest,
  generateWritingTest,
  isAIReady,
} from '@/lib/ai-client';
import { averageIeltsBand, formatDuration } from '@/lib/ielts';
import { getStarterMockBundles } from '@/lib/starter-pack';
import { addAttemptRecord, saveGeneratedTest } from '@/lib/storage';
import {
  AISettings,
  ExamMode,
  ListeningTest,
  ReadingTest,
  SpeakingTest,
  WritingTest,
} from '@/lib/types';
import {
  AlertTriangle,
  Award,
  Clock,
  Layers,
  Play,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { AILoadingOverlay } from './AILoadingOverlay';
import { ListeningModule } from './ListeningModule';
import { ReadingModule } from './ReadingModule';
import { SpeakingModule } from './SpeakingModule';
import { WritingModule } from './WritingModule';

interface MockTestRunnerProps {
  settings: AISettings;
  mode: ExamMode;
  onModeChange?: (mode: ExamMode) => void;
  onDataChanged: () => void;
  onExit: () => void;
}

type Stage = 'lobby' | 'listening' | 'reading' | 'writing' | 'speaking' | 'summary';

export function MockTestRunner({
  settings,
  mode,
  onModeChange,
  onDataChanged,
  onExit,
}: MockTestRunnerProps) {
  const [stage, setStage] = useState<Stage>('lobby');
  const [totalSeconds, setTotalSeconds] = useState(165 * 60); // 2h 45m
  const [sourceChoice, setSourceChoice] = useState<'starter' | 'ai'>('starter');
  const [starterIndex, setStarterIndex] = useState(0);
  const [topicHint, setTopicHint] = useState('');
  const [generating, setGenerating] = useState(false);
  const [genProgress, setGenProgress] = useState(0);
  const [genLabel, setGenLabel] = useState('');
  const [genError, setGenError] = useState('');

  const [bundle, setBundle] = useState<{
    listening?: ListeningTest;
    reading?: ReadingTest;
    writing?: WritingTest;
    speaking?: SpeakingTest;
  }>({});

  const [results, setResults] = useState<{
    listening?: { band: number; summary: string };
    reading?: { band: number; summary: string };
    writing?: { band: number; summary: string };
    speaking?: { band: number; summary: string };
  }>({});

  useEffect(() => {
    if (stage === 'lobby' || stage === 'summary') return;
    const id = window.setInterval(() => {
      setTotalSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [stage]);

  const starterBundles = getStarterMockBundles(mode);

  const startStarterMock = () => {
    const chosen = starterBundles[starterIndex] ?? starterBundles[0];
    setBundle({
      listening: chosen.listening,
      reading: chosen.reading,
      writing: chosen.writing,
      speaking: chosen.speaking,
    });
    setResults({});
    setTotalSeconds(165 * 60);
    setStage('listening');
  };

  const startAiFreshMock = async () => {
    setGenError('');
    if (!isAIReady(settings)) {
      setGenError('AI belum aktif. Buka Settings untuk Passcode / API Key, atau pilih Starter Bundle.');
      return;
    }

    setGenerating(true);
    try {
      setGenProgress(15);
      setGenLabel('1/4 · Preparing Listening (4 Parts)...');
      const listening = await generateListeningTest(settings, {
        fullMock: true,
        topicHint: topicHint.trim() || undefined,
      });
      saveGeneratedTest('listening', listening);

      setGenProgress(42);
      setGenLabel('2/4 · Preparing Reading (3 Passages)...');
      const reading = await generateReadingTest(settings, mode, {
        fullMock: true,
        topicHint: topicHint.trim() || undefined,
      });
      saveGeneratedTest('reading', reading);

      setGenProgress(70);
      setGenLabel('3/4 · Preparing Writing Task 1 & 2...');
      const writing = await generateWritingTest(
        settings,
        mode,
        topicHint.trim() || undefined
      );
      saveGeneratedTest('writing', writing);

      setGenProgress(90);
      setGenLabel('4/4 · Preparing Speaking Cue Cards...');
      const speaking = await generateSpeakingTest(
        settings,
        topicHint.trim() || undefined
      );
      saveGeneratedTest('speaking', speaking);

      setGenProgress(100);
      setBundle({ listening, reading, writing, speaking });
      setResults({});
      setTotalSeconds(165 * 60);
      setStage('listening');
    } catch (err) {
      setGenError(
        err instanceof Error ? err.message : 'Gagal membuat paket Full Mock AI.'
      );
    } finally {
      setGenerating(false);
    }
  };

  const finishStage = (
    current: 'listening' | 'reading' | 'writing' | 'speaking',
    band: number,
    summary: string
  ) => {
    const nextResults = { ...results, [current]: { band, summary } };
    setResults(nextResults);

    if (current === 'listening') setStage('reading');
    else if (current === 'reading') setStage('writing');
    else if (current === 'writing') setStage('speaking');
    else {
      const subBands = {
        listening: nextResults.listening?.band ?? 0,
        reading: nextResults.reading?.band ?? 0,
        writing: nextResults.writing?.band ?? 0,
        speaking: band,
      };
      const gradedBands = [
        subBands.listening,
        subBands.reading,
        subBands.writing,
        subBands.speaking,
      ].filter((v) => v > 0);
      const overall = averageIeltsBand(gradedBands);
      addAttemptRecord({
        module: 'mock',
        mode,
        title: `Full Mock Test (${mode === 'academic' ? 'Academic' : 'General'})`,
        band: overall,
        subBands,
        summary: `L ${subBands.listening.toFixed(1)} · R ${subBands.reading.toFixed(1)} · W ${subBands.writing.toFixed(1)} · S ${subBands.speaking.toFixed(1)}`,
      });
      onDataChanged();
      setStage('summary');
    }
  };

  const overallBand = averageIeltsBand(
    [
      results.listening?.band,
      results.reading?.band,
      results.writing?.band,
      results.speaking?.band,
    ].filter((v): v is number => typeof v === 'number' && v > 0)
  );

  if (stage === 'lobby') {
    return (
      <>
        <AILoadingOverlay
          visible={generating}
          taskLabel={genLabel}
          progressOverride={genProgress}
        />

        <div className="ios-glass mx-auto max-w-4xl rounded-[28px] p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d4a574]">
                Full Exam Simulation · 4 Modules
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#f4f1ea]">
                Full IELTS Mock Test
              </h2>
              <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                Simulasi berurutan Listening → Reading → Writing → Speaking dengan total waktu 2 jam 45 menit. Timer baru mulai saat kamu klik Mulai.
              </p>
            </div>
            <span className="ios-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-[#d4a574]">
              <Clock className="h-3.5 w-3.5" />
              02:45:00 · Standby
            </span>
          </div>

          {/* Stage Breakdown */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              ['1. Listening', '30m · Play-once'],
              ['2. Reading', '60m · Timed'],
              ['3. Writing', '60m · T1 & T2'],
              ['4. Speaking', '14m · Part 1–3'],
            ].map(([name, meta]) => (
              <div key={name} className="ios-glass-soft rounded-2xl p-3">
                <p className="text-xs font-semibold text-white">{name}</p>
                <p className="mt-0.5 font-mono text-[11px] text-slate-400">{meta}</p>
              </div>
            ))}
          </div>

          {/* Academic vs General */}
          {onModeChange && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-white">Jenis Tes</p>
                <p className="text-[11px] text-slate-400">
                  Menentukan materi Reading & Writing Task 1.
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

          {/* Source Choice */}
          <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-white/[0.03] p-1 text-[11px] font-semibold sm:gap-2 sm:text-xs">
            <button
              type="button"
              onClick={() => setSourceChoice('starter')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 transition ${
                sourceChoice === 'starter'
                  ? 'bg-white text-[#0d1117]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5 shrink-0" />
              <span>Starter Bundle</span>
            </button>
            <button
              type="button"
              onClick={() => setSourceChoice('ai')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 transition ${
                sourceChoice === 'ai'
                  ? 'bg-white text-[#0d1117]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Plus className="h-3.5 w-3.5 shrink-0" />
              <span>
                AI Fresh Exam
                <span className="hidden sm:inline"> (Full 4P + 3P)</span>
              </span>
            </button>
          </div>

          {sourceChoice === 'starter' ? (
            <div className="mt-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-slate-300">
                  Pilih Paket Simulasi ({starterBundles.length} Bundles):
                </p>
                <span className="text-[11px] text-slate-400">
                  #1–#15 Shared Bank · #16–#20 Exclusive Unseen · #21 Official Material
                </span>
              </div>
              <div className="grid max-h-72 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
                {starterBundles.map((b) => (
                  <button
                    key={b.index}
                    type="button"
                    onClick={() => setStarterIndex(b.index)}
                    className={`rounded-2xl border p-3.5 text-left text-xs transition ${
                      starterIndex === b.index
                        ? 'border-[#d4a574] bg-[#d4a574]/12'
                        : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-white">
                        {b.isOfficial ? 'Official Mock' : `Mock Bundle #${b.index + 1}`}
                      </p>
                      {b.isExclusive && (
                        <span className="rounded-full bg-[#8f74c2]/20 px-2 py-0.5 text-[10px] font-semibold text-[#b59ce6]">
                          Exclusive · Unseen
                        </span>
                      )}
                      {b.isOfficial && (
                        <span className="rounded-full bg-[#d4a574]/20 px-2 py-0.5 text-[10px] font-semibold text-[#d4a574]">
                          Cambridge Sample
                        </span>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] text-slate-400">
                      {b.listening.title.replace(/^(Set \d+|Exclusive Mock [A-E]) · /, '')} +{' '}
                      {b.reading.title.replace(/^(Set \d+|Exclusive Mock [A-E]) · /, '')}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="ios-glass-soft mt-4 space-y-2 rounded-2xl p-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-white">
                  Tema Besar Ujian (Opsional)
                </span>
                <input
                  type="text"
                  value={topicHint}
                  onChange={(e) => setTopicHint(e.target.value)}
                  placeholder="Kosongkan untuk campuran topik resmi IELTS"
                  className="w-full rounded-xl border border-white/15 bg-black/25 px-3.5 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-[#d4a574]"
                />
              </label>
              <p className="text-[11px] text-slate-400">
                Membuat soal penuh: 4 part Listening, 3 passage Reading, Writing Task 1–2, dan Speaking Part 1–3.
              </p>
            </div>
          )}

          {!isAIReady(settings) && (
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#d4a574]/40 bg-[#d4a574]/10 p-3.5 text-xs text-slate-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#d4a574]" />
              <span>
                AI belum aktif. Kamu tetap bisa mulai memakai Starter Bundle, dan Writing/Speaking punya opsi lanjut tanpa koreksi AI (atau aktifkan di Settings).
              </span>
            </div>
          )}

          {genError && (
            <p className="mt-3 rounded-xl bg-rose-500/15 px-3.5 py-2 text-xs text-rose-300">
              {genError}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={onExit}
              className="rounded-2xl bg-white/10 px-4 py-2.5 text-xs font-medium text-slate-200 hover:bg-white/20"
            >
              Kembali ke Dashboard
            </button>
            <button
              type="button"
              disabled={generating}
              onClick={sourceChoice === 'starter' ? startStarterMock : startAiFreshMock}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#d4a574] px-6 py-3 text-xs font-semibold text-[#0c0f14] transition hover:brightness-110 disabled:opacity-60 sm:text-sm"
            >
              <Play className="h-4 w-4 fill-current" />
              {sourceChoice === 'starter'
                ? 'Mulai Full Mock Sekarang'
                : 'Generate AI Full Mock & Mulai'}
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="space-y-4">
      <div className="ios-glass flex flex-wrap items-center justify-between gap-3 rounded-3xl px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          {(['listening', 'reading', 'writing', 'speaking'] as const).map((s, idx) => (
            <span
              key={s}
              className={`rounded-full px-3 py-1 capitalize ${
                stage === s
                  ? 'bg-[#d4a373] text-[#0d1117]'
                  : results[s]
                    ? 'bg-[#68a37d]/25 text-[#9ae6b4]'
                    : 'bg-white/5 text-slate-400'
              }`}
            >
              {idx + 1}. {s}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="ios-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs text-[#d4a373]">
            <Clock className="h-3.5 w-3.5" />
            {formatDuration(totalSeconds)}
          </span>
          <button
            type="button"
            onClick={onExit}
            className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200 hover:bg-white/20"
          >
            Exit Mock
          </button>
        </div>
      </div>

      {stage === 'listening' && (
        <ListeningModule
          settings={settings}
          mode={mode}
          onDataChanged={onDataChanged}
          fullMock
          initialTest={bundle.listening}
          onMockComplete={(b, s) => finishStage('listening', b, s)}
        />
      )}
      {stage === 'reading' && (
        <ReadingModule
          settings={settings}
          mode={mode}
          onDataChanged={onDataChanged}
          fullMock
          initialTest={bundle.reading}
          onMockComplete={(b, s) => finishStage('reading', b, s)}
        />
      )}
      {stage === 'writing' && (
        <WritingModule
          settings={settings}
          mode={mode}
          onDataChanged={onDataChanged}
          fullMock
          initialTest={bundle.writing}
          onMockComplete={(b, s) => finishStage('writing', b, s)}
        />
      )}
      {stage === 'speaking' && (
        <SpeakingModule
          settings={settings}
          mode={mode}
          onDataChanged={onDataChanged}
          fullMock
          initialTest={bundle.speaking}
          onMockComplete={(b, s) => finishStage('speaking', b, s)}
        />
      )}

      {stage === 'summary' && (
        <div className="ios-glass space-y-5 rounded-3xl p-6 text-center sm:p-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#d4a373]/20 text-[#d4a373]">
            <Award className="h-8 w-8" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-400">
              Full Mock Test Complete
            </p>
            <h2 className="mt-1 font-serif text-4xl font-semibold text-white">
              Overall Band {overallBand > 0 ? overallBand.toFixed(1) : '—'}
            </h2>
          </div>

          <div className="mx-auto grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {(['listening', 'reading', 'writing', 'speaking'] as const).map((mod) => (
              <div key={mod} className="ios-glass-soft rounded-2xl p-4">
                <p className="text-xs capitalize text-slate-400">{mod}</p>
                <p className="mt-1 text-2xl font-bold text-white">
                  {results[mod]?.band ? results[mod].band.toFixed(1) : '—'}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  {results[mod]?.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setResults({});
                setTotalSeconds(165 * 60);
                setStage('lobby');
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20"
            >
              <RotateCcw className="h-4 w-4" />
              Kembali ke Mock Lobby
            </button>
            <button
              type="button"
              onClick={onExit}
              className="rounded-2xl bg-[#d4a373] px-5 py-2.5 text-xs font-semibold text-[#0d1117] hover:brightness-110"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
