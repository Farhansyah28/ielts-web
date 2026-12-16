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
import { STARTER_LISTENING, STARTER_LISTENING_SETS } from '@/lib/starter-pack';
import {
  addAttemptRecord,
  addMistakeEntries,
  addVocabEntries,
  getCompletedTestMap,
  loadSavedTests,
  recordQuestionStats,
  saveGeneratedTest,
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
  Headphones,
  Play,
  Square,
  Volume2,
} from 'lucide-react';
import { AILoadingOverlay } from './AILoadingOverlay';
import { ExerciseLobby } from './ExerciseLobby';
import { ObjectiveQuestions } from './ObjectiveQuestions';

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
  const [aiExplanations, setAiExplanations] = useState<Record<number, ObjectiveExplanation>>({});
  const [errorMsg, setErrorMsg] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(fullMock ? 30 * 60 : 15 * 60);

  const stopQueueRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setSavedTests(loadSavedTests<ListeningTest>('listening'));
      setCompletedMap(getCompletedTestMap());
    }, 0);
    return () => {
      window.clearTimeout(id);
      stopQueueRef.current?.();
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    if (inLobby || submitted || loadingReview) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [inLobby, submitted, loadingReview, test.id]);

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

  const handlePlayPart = (partIdx: number) => {
    unlockSpeech();
    const part = test.parts[partIdx];
    if (!part) return;
    if (examStrictPlayOnce && playedParts[partIdx]) return;

    stopQueueRef.current?.();
    setPlayingPart(partIdx);
    setPlayedParts((prev) => ({ ...prev, [partIdx]: true }));

    const speakerMap = new Map(part.speakers.map((s) => [s.name, s]));
    const items = part.script.map((line, lineIdx) => {
      const sp = speakerMap.get(line.speaker);
      return {
        text: line.text,
        accent: sp?.accent || settings.preferredAccent,
        gender: sp?.gender || 'female',
        rate: settings.speakingSpeed,
        onStart: () => setActiveLineIdx(lineIdx),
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
    setPlayingPart(null);
    setActiveLineIdx(null);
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
      setSubmitted(false);
      setPlayedParts({});
      setShowTranscript(false);
      setAiExplanations({});
      setSecondsLeft(fullMock ? 30 * 60 : 15 * 60);
      setInLobby(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal generate Listening.');
    } finally {
      setLoadingGen(false);
    }
  };

  const handleSubmit = async () => {
    if (loadingReview || submitted) return;
    handleStopAudio();

    const isOnline = typeof navigator === 'undefined' || navigator.onLine;
    if (
      test.isAiGenerated &&
      isAIReady(settings) &&
      isOnline &&
      scoreInfo.correct < scoreInfo.total
    ) {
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
      } catch {
        // Objective scoring still applies if AI request fails
      } finally {
        setLoadingReview(false);
      }
    }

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

  if (inLobby && !fullMock) {
    const allSets = [...STARTER_LISTENING_SETS, ...savedTests];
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
          ...STARTER_LISTENING_SETS.map((s) => ({
            id: s.id,
            title: s.title,
            subtitle: s.topic,
            badge: `${s.parts.reduce((sum, p) => sum + p.questions.length, 0)} Qs · ${s.parts.length} Parts`,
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
          setActivePartIdx(0);
          setAnswers({});
          setSubmitted(false);
          setPlayedParts({});
          setShowTranscript(false);
          setAiExplanations({});
          setSecondsLeft(15 * 60);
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
      <div className="flex flex-wrap gap-2">
        {test.parts.map((part, idx) => (
          <button
            key={part.partNumber}
            type="button"
            onClick={() => setActivePartIdx(idx)}
            className={`rounded-2xl px-4 py-2 text-xs font-semibold transition ${
              idx === activePartIdx
                ? 'bg-white text-[#0d1117]'
                : 'ios-glass-soft text-slate-300 hover:bg-white/10'
            }`}
          >
            Part {part.partNumber} ({part.questions.length} Qs)
          </button>
        ))}
      </div>

      {/* Audio Deck + Questions */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="ios-glass rounded-3xl p-5 lg:col-span-5">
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
            <p className="mt-2.5 text-[11px] text-slate-400">
              Tip: Klik tombol Play langsung untuk mengaktifkan suara di Safari iPhone/iPad.
            </p>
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
            <div className="mt-3 max-h-72 space-y-2 overflow-y-auto rounded-2xl border border-white/10 bg-black/30 p-3 text-xs leading-relaxed">
              {currentPart.script.map((line, idx) => (
                <p
                  key={idx}
                  className={`rounded-lg px-2 py-1 transition ${
                    playingPart === activePartIdx && activeLineIdx === idx
                      ? 'bg-[#d4a373]/20 text-white'
                      : 'text-slate-300'
                  }`}
                >
                  <span className="font-semibold text-[#d4a373]">{line.speaker}: </span>
                  {line.text}
                </p>
              ))}
            </div>
          )}
        </div>

        <div className="ios-glass rounded-3xl p-5 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">
              Questions (Part {currentPart.partNumber})
            </h3>
          </div>

          <ObjectiveQuestions
            questions={currentPart.questions}
            answers={answers}
            onChange={(qId, val) => setAnswers((prev) => ({ ...prev, [qId]: val }))}
            submitted={submitted}
            aiExplanations={aiExplanations}
          />

          {!submitted && (
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                disabled={loadingReview}
                onClick={handleSubmit}
                className="rounded-2xl bg-[#d4a373] px-5 py-2.5 text-xs font-semibold text-[#0d1117] transition hover:brightness-110 disabled:opacity-60 sm:text-sm"
              >
                {loadingReview
                  ? 'Analyzing...'
                  : fullMock
                    ? 'Submit Listening & Next Section'
                    : 'Check & Explain Answers'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
