'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  generateListeningTest,
  isAIReady,
  reviewObjectiveMistakes,
} from '@/lib/ai-client';
import {
  formatDuration,
  isObjectiveAnswerCorrect,
  rawScoreToBand,
} from '@/lib/ielts';
import { playSpeechQueue, stopSpeaking, unlockSpeech } from '@/lib/speech';
import { STARTER_LISTENING, ALL_LISTENING_SETS } from '@/lib/starter-pack';
import {
  addAttemptRecord,
  addMistakeEntries,
  addVocabEntries,
  getCompletedTestMap,
  loadModuleDraft,
  loadSavedTests,
  recordQuestionStats,
  saveGeneratedTest,
  saveModuleDraft,
} from '@/lib/storage';
import {
  AISettings,
  ExamMode,
  ListeningPart,
  ListeningTest,
  ObjectiveExplanation,
} from '@/lib/types';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Headphones,
  Loader2,
  Play,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import { AILoadingOverlay } from './AILoadingOverlay';
import { ExerciseLobby } from './ExerciseLobby';
import { ObjectiveQuestions } from './ObjectiveQuestions';
import { ScratchpadDrawer } from './ScratchpadDrawer';
import { TestReadyModal } from './TestReadyModal';

interface ListeningModuleProps {
  settings: AISettings;
  mode: ExamMode;
  onDataChanged: () => void;
  fullMock?: boolean;
  initialTest?: ListeningTest;
  onMockComplete?: (band: number, summary: string) => void;
}

