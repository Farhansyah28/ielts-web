'use client';

import { useEffect, useRef, useState } from 'react';
import {
  generateWritingTest,
  gradeWritingSubmission,
  isAIReady,
} from '@/lib/ai-client';
import { countWords, formatDuration, roundHalfBand } from '@/lib/ielts';
import { getStarterWriting, getStarterWritingSets } from '@/lib/starter-pack';
import {
  addAttemptRecord,
  addMistakeEntries,
  addVocabEntries,
  getCompletedTestMap,
  loadSavedTests,
  saveGeneratedTest,
} from '@/lib/storage';
import { AISettings, ExamMode, WritingFeedback, WritingTest } from '@/lib/types';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  PenTool,
} from 'lucide-react';
import { AILoadingOverlay } from './AILoadingOverlay';
import { ChartRenderer } from './ChartRenderer';
import { ExerciseLobby } from './ExerciseLobby';
import { TestReadyModal } from './TestReadyModal';

function getDraftKey(testId: string): string {
  return `ielts_writing_draft_${testId}`;
}

function loadWritingDraft(testId: string): { t1: string; t2: string } {
  if (typeof window === 'undefined') return { t1: '', t2: '' };
  try {
    const raw = window.localStorage.getItem(getDraftKey(testId));
    if (!raw) return { t1: '', t2: '' };
    const parsed = JSON.parse(raw) as { t1?: string; t2?: string };
    return { t1: parsed.t1 || '', t2: parsed.t2 || '' };
  } catch {
    return { t1: '', t2: '' };
  }
}

function saveWritingDraft(testId: string, t1: string, t2: string): void {
  if (typeof window === 'undefined') return;
  try {
    if (!t1.trim() && !t2.trim()) {
      window.localStorage.removeItem(getDraftKey(testId));
    } else {
      window.localStorage.setItem(getDraftKey(testId), JSON.stringify({ t1, t2 }));
    }
  } catch {
    // Ignore storage quota errors
  }
}

interface WritingModuleProps {
  settings: AISettings;
  mode: ExamMode;
  onModeChange?: (mode: ExamMode) => void;
  onDataChanged: () => void;
  fullMock?: boolean;
  initialTest?: WritingTest;
  onMockComplete?: (band: number, summary: string) => void;
}

