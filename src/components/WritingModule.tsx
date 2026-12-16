'use client';

import { useEffect, useState } from 'react';
import {
  generateWritingTest,
  gradeWritingSubmission,
  isAIReady,
} from '@/lib/ai-client';
import { countWords, formatDuration } from '@/lib/ielts';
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
import { ArrowLeft, CheckCircle2, Loader2, PenTool } from 'lucide-react';
import { AILoadingOverlay } from './AILoadingOverlay';
import { ChartRenderer } from './ChartRenderer';
import { ExerciseLobby } from './ExerciseLobby';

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
  const test =
    customTest && customTest.mode === mode
      ? customTest
      : getStarterWriting(mode);
  const [activeTask, setActiveTask] = useState<1 | 2>(1);
  const [task1Text, setTask1Text] = useState('');
  const [task2Text, setTask2Text] = useState('');
  const [topicHint, setTopicHint] = useState('');
  const [loadingGen, setLoadingGen] = useState(false);
  const [loadingGrade, setLoadingGrade] = useState(false);
  const [feedback, setFeedback] = useState<WritingFeedback | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(60 * 60);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setSavedTests(
        loadSavedTests<WritingTest>('writing').filter((t) => t.mode === mode)
      );
      setCompletedMap(getCompletedTestMap());
    }, 0);
    return () => window.clearTimeout(id);
  }, [mode]);

  useEffect(() => {
    if (inLobby || feedback) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [inLobby, feedback, test.id]);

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
      setTask1Text('');
      setTask2Text('');
      setFeedback(null);
      setSecondsLeft(60 * 60);
      setInLobby(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal generate soal Writing.');
    } finally {
      setLoadingGen(false);
    }
  };

  const handleGrade = async () => {
    setErrorMsg('');
    if (!task1Text.trim() && !task2Text.trim()) {
      setErrorMsg('Isi minimal Task 1 atau Task 2 sebelum dikoreksi.');
      return;
    }
    setLoadingGrade(true);
    try {
      const result = await gradeWritingSubmission(settings, test, task1Text, task2Text);
      setFeedback(result);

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
            badge: s.task1.chart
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
          setActiveTask(1);
          setTask1Text('');
          setTask2Text('');
          setFeedback(null);
          setSecondsLeft(60 * 60);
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
                onClick={() => setInLobby(true)}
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
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTask(1)}
          className={`rounded-2xl px-4 py-2 text-xs font-semibold transition ${
            activeTask === 1
              ? 'bg-white text-[#0d1117]'
              : 'ios-glass-soft text-slate-300 hover:bg-white/10'
          }`}
        >
          Task 1 · {mode === 'academic' ? 'Visual Report' : 'Letter'} ({w1}/{test.task1.minWords}w)
        </button>
        <button
          type="button"
          onClick={() => setActiveTask(2)}
          className={`rounded-2xl px-4 py-2 text-xs font-semibold transition ${
            activeTask === 2
              ? 'bg-white text-[#0d1117]'
              : 'ios-glass-soft text-slate-300 hover:bg-white/10'
          }`}
        >
          Task 2 · Essay ({w2}/{test.task2.minWords}w)
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Prompt + Chart */}
        <div className="ios-glass space-y-4 rounded-3xl p-5 lg:col-span-5">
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
          <div className="mb-2.5 flex items-center justify-between text-xs">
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

          <textarea
            value={activeTask === 1 ? task1Text : task2Text}
            onChange={(e) =>
              activeTask === 1
                ? setTask1Text(e.target.value)
                : setTask2Text(e.target.value)
            }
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
              {fullMock && !isAIReady(settings) && onMockComplete && (
                <button
                  type="button"
                  onClick={() => onMockComplete(0, `Offline draft (${w1}w + ${w2}w)`)}
                  className="rounded-2xl bg-white/10 px-4 py-2.5 text-xs font-medium text-slate-200 hover:bg-white/20"
                >
                  Skip AI Grade & Continue
                </button>
              )}
              <button
                type="button"
                disabled={loadingGrade}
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
                  : fullMock
                    ? 'Submit Writing & Continue'
                    : 'Grade Both Tasks with AI'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Feedback Panel */}
      {feedback && (
        <div className="ios-glass space-y-4 rounded-3xl p-5 sm:p-6">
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
        </div>
      )}
    </div>
  );
}