export function ListeningModule({
  settings,
  mode,
  onDataChanged,
  fullMock = false,
  initialTest,
  onMockComplete,
}: ListeningModuleProps) {
  const [test, setTest] = useState<ListeningTest>(initialTest ?? STARTER_LISTENING);
  const [savedTests, setSavedTests] = useState<ListeningTest[]>([]);
  const [completedMap, setCompletedMap] = useState<
    Record<string, { attempts: number; bestBand: number }>
  >({});
  const [inLobby, setInLobby] = useState(!fullMock);
  const [readyToStart, setReadyToStart] = useState(false);
  const [activePartIdx, setActivePartIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [playingPart, setPlayingPart] = useState<number | null>(null);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [playedParts, setPlayedParts] = useState<Record<number, boolean>>({});
  const [examStrictPlayOnce, setExamStrictPlayOnce] = useState(fullMock);
  const [showTranscript, setShowTranscript] = useState(false);
  const [topicHint, setTopicHint] = useState('');
  const [loadingGen, setLoadingGen] = useState(false);
  const [loadingReview, setLoadingReview] = useState(false);
  const [aiExplained, setAiExplained] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(settings.speakingSpeed || 1);
  const [aiExplanations, setAiExplanations] = useState<Record<number, ObjectiveExplanation>>({});
  const [errorMsg, setErrorMsg] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(fullMock ? 30 * 60 : 15 * 60);

  const stopQueueRef = useRef<(() => void) | null>(null);
  const officialAudioRef = useRef<HTMLAudioElement | null>(null);
  const questionsTopRef = useRef<HTMLDivElement | null>(null);

  const stopOfficialAudio = () => {
    const el = officialAudioRef.current;
    if (el) {
      el.pause();
      el.onended = null;
      el.onerror = null;
      officialAudioRef.current = null;
    }
  };

  useEffect(() => {
    const id = window.setTimeout(() => {
      setSavedTests(loadSavedTests<ListeningTest>('listening'));
      setCompletedMap(getCompletedTestMap());
    }, 0);
    return () => {
      window.clearTimeout(id);
      stopQueueRef.current?.();
      stopSpeaking();
      stopOfficialAudio();
    };
  }, []);

  useEffect(() => {
    const el = officialAudioRef.current;
    if (el) el.playbackRate = playbackSpeed;
  }, [playbackSpeed]);

  useEffect(() => {
    if (inLobby || !readyToStart || submitted || loadingReview) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [inLobby, readyToStart, submitted, loadingReview, test.id]);

  const currentPart: ListeningPart = test.parts[activePartIdx] || test.parts[0];
  const allQuestions = useMemo(
    () => test.parts.flatMap((p) => p.questions),
    [test]
  );

  const scoreInfo = useMemo(() => {
    const correct = allQuestions.filter((q) =>
      isObjectiveAnswerCorrect(q, answers[q.id])
    ).length;
    const band = rawScoreToBand(correct, allQuestions.length, 'listening', mode);
    return { correct, total: allQuestions.length, band };
  }, [allQuestions, answers, mode]);

  const handlePlayPart = (partIdx: number, startLine = 0) => {
    unlockSpeech();
    const part = test.parts[partIdx];
    if (!part) return;
    if (startLine === 0 && examStrictPlayOnce && playedParts[partIdx] && !submitted) return;

    stopQueueRef.current?.();
    stopOfficialAudio();
    setPlayingPart(partIdx);
    setPlayedParts((prev) => ({ ...prev, [partIdx]: true }));

    if (part.audioUrl) {
      const audio = new Audio(part.audioUrl);
      audio.playbackRate = playbackSpeed;
      officialAudioRef.current = audio;
      audio.onended = () => {
        setPlayingPart(null);
        setActiveLineIdx(null);
        officialAudioRef.current = null;
      };
      audio.onerror = () => {
        setPlayingPart(null);
        setActiveLineIdx(null);
        officialAudioRef.current = null;
      };
      void audio.play().catch(() => {
        setPlayingPart(null);
        officialAudioRef.current = null;
      });
      return;
    }

    const speakerMap = new Map(part.speakers.map((s) => [s.name, s]));
    const items = part.script.slice(startLine).map((line, offset) => {
      const sp = speakerMap.get(line.speaker);
      return {
        text: line.text,
        accent: sp?.accent || settings.preferredAccent,
        gender: sp?.gender || 'female',
        rate: playbackSpeed,
        onStart: () => setActiveLineIdx(startLine + offset),
      };
    });

    stopQueueRef.current = playSpeechQueue(items, {
      onDone: () => {
        setPlayingPart(null);
        setActiveLineIdx(null);
      },
      onError: () => {
        setPlayingPart(null);
        setActiveLineIdx(null);
      },
    });
  };

  const handleStopAudio = () => {
    stopQueueRef.current?.();
    stopSpeaking();
    stopOfficialAudio();
    setPlayingPart(null);
    setActiveLineIdx(null);
  };

  const switchPart = (idx: number) => {
    if (idx === activePartIdx) return;
    handleStopAudio();
    setActivePartIdx(idx);
    if (!submitted && !fullMock) {
      saveModuleDraft('listening', test.id, { answers, activePartIdx: idx });
    }
    window.requestAnimationFrame(() => {
      questionsTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleGenerate = async () => {
    setErrorMsg('');
    setLoadingGen(true);
    handleStopAudio();
    try {
      const next = await generateListeningTest(settings, {
        fullMock,
        topicHint: topicHint.trim() || undefined,
      });
      setSavedTests(saveGeneratedTest('listening', next));
      setTest(next);
      setActivePartIdx(0);
      setAnswers({});
      saveModuleDraft('listening', next.id, null);
      setSubmitted(false);
      setPlayedParts({});
      setShowTranscript(false);
      setAiExplained(false);
      setAiExplanations({});
      setSecondsLeft(fullMock ? 30 * 60 : 15 * 60);
      setReadyToStart(false);
      setInLobby(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal generate Listening.');
    } finally {
      setLoadingGen(false);
    }
  };

  const totalAnswered = useMemo(
    () => allQuestions.filter((q) => Boolean((answers[q.id] || '').trim())).length,
    [allQuestions, answers]
  );

  const handleSubmit = async () => {
    if (loadingReview || submitted) return;
    const unanswered = allQuestions.length - totalAnswered;
    if (
      !fullMock &&
      unanswered > 0 &&
      !window.confirm(`Masih ada ${unanswered} soal belum dijawab. Tetap periksa sekarang?`)
    ) {
      return;
    }
    handleStopAudio();
    setErrorMsg('');
    saveModuleDraft('listening', test.id, null);

    recordQuestionStats(
      allQuestions.map((q) => ({
        type: q.type,
        isCorrect: isObjectiveAnswerCorrect(q, answers[q.id]),
      }))
    );

    const summary = `${scoreInfo.correct}/${scoreInfo.total} correct`;
    if (!onMockComplete) {
      const wrongSummary = allQuestions
        .filter((q) => !isObjectiveAnswerCorrect(q, answers[q.id]))
        .map(
          (q) =>
            `Q${q.number}: jawaban kamu "${answers[q.id] || '(kosong)'}", kunci "${q.answer}". ${q.explanation || ''}`
        )
        .join('\n');
      addAttemptRecord({
        testId: test.id,
        module: 'listening',
        mode,
        title: test.title,
        band: scoreInfo.band,
        rawScore: summary,
        summary,
        reviewText: wrongSummary || 'Semua jawaban benar (100%).',
      });
      setCompletedMap(getCompletedTestMap());
    }
    onDataChanged();
    setShowTranscript(true);
    setSubmitted(true);

    if (onMockComplete) {
      onMockComplete(scoreInfo.band, summary);
    }
  };

  const handleExplainWithAI = async () => {
    if (loadingReview || aiExplained) return;
    if (!isAIReady(settings)) {
      setErrorMsg('AI belum aktif. Buka Settings untuk masukkan Passcode atau API Key.');
      return;
    }
    setErrorMsg('');
    setLoadingReview(true);
    try {
      const scriptDump = test.parts
        .map(
          (p) =>
            `=== ${p.title} ===\n` +
            p.script.map((l) => `${l.speaker}: ${l.text}`).join('\n')
        )
        .join('\n\n');
      const review = await reviewObjectiveMistakes(
        settings,
        'listening',
        scriptDump,
        allQuestions.map((q) => ({
          question: q,
          userAnswer: answers[q.id] || '',
          isCorrect: isObjectiveAnswerCorrect(q, answers[q.id]),
        }))
      );
      const map: Record<number, ObjectiveExplanation> = {};
      for (const exp of review.explanations || []) {
        map[exp.questionNumber] = exp;
      }
      setAiExplanations(map);

      if (review.vocabulary?.length) {
        addVocabEntries(
          review.vocabulary.map((v) => ({ ...v, sourceModule: 'listening' }))
        );
      }
      if (review.mistakes?.length) {
        addMistakeEntries(
          review.mistakes.map((m) => ({ ...m, sourceModule: 'listening' }))
        );
      }
      setAiExplained(true);
      onDataChanged();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal memuat penjelasan AI.');
    } finally {
      setLoadingReview(false);
    }
  };

  if (inLobby && !fullMock) {
    const allSets = [...ALL_LISTENING_SETS, ...savedTests];
    return (
      <>
        <AILoadingOverlay
          visible={loadingGen}
          taskLabel="Crafting IELTS Listening script & questions..."
        />
        <ExerciseLobby
        module="listening"
        title="Listening Practice"
        description="Pilih paket soal bawaan atau buat skenario audio baru dengan AI. Timer baru berjalan setelah kamu menekan tombol mulai."
        durationLabel="15 min practice"
        mode={mode}
        items={[
          ...ALL_LISTENING_SETS.map((s) => ({
            id: s.id,
            title: s.title,
            subtitle: s.topic,
            badge: s.isOfficialSample
              ? `Official audio · ${s.parts.reduce((sum, p) => sum + p.questions.length, 0)} Qs`
              : `${s.parts.reduce((sum, p) => sum + p.questions.length, 0)} Qs · ${s.parts.length} Parts`,
            bestBand: completedMap[s.id]?.bestBand,
            attempts: completedMap[s.id]?.attempts,
          })),
          ...savedTests.map((s) => ({
            id: s.id,
            title: s.title,
            subtitle: s.topic,
            badge: `AI · ${s.parts.reduce((sum, p) => sum + p.questions.length, 0)} Qs`,
            isSavedAI: true,
            bestBand: completedMap[s.id]?.bestBand,
            attempts: completedMap[s.id]?.attempts,
          })),
        ]}
        selectedId={test.id}
        onSelectItem={(id) => {
          const hit = allSets.find((item) => item.id === id);
          if (hit) setTest(hit);
        }}
        onStartSelected={() => {
          handleStopAudio();
          const draft = loadModuleDraft<{
            answers: Record<string, string>;
            activePartIdx: number;
          }>('listening', test.id);
          setActivePartIdx(draft?.activePartIdx ?? 0);
          setAnswers(draft?.answers ?? {});
          setSubmitted(false);
          setPlayedParts({});
          setShowTranscript(false);
          setAiExplained(false);
          setAiExplanations({});
          setSecondsLeft(15 * 60);
          setReadyToStart(false);
          setInLobby(false);
        }}
        topicHint={topicHint}
        onTopicHintChange={setTopicHint}
        onGenerateAndStart={handleGenerate}
        loadingGen={loadingGen}
        errorMsg={errorMsg}
        extraControls={
          <label className="flex cursor-pointer items-center justify-between gap-3 text-xs text-slate-200">
            <span>
              <strong className="block text-white">Play-once exam mode</strong>
              <span className="text-[11px] text-slate-400">
                Audio hanya diputar 1x per part seperti tes IELTS asli.
              </span>
            </span>
            <input
              type="checkbox"
              checked={examStrictPlayOnce}
              onChange={(e) => setExamStrictPlayOnce(e.target.checked)}
              className="h-4 w-4 accent-[#d4a574]"
            />
          </label>
        }
      />
      </>
    );
  }

  return (
    <div className="space-y-4">
      <AILoadingOverlay
        visible={loadingReview}
        taskLabel="Checking answers & analyzing mistakes with AI..."
      />
      <TestReadyModal
        visible={!readyToStart && !submitted}
        moduleLabel="IELTS Listening"
        title={test.title}
        durationLabel={fullMock ? '30 min' : '15 min'}
        rules={[
          `${test.parts.length} Parts · ${allQuestions.length} soal total.`,
          examStrictPlayOnce
            ? 'Mode Play-once aktif: audio tiap Part hanya diputar 1x.'
            : 'Mode latihan: audio dapat diputar ulang & atur kecepatan.',
          'Tekan Play di Audio Deck untuk mengaktifkan suara di Safari.',
        ]}
        onStart={() => setReadyToStart(true)}
        onBack={
          fullMock
            ? undefined
            : () => {
                handleStopAudio();
                setInLobby(true);
              }
        }
      />
      {/* Top Control Bento Bar */}
      <div className="ios-glass rounded-3xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#60a5fa]/20 text-[#93c5fd]">
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400">
                IELTS Listening
              </p>
              <h2 className="text-base font-semibold text-white sm:text-lg">
                {test.title}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!fullMock && (
              <button
                type="button"
                onClick={() => {
                  handleStopAudio();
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
            <label className="ios-pill flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs text-slate-300">
              <input
                type="checkbox"
                checked={examStrictPlayOnce}
                onChange={(e) => setExamStrictPlayOnce(e.target.checked)}
                className="accent-[#d4a373]"
              />
              Play-once
            </label>
          </div>
        </div>

        {errorMsg && (
          <p className="mt-2.5 rounded-xl bg-rose-500/15 px-3 py-2 text-xs text-rose-300">
            {errorMsg}
          </p>
        )}
      </div>

      {/* Part Switcher */}
      <div ref={questionsTopRef} className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {test.parts.map((part, idx) => {
            const answeredCount = part.questions.filter((q) =>
              Boolean((answers[q.id] || '').trim())
            ).length;
            const allDone = answeredCount === part.questions.length;
            const isActive = idx === activePartIdx;
            return (
              <button
                key={part.partNumber}
                type="button"
                onClick={() => switchPart(idx)}
                className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-[#88b4e6] text-[#0d1117]'
                    : 'ios-glass-soft text-slate-300 hover:bg-white/10'
                }`}
              >
                {allDone && <Check className="h-3.5 w-3.5" />}
                <span>
                  Part {part.partNumber} · {answeredCount}/{part.questions.length}
                </span>
                {playedParts[idx] && <Volume2 className="h-3 w-3 opacity-75" />}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          Step {activePartIdx + 1}/{test.parts.length} · Total {totalAnswered}/{allQuestions.length} dijawab
        </span>
      </div>

      {/* Audio Deck + Questions */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="ios-glass rounded-3xl p-5 lg:sticky lg:top-6 lg:col-span-5 lg:self-start">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#9d7ce0]/20 px-3 py-1 text-xs font-medium text-[#cbb6f8]">
              {currentPart.title}
            </span>
            <span className="text-xs text-slate-400">
              {currentPart.speakers.map((s) => `${s.name} (${s.accent})`).join(' · ')}
            </span>
          </div>

          <p className="mb-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {currentPart.context}
          </p>

          <div className="ios-glass-soft mb-4 rounded-2xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {playingPart === activePartIdx ? (
                <button
                  type="button"
                  onClick={handleStopAudio}
                  className="inline-flex items-center gap-2 rounded-2xl bg-rose-500/80 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-rose-500"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  Stop Audio
                </button>
              ) : (
                <button
                  type="button"
                  disabled={examStrictPlayOnce && Boolean(playedParts[activePartIdx])}
                  onClick={() => handlePlayPart(activePartIdx)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#68a37d] px-4 py-2.5 text-xs font-semibold text-[#0d1117] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  {playedParts[activePartIdx]
                    ? examStrictPlayOnce
                      ? 'Already Played (Exam Mode)'
                      : 'Replay Audio'
                    : 'Play Part Audio'}
                </button>
              )}

              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Volume2 className="h-4 w-4 text-[#d4a373]" />
                {playingPart === activePartIdx && activeLineIdx !== null
                  ? `Line ${activeLineIdx + 1}/${currentPart.script.length}`
                  : 'Safari-safe TTS'}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-slate-400">Speed:</span>
                {[0.85, 1, 1.15].map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => setPlaybackSpeed(spd)}
                    className={`rounded-lg px-2 py-0.5 font-mono text-[11px] font-medium transition ${
                      Math.abs(playbackSpeed - spd) < 0.03
                        ? 'bg-[#88b4e6] text-[#0d1117]'
                        : 'bg-white/10 text-slate-300 hover:bg-white/15'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-400">
                Tap Play untuk aktifkan audio di Safari.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setShowTranscript((v) => !v)}
              className="text-xs font-medium text-[#d4a373] hover:underline"
            >
              {showTranscript ? 'Hide Transcript' : 'Show Transcript (Study Mode)'}
            </button>
            {submitted && (
              <span className="rounded-full bg-[#68a37d]/20 px-3 py-1 text-xs font-semibold text-[#9ae6b4]">
                Band {scoreInfo.band.toFixed(1)} · {scoreInfo.correct}/{scoreInfo.total}
              </span>
            )}
          </div>

          {showTranscript && (
            <div className="mt-3 max-h-72 space-y-1.5 overflow-y-auto rounded-2xl border border-white/10 bg-black/30 p-3 text-xs leading-relaxed">
              {currentPart.script.map((line, idx) => {
                const canJumpLine = !examStrictPlayOnce || submitted;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={!canJumpLine}
                    onClick={() => canJumpLine && handlePlayPart(activePartIdx, idx)}
                    className={`block w-full rounded-lg px-2 py-1 text-left transition ${
                      playingPart === activePartIdx && activeLineIdx === idx
                        ? 'bg-[#d4a373]/20 text-white'
                        : 'text-slate-300'
                    } ${canJumpLine ? 'hover:bg-white/10' : 'cursor-default'}`}
                  >
                    <span className="font-semibold text-[#d4a373]">{line.speaker}: </span>
                    {line.text}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="ios-glass rounded-3xl p-5 lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-white">
              Questions (Part {currentPart.partNumber})
            </h3>
            {submitted && (
              <span className="rounded-full bg-[#68a37d]/20 px-3 py-1 font-mono text-xs font-semibold text-[#9ae6b4]">
                Band {scoreInfo.band.toFixed(1)} · {scoreInfo.correct}/{scoreInfo.total}
              </span>
            )}
          </div>

          <ObjectiveQuestions
            questions={currentPart.questions}
            answers={answers}
            onChange={(qId, val) => {
              const next = { ...answers, [qId]: val };
              setAnswers(next);
              if (!submitted && !fullMock) {
                saveModuleDraft('listening', test.id, { answers: next, activePartIdx });
              }
            }}
            submitted={submitted}
            aiExplanations={aiExplanations}
          />

          {!submitted ? (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              {activePartIdx < test.parts.length - 1 ? (
                <>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="rounded-2xl border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/10"
                  >
                    Check Answers Now
                  </button>
                  <button
                    type="button"
                    onClick={() => switchPart(activePartIdx + 1)}
                    className="inline-flex items-center gap-1.5 rounded-2xl bg-[#88b4e6] px-5 py-2.5 text-xs font-semibold text-[#0d1117] transition hover:brightness-110 sm:text-sm"
                  >
                    Lanjut ke Part {test.parts[activePartIdx + 1].partNumber}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <div className="ml-auto">
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="rounded-2xl bg-[#d4a373] px-5 py-2.5 text-xs font-semibold text-[#0d1117] transition hover:brightness-110 sm:text-sm"
                  >
                    {fullMock ? 'Submit Listening & Next Section' : 'Check Answers (Instant)'}
                  </button>
                </div>
              )}
            </div>
          ) : (
            !fullMock &&
            scoreInfo.correct < scoreInfo.total &&
            !aiExplained && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                <span className="text-[11px] text-slate-400">
                  Model: {settings.graderModel || settings.generatorModel}
                </span>
                <button
                  type="button"
                  disabled={loadingReview}
                  onClick={handleExplainWithAI}
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-[#8f74c2]/45 bg-[#8f74c2]/15 px-4 py-2 text-xs font-semibold text-[#b59ce6] transition hover:bg-[#8f74c2]/25 disabled:opacity-50"
                >
                  {loadingReview ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" />
                  )}
                  {loadingReview
                    ? 'Analyzing Mistakes...'
                    : `Explain ${scoreInfo.total - scoreInfo.correct} Mistakes with AI`}
                </button>
              </div>
            )
          )}
        </div>
      </div>

      <ScratchpadDrawer testId={test.id} />
    </div>
  );
}