export function WritingModule({
  settings,
  mode,
  onModeChange,
  onDataChanged,
  fullMock = false,
  initialTest,
  onMockComplete,
}: WritingModuleProps) {
  const [customTest, setCustomTest] = useState<WritingTest | null>(initialTest ?? null);
  const [savedTests, setSavedTests] = useState<WritingTest[]>([]);
  const [completedMap, setCompletedMap] = useState<
    Record<string, { attempts: number; bestBand: number }>
  >({});
  const [inLobby, setInLobby] = useState(!fullMock);
  const [readyToStart, setReadyToStart] = useState(false);
  const test =
    customTest && customTest.mode === mode
      ? customTest
      : getStarterWriting(mode);
  const [activeTask, setActiveTask] = useState<1 | 2>(1);
  const [task1Text, setTask1Text] = useState('');
  const [task2Text, setTask2Text] = useState('');
  const [strictSpelling, setStrictSpelling] = useState(true);
  const [gradedSnapshot, setGradedSnapshot] = useState('');
  const [topicHint, setTopicHint] = useState('');
  const [loadingGen, setLoadingGen] = useState(false);
  const [loadingGrade, setLoadingGrade] = useState(false);
  const [feedback, setFeedback] = useState<WritingFeedback | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(60 * 60);
  const feedbackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setSavedTests(
        loadSavedTests<WritingTest>('writing').filter((t) => t.mode === mode)
      );
      setCompletedMap(getCompletedTestMap());
      const draft = loadWritingDraft(test.id);
      setTask1Text(draft.t1);
      setTask2Text(draft.t2);
    }, 0);
    return () => window.clearTimeout(id);
  }, [mode, test.id]);

  useEffect(() => {
    if (inLobby || !readyToStart || feedback) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [inLobby, readyToStart, feedback, test.id]);

  useEffect(() => {
    if (!feedback) return;
    const id = window.requestAnimationFrame(() => {
      feedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(id);
  }, [feedback]);

  const w1 = countWords(task1Text);
  const w2 = countWords(task2Text);

  const handleGenerate = async () => {
    setErrorMsg('');
    setLoadingGen(true);
    try {
      const next = await generateWritingTest(
        settings,
        mode,
        topicHint.trim() || undefined
      );
      setSavedTests(
        saveGeneratedTest('writing', next).filter((t) => t.mode === mode)
      );
      setCustomTest(next);
      setActiveTask(1);
      setTask1Text('');
      setTask2Text('');
      setGradedSnapshot('');
      setFeedback(null);
      setSecondsLeft(60 * 60);
      setReadyToStart(false);
      setInLobby(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal generate soal Writing.');
    } finally {
      setLoadingGen(false);
    }
  };

  const currentSnapshot = `${task1Text}::${task2Text}`;
  const isAlreadyGradedUnchanged = Boolean(feedback && gradedSnapshot === currentSnapshot);

  const handleSaveWithoutAI = () => {
    setErrorMsg('');
    if (!task1Text.trim() && !task2Text.trim()) {
      setErrorMsg('Isi minimal Task 1 atau Task 2 terlebih dahulu.');
      return;
    }
    const summary = `Self-practice (T1 ${w1}w · T2 ${w2}w)`;
    if (fullMock && onMockComplete) {
      saveWritingDraft(test.id, '', '');
      onMockComplete(0, summary);
      return;
    }
    addAttemptRecord({
      testId: test.id,
      module: 'writing',
      mode,
      title: test.title,
      band: 0,
      summary,
      reviewText: `Disimpan tanpa penilaian AI.\n\nTask 1 (${w1} words):\n${task1Text.trim() || '(Empty)'}\n\nTask 2 (${w2} words):\n${task2Text.trim() || '(Empty)'}`,
    });
    setCompletedMap(getCompletedTestMap());
    saveWritingDraft(test.id, '', '');
    onDataChanged();
    setInLobby(true);
  };

  const handleGrade = async () => {
    setErrorMsg('');
    const hasT1 = task1Text.trim().length > 0;
    const hasT2 = task2Text.trim().length > 0;
    if (!hasT1 && !hasT2) {
      setErrorMsg('Isi minimal Task 1 atau Task 2 sebelum dikoreksi.');
      return;
    }
    if (isAlreadyGradedUnchanged) return;

    if (!fullMock && (!hasT1 || !hasT2)) {
      const emptyLabel = !hasT1 ? 'Task 1' : 'Task 2';
      if (!window.confirm(`${emptyLabel} masih kosong. Tetap nilai dengan AI sekarang?`)) {
        return;
      }
    } else if (!fullMock && (w1 < test.task1.minWords || w2 < test.task2.minWords)) {
      if (
        !window.confirm(
          `Jumlah kata masih di bawah target (T1: ${w1}/${test.task1.minWords}, T2: ${w2}/${test.task2.minWords}). Tetap nilai sekarang?`
        )
      ) {
        return;
      }
    }

    setLoadingGrade(true);
    try {
      const rawResult = await gradeWritingSubmission(settings, test, task1Text, task2Text);
      // Enforce official IELTS Writing weighting (Task 2 = 2x Task 1) when both are written.
      const computedOverall =
        hasT1 && hasT2
          ? roundHalfBand((rawResult.task1Band + rawResult.task2Band * 2) / 3)
          : hasT2
            ? roundHalfBand(rawResult.task2Band)
            : roundHalfBand(rawResult.task1Band);
      const result: WritingFeedback = { ...rawResult, overallBand: computedOverall };
      setFeedback(result);
      setGradedSnapshot(currentSnapshot);
      saveWritingDraft(test.id, '', '');

      const summary = `T1 ${result.task1Band.toFixed(1)} · T2 ${result.task2Band.toFixed(1)}`;
      if (!onMockComplete) {
        addAttemptRecord({
          testId: test.id,
          module: 'writing',
          mode,
          title: test.title,
          band: result.overallBand,
          summary,
          reviewText: `Task 1: ${result.task1Feedback}\n\nTask 2: ${result.task2Feedback}\n\nBand 8+ Rewrite:\n${result.band8Rewrite}`,
        });
        setCompletedMap(getCompletedTestMap());
      }
      if (result.vocabulary?.length) {
        addVocabEntries(
          result.vocabulary.map((v) => ({ ...v, sourceModule: 'writing' }))
        );
      }
      if (result.mistakes?.length) {
        addMistakeEntries(
          result.mistakes.map((m) => ({ ...m, sourceModule: 'writing' }))
        );
      }
      onDataChanged();

      if (onMockComplete) {
        onMockComplete(result.overallBand, summary);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menilai Writing.');
    } finally {
      setLoadingGrade(false);
    }
  };

  if (inLobby && !fullMock) {
    const starters = getStarterWritingSets(mode);
    const allSets = [...starters, ...savedTests];
    return (
      <>
        <AILoadingOverlay
          visible={loadingGen}
          taskLabel="Preparing Writing Task 1 & Task 2 prompts..."
        />
        <ExerciseLobby
        module="writing"
        title="Writing Practice"
        description="Pilih Academic (Task 1 Grafik/Diagram) atau General Training (Task 1 Surat), lalu pilih prompt latihan. Timer 60 menit baru mulai setelah kamu masuk ruang tulis."
        durationLabel="60 min (T1 + T2)"
        mode={mode}
        showModeSwitch
        onModeChange={(nextMode) => {
          setCustomTest(null);
          onModeChange?.(nextMode);
        }}
        items={[
          ...starters.map((s) => ({
            id: s.id,
            title: s.title,
            subtitle: s.task2.essayType,
            badge: s.isOfficialSample
              ? `Official · ${s.task1.chart ? s.task1.chart.kind.toUpperCase() : s.task1.letterTone || 'letter'} + ${s.task2.essayType}`
              : s.task1.chart
                ? `${s.task1.chart.kind.toUpperCase()} + ${s.task2.essayType}`
                : `${s.task1.letterTone || 'letter'} + ${s.task2.essayType}`,
            bestBand: completedMap[s.id]?.bestBand,
            attempts: completedMap[s.id]?.attempts,
          })),
          ...savedTests.map((s) => ({
            id: s.id,
            title: s.title,
            subtitle: s.task2.essayType,
            badge: `AI · ${s.task2.essayType}`,
            isSavedAI: true,
            bestBand: completedMap[s.id]?.bestBand,
            attempts: completedMap[s.id]?.attempts,
          })),
        ]}
        selectedId={test.id}
        onSelectItem={(id) => {
          const hit = allSets.find((item) => item.id === id);
          if (hit) setCustomTest(hit);
        }}
        onStartSelected={() => {
          const draft = loadWritingDraft(test.id);
          setActiveTask(1);
          setTask1Text(draft.t1);
          setTask2Text(draft.t2);
          setGradedSnapshot('');
          setFeedback(null);
          setSecondsLeft(60 * 60);
          setReadyToStart(false);
          setInLobby(false);
        }}
        topicHint={topicHint}
        onTopicHintChange={setTopicHint}
        onGenerateAndStart={handleGenerate}
        loadingGen={loadingGen}
        errorMsg={errorMsg}
      />
      </>
    );
  }

  return (
    <div className="space-y-4">
      <AILoadingOverlay
        visible={loadingGrade}
        taskLabel="Evaluating your Task 1 & Task 2 essays..."
      />
      <TestReadyModal
        visible={!readyToStart && !feedback}
        moduleLabel={`${mode === 'academic' ? 'Academic' : 'General Training'} Writing`}
        title={test.title}
        durationLabel="60 min"
        rules={[
          `Task 1: minimal ${test.task1.minWords} kata (rekomendasi 20 menit).`,
          `Task 2: minimal ${test.task2.minWords} kata (bobot 2× Task 1, rekomendasi 40 menit).`,
          'Draft otomatis tersimpan di browser selama latihan.',
        ]}
        onStart={() => setReadyToStart(true)}
        onBack={fullMock ? undefined : () => setInLobby(true)}
      />
      <div className="ios-glass rounded-3xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#9d7ce0]/20 text-[#cbb6f8]">
              <PenTool className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400">
                {mode === 'academic' ? 'Academic' : 'General Training'} Writing
              </p>
              <h2 className="text-base font-semibold text-white sm:text-lg">
                {test.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!fullMock && (
              <button
                type="button"
                onClick={() => {
                  if (
                    !feedback &&
                    (task1Text.trim() || task2Text.trim()) &&
                    !window.confirm('Keluar ke Lobby? Draft tulisanmu tetap tersimpan untuk soal ini.')
                  ) {
                    return;
                  }
                  setInLobby(true);
                }}
                className="ios-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-slate-200 hover:bg-white/15"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Ganti Soal
              </button>
            )}
            <span className="ios-pill rounded-full px-3 py-1 font-mono text-xs text-[#d4a373]">
              {formatDuration(secondsLeft)}
            </span>
            {feedback && (
              <span className="rounded-full bg-[#68a37d]/20 px-3 py-1 text-xs font-semibold text-[#9ae6b4]">
                Overall Band {feedback.overallBand.toFixed(1)}
              </span>
            )}
          </div>
        </div>

        {errorMsg && (
          <p className="mt-2.5 rounded-xl bg-rose-500/15 px-3 py-2 text-xs text-rose-300">
            {errorMsg}
          </p>
        )}
      </div>

      {/* Task Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTask(1)}
            className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-semibold transition ${
              activeTask === 1
                ? 'bg-[#b59ce6] text-[#0d1117]'
                : 'ios-glass-soft text-slate-300 hover:bg-white/10'
            }`}
          >
            {w1 >= test.task1.minWords && <Check className="h-3.5 w-3.5" />}
            Task 1 · {mode === 'academic' ? 'Visual Report' : 'Letter'} ({w1}/{test.task1.minWords}w)
          </button>
          <button
            type="button"
            onClick={() => setActiveTask(2)}
            className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-semibold transition ${
              activeTask === 2
                ? 'bg-[#b59ce6] text-[#0d1117]'
                : 'ios-glass-soft text-slate-300 hover:bg-white/10'
            }`}
          >
            {w2 >= test.task2.minWords && <Check className="h-3.5 w-3.5" />}
            Task 2 · Essay ({w2}/{test.task2.minWords}w)
          </button>
        </div>

        <label className="ios-pill flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11px] text-slate-300">
          <input
            type="checkbox"
            checked={strictSpelling}
            onChange={(e) => setStrictSpelling(e.target.checked)}
            className="accent-[#b59ce6]"
          />
          Exam Spellcheck Off
        </label>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Prompt + Chart */}
        <div className="ios-glass space-y-4 rounded-3xl p-5 lg:sticky lg:top-6 lg:col-span-5 lg:self-start">
          {activeTask === 1 ? (
            <>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#d4a373]/20 px-3 py-1 text-xs font-semibold text-[#d4a373]">
                  Task 1 · Recommended 20 min
                </span>
                {test.task1.letterTone && (
                  <span className="text-xs capitalize text-slate-400">
                    Tone: {test.task1.letterTone}
                  </span>
                )}
              </div>
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-200">
                {test.task1.prompt}
              </p>
              {test.task1.chart && <ChartRenderer chart={test.task1.chart} />}
            </>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#9d7ce0]/20 px-3 py-1 text-xs font-semibold text-[#cbb6f8]">
                  Task 2 · Recommended 40 min
                </span>
                <span className="text-xs text-slate-400">{test.task2.essayType}</span>
              </div>
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-200">
                {test.task2.prompt}
              </p>
            </>
          )}
        </div>

        {/* Editor */}
        <div className="ios-glass flex flex-col rounded-3xl p-5 lg:col-span-7">
          <div className="mb-2 space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">
                Minimum words: {activeTask === 1 ? test.task1.minWords : test.task2.minWords}
              </span>
              <span
                className={`font-mono font-semibold ${
                  (activeTask === 1 ? w1 >= test.task1.minWords : w2 >= test.task2.minWords)
                    ? 'text-[#68a37d]'
                    : 'text-[#d4a373]'
                }`}
              >
                {activeTask === 1 ? w1 : w2} words
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full rounded-full transition-all ${
                  (activeTask === 1 ? w1 >= test.task1.minWords : w2 >= test.task2.minWords)
                    ? 'bg-[#68a37d]'
                    : 'bg-[#b59ce6]'
                }`}
                style={{
                  width: `${Math.min(
                    100,
                    Math.round(
                      ((activeTask === 1 ? w1 : w2) /
                        Math.max(1, activeTask === 1 ? test.task1.minWords : test.task2.minWords)) *
                        100
                    )
                  )}%`,
                }}
              />
            </div>
          </div>

          <textarea
            value={activeTask === 1 ? task1Text : task2Text}
            spellCheck={!strictSpelling}
            autoCorrect={strictSpelling ? 'off' : 'on'}
            autoCapitalize={strictSpelling ? 'off' : 'sentences'}
            onChange={(e) => {
              const val = e.target.value;
              if (activeTask === 1) {
                setTask1Text(val);
                saveWritingDraft(test.id, val, task2Text);
              } else {
                setTask2Text(val);
                saveWritingDraft(test.id, task1Text, val);
              }
            }}
            placeholder={
              activeTask === 1
                ? 'Write your Task 1 response here...'
                : 'Write your Task 2 essay here...'
            }
            rows={9}
            className="w-full flex-1 resize-y rounded-2xl border border-white/15 bg-black/25 p-4 text-sm leading-7 text-white placeholder-slate-500 outline-none focus:border-[#d4a373] lg:min-h-[340px]"
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-400">
              {isAIReady(settings)
                ? 'Koreksi 4 kriteria IELTS otomatis aktif'
                : 'Buka AI di Settings untuk koreksi otomatis'}
            </span>
            <div className="flex flex-wrap gap-2">
              {(!isAIReady(settings) || Boolean(errorMsg)) &&
                !feedback &&
                (task1Text.trim() || task2Text.trim()) && (
                  <button
                    type="button"
                    onClick={handleSaveWithoutAI}
                    className="rounded-2xl bg-white/10 px-4 py-2.5 text-xs font-medium text-slate-200 hover:bg-white/20"
                  >
                    {fullMock && onMockComplete
                      ? 'Skip AI Grade & Continue'
                      : 'Save Practice Without AI'}
                  </button>
                )}
              {activeTask === 1 && !fullMock ? (
                <>
                  <button
                    type="button"
                    disabled={loadingGrade || isAlreadyGradedUnchanged}
                    onClick={handleGrade}
                    className="rounded-2xl border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/10 disabled:opacity-50"
                  >
                    {isAlreadyGradedUnchanged ? 'Already Graded' : 'Grade Now'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTask(2)}
                    className="inline-flex items-center gap-1.5 rounded-2xl bg-[#b59ce6] px-5 py-2.5 text-xs font-semibold text-[#0d1117] transition hover:brightness-110 sm:text-sm"
                  >
                    Lanjut ke Task 2
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  disabled={loadingGrade || isAlreadyGradedUnchanged}
                  onClick={handleGrade}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#d4a373] px-5 py-2.5 text-xs font-semibold text-[#0d1117] transition hover:brightness-110 disabled:opacity-60 sm:text-sm"
                >
                  {loadingGrade ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4" />
                  )}
                  {loadingGrade
                    ? 'AI Grading Writing...'
                    : isAlreadyGradedUnchanged
                      ? 'Already Graded'
                      : feedback
                        ? 'Re-grade with AI'
                        : fullMock
                          ? 'Submit Writing & Continue'
                          : 'Grade Both Tasks with AI'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Feedback Panel */}
      {feedback && (
        <div ref={feedbackRef} className="ios-glass space-y-4 rounded-3xl p-5 sm:p-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            <div className="ios-glass-soft rounded-2xl p-3 text-center">
              <p className="text-[11px] text-slate-400">Overall</p>
              <p className="mt-1 text-2xl font-bold text-[#d4a373]">
                {feedback.overallBand.toFixed(1)}
              </p>
            </div>
            {[
              ['Task Response', feedback.criteria.taskResponse],
              ['Coherence', feedback.criteria.coherence],
              ['Lexical', feedback.criteria.lexical],
              ['Grammar', feedback.criteria.grammar],
            ].map(([label, val]) => (
              <div key={String(label)} className="ios-glass-soft rounded-2xl p-3 text-center">
                <p className="text-[11px] text-slate-400">{label}</p>
                <p className="mt-1 text-xl font-semibold text-white">
                  {Number(val).toFixed(1)}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="ios-glass-soft rounded-2xl p-4 text-xs leading-relaxed text-slate-200">
              <p className="mb-1.5 font-semibold text-[#68a37d]">Strengths</p>
              <ul className="list-disc space-y-1 pl-4">
                {feedback.strengths.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="ios-glass-soft rounded-2xl p-4 text-xs leading-relaxed text-slate-200">
              <p className="mb-1.5 font-semibold text-[#d4a373]">Priority Improvements</p>
              <ul className="list-disc space-y-1 pl-4">
                {feedback.improvements.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="ios-glass-soft rounded-2xl p-4 text-xs leading-relaxed text-slate-300">
              <p className="mb-1 font-semibold text-white">
                Task 1 Review (Band {feedback.task1Band.toFixed(1)})
              </p>
              <p>{feedback.task1Feedback}</p>
            </div>
            <div className="ios-glass-soft rounded-2xl p-4 text-xs leading-relaxed text-slate-300">
              <p className="mb-1 font-semibold text-white">
                Task 2 Review (Band {feedback.task2Band.toFixed(1)})
              </p>
              <p>{feedback.task2Feedback}</p>
            </div>
          </div>

          {feedback.band8Rewrite && (
            <div className="ios-glass-soft rounded-2xl border-[#9d7ce0]/35 p-4 text-xs leading-relaxed">
              <p className="mb-1 font-semibold text-[#cbb6f8]">
                Band 8.0+ Rewrite Suggestion
              </p>
              <p className="italic text-slate-200">{feedback.band8Rewrite}</p>
            </div>
          )}

          {feedback.mistakes?.length > 0 && (
            <div className="ios-glass-soft space-y-2 rounded-2xl p-4 text-xs">
              <p className="font-semibold text-rose-400">Sentence Corrections</p>
              <div className="space-y-2">
                {feedback.mistakes.map((m, idx) => (
                  <div key={idx} className="rounded-xl bg-black/20 p-2.5 leading-relaxed">
                    <p>
                      <span className="text-rose-400">{m.original}</span> →{' '}
                      <span className="font-medium text-[#68a37d]">{m.correction}</span>
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">{m.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {feedback.vocabulary?.length > 0 && (
            <div className="ios-glass-soft space-y-2 rounded-2xl p-4 text-xs">
              <p className="font-semibold text-[#d4a373]">Upgraded Vocabulary (Saved to Notebook)</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {feedback.vocabulary.map((v, idx) => (
                  <div key={idx} className="rounded-xl bg-black/20 p-2.5">
                    <p className="font-semibold text-white">
                      {v.word}{' '}
                      <span className="font-mono text-[10px] text-[#b59ce6]">({v.bandLevel})</span>
                    </p>
                    <p className="text-[11px] text-slate-300">{v.meaning}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
