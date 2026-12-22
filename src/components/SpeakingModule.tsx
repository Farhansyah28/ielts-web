'use client';

import { useEffect, useRef, useState } from 'react';
import {
  generateExaminerReply,
  generateSpeakingTest,
  gradeSpeakingSession,
  isAIReady,
} from '@/lib/ai-client';
import { formatDuration } from '@/lib/ielts';
import { evaluateSpeakingOffline } from '@/lib/offline-grader';
import {
  createSpeechRecognizer,
  isSpeechRecognitionSupported,
  pickSupportedAudioMime,
  playSpeechQueue,
  SpeechRecognitionLike,
  stopSpeaking,
  unlockSpeech,
} from '@/lib/speech';
import { STARTER_SPEAKING, STARTER_SPEAKING_SETS } from '@/lib/starter-pack';
import {
  addAttemptRecord,
  addMistakeEntries,
  addVocabEntries,
  getCompletedTestMap,
  loadModuleDraft,
  loadSavedTests,
  saveGeneratedTest,
  saveModuleDraft,
} from '@/lib/storage';
import {
  AISettings,
  ExamMode,
  SpeakingFeedback,
  SpeakingTest,
  SpeakingTurn,
} from '@/lib/types';
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Mic,
  MicOff,
  Send,
  Volume2,
} from 'lucide-react';
import { AILoadingOverlay } from './AILoadingOverlay';
import { ExerciseLobby } from './ExerciseLobby';

interface SpeakingModuleProps {
  settings: AISettings;
  mode: ExamMode;
  onDataChanged: () => void;
  fullMock?: boolean;
  initialTest?: SpeakingTest;
  onMockComplete?: (band: number, summary: string) => void;
}

export function SpeakingModule({
  settings,
  mode,
  onDataChanged,
  fullMock = false,
  initialTest,
  onMockComplete,
}: SpeakingModuleProps) {
  const [test, setTest] = useState<SpeakingTest>(initialTest ?? STARTER_SPEAKING);
  const [savedTests, setSavedTests] = useState<SpeakingTest[]>([]);
  const [completedMap, setCompletedMap] = useState<
    Record<string, { attempts: number; bestBand: number }>
  >({});
  const [inLobby, setInLobby] = useState(!fullMock);
  const [part, setPart] = useState<1 | 2 | 3>(1);
  const [qIndex, setQIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [turns, setTurns] = useState<SpeakingTurn[]>([]);
  const [draftAnswer, setDraftAnswer] = useState('');
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [micSupported, setMicSupported] = useState(true);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [prepLeft, setPrepLeft] = useState(0);
  const [speakLeft, setSpeakLeft] = useState(0);
  const [topicHint, setTopicHint] = useState('');
  const [loadingGen, setLoadingGen] = useState(false);
  const [loadingReply, setLoadingReply] = useState(false);
  const [loadingGrade, setLoadingGrade] = useState(false);
  const [usedOfflineGrader, setUsedOfflineGrader] = useState(false);
  const [feedback, setFeedback] = useState<SpeakingFeedback | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const recognizerRef = useRef<SpeechRecognitionLike | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const transcriptRef = useRef<HTMLDivElement | null>(null);
  const feedbackRef = useRef<HTMLDivElement | null>(null);
  const wantListeningRef = useRef(false);
  const draftRef = useRef('');

  useEffect(() => {
    const id = window.setTimeout(() => {
      setSavedTests(loadSavedTests<SpeakingTest>('speaking'));
      setCompletedMap(getCompletedTestMap());
      setMicSupported(isSpeechRecognitionSupported());
    }, 0);
    return () => {
      window.clearTimeout(id);
      recognizerRef.current?.stop();
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        recorderRef.current.stop();
      }
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    draftRef.current = draftAnswer;
  }, [draftAnswer]);

  useEffect(() => {
    if (!started || feedback || fullMock) return;
    saveModuleDraft('speaking', test.id, { turns, part, qIndex, draftAnswer });
  }, [started, feedback, fullMock, test.id, turns, part, qIndex, draftAnswer]);

  useEffect(() => {
    if (part !== 2 || prepLeft <= 0) return;
    const id = window.setInterval(() => setPrepLeft((v) => Math.max(0, v - 1)), 1000);
    return () => window.clearInterval(id);
  }, [part, prepLeft]);

  useEffect(() => {
    if (part !== 2 || prepLeft !== 1) return;
    const id = window.setTimeout(() => {
      setSpeakLeft(test.part2.speakSeconds);
      playSpeechQueue([
        {
          text: 'Your preparation time is up. Please start speaking now.',
          accent: settings.preferredAccent,
          gender: 'female',
          rate: settings.speakingSpeed,
        },
      ]);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [part, prepLeft, test.part2.speakSeconds, settings.preferredAccent, settings.speakingSpeed]);

  useEffect(() => {
    if (speakLeft <= 0) return;
    const id = window.setInterval(() => setSpeakLeft((v) => Math.max(0, v - 1)), 1000);
    return () => window.clearInterval(id);
  }, [speakLeft]);

  useEffect(() => {
    const el = transcriptRef.current;
    if (!el) return;
    const id = window.requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight;
    });
    return () => window.cancelAnimationFrame(id);
  }, [turns.length, loadingReply]);

  useEffect(() => {
    if (!feedback) return;
    const id = window.requestAnimationFrame(() => {
      feedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(id);
  }, [feedback]);

  const speakText = (text: string) => {
    unlockSpeech();
    playSpeechQueue([
      {
        text,
        accent: settings.preferredAccent,
        gender: 'female',
        rate: settings.speakingSpeed,
      },
    ]);
  };

  const stopMicCapture = (detachHandlers = false) => {
    wantListeningRef.current = false;
    const rec = recognizerRef.current;
    if (rec) {
      if (detachHandlers) {
        rec.onresult = null;
        rec.onerror = null;
        rec.onend = null;
      }
      try {
        rec.stop();
      } catch {
        // Ignore already-stopped recognizer
      }
      if (detachHandlers) {
        recognizerRef.current = null;
      }
    }
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    }
    setIsListeningMic(false);
  };

  const startSpeechSegment = (): boolean => {
    const recognizer = createSpeechRecognizer();
    if (!recognizer) return false;

    const baseDraft = draftRef.current.trim() ? `${draftRef.current.trim()} ` : '';
    let finalSegment = '';
    recognizer.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const chunk = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalSegment += `${chunk} `;
        } else {
          interim += chunk;
        }
      }
      const next = `${baseDraft}${finalSegment}${interim}`.trim();
      draftRef.current = next;
      setDraftAnswer(next);
    };
    recognizer.onerror = (ev) => {
      if (ev.error !== 'no-speech' && ev.error !== 'aborted') {
        wantListeningRef.current = false;
        setErrorMsg(`Mic notice (${ev.error}): kamu bisa edit/ketik jawaban manual.`);
      }
    };
    recognizer.onend = () => {
      if (wantListeningRef.current) {
        window.setTimeout(() => {
          if (wantListeningRef.current) {
            startSpeechSegment();
          }
        }, 120);
        return;
      }
      setIsListeningMic(false);
    };
    recognizerRef.current = recognizer;
    recognizer.start();
    return true;
  };

  const startInterview = () => {
    stopMicCapture(true);
    setDraftAnswer('');
    saveModuleDraft('speaking', test.id, null);
    unlockSpeech();
    const opener = `Good afternoon. Welcome to the Edinburgh IELTS Speaking room. Let's start with Part 1 about ${test.part1.topic}. ${test.part1.questions[0]}`;
    setStarted(true);
    setPart(1);
    setQIndex(0);
    setUsedOfflineGrader(false);
    setFeedback(null);
    setTurns([{ role: 'examiner', part: 1, text: opener, timestamp: Date.now() }]);
    speakText(opener);
  };

  const handleToggleMic = async () => {
    if (isListeningMic) {
      stopMicCapture(false);
      return;
    }
    stopMicCapture(true);

    setErrorMsg('');
    unlockSpeech();

    // Start local audio recorder so user can replay their own voice on Safari & Chrome
    try {
      if (navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined') {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mime = pickSupportedAudioMime();
        const rec = mime
          ? new MediaRecorder(stream, { mimeType: mime })
          : new MediaRecorder(stream);
        chunksRef.current = [];
        rec.ondataavailable = (ev) => {
          if (ev.data.size > 0) chunksRef.current.push(ev.data);
        };
        rec.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          const blob = new Blob(chunksRef.current, { type: mime || 'audio/mp4' });
          setAudioUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
        };
        recorderRef.current = rec;
        rec.start();
      }
    } catch {
      // Mic permission or recorder unavailable; text fallback stays usable
    }

    wantListeningRef.current = true;
    const startedRec = startSpeechSegment();
    if (!startedRec) {
      wantListeningRef.current = false;
      setErrorMsg('Live speech-to-text tidak tersedia di browser ini. Rekam suara tetap aktif atau ketik langsung jawabanmu.');
      setIsListeningMic(true);
      return;
    }
    setIsListeningMic(true);
  };

  const handleSendAnswer = async () => {
    const clean = draftAnswer.trim();
    if (!clean) return;
    unlockSpeech();
    stopMicCapture(true);
    setDraftAnswer('');
    saveModuleDraft('speaking', test.id, null);

    const updatedTurns: SpeakingTurn[] = [
      ...turns,
      { role: 'candidate', part, text: clean, timestamp: Date.now() },
    ];
    setTurns(updatedTurns);

    // Determine next question / transition
    let nextPart: 1 | 2 | 3 = part;
    let nextIdx = qIndex + 1;
    let fallbackPrompt = '';
    let instruction = '';

    if (part === 1) {
      if (nextIdx < test.part1.questions.length) {
        fallbackPrompt = test.part1.questions[nextIdx];
        instruction = `Briefly acknowledge the candidate's answer naturally, then ask this Part 1 question: "${fallbackPrompt}"`;
      } else {
        nextPart = 2;
        nextIdx = 0;
        setPrepLeft(test.part2.prepSeconds);
        fallbackPrompt = `Thank you. Now let's move to Part 2. Here is your cue card: "${test.part2.topic}". You have one minute to prepare before speaking for up to two minutes.`;
        instruction = `Transition politely to Part 2 and introduce the cue card topic: "${test.part2.topic}".`;
      }
    } else if (part === 2) {
      nextPart = 3;
      nextIdx = 0;
      setPrepLeft(0);
      setSpeakLeft(0);
      fallbackPrompt = `Thank you. Let's move to Part 3 to discuss ${test.part3.theme}. ${test.part3.questions[0]}`;
      instruction = `Thank the candidate for their Part 2 talk, transition to Part 3 (${test.part3.theme}), and ask: "${test.part3.questions[0]}"`;
    } else {
      if (nextIdx < test.part3.questions.length) {
        fallbackPrompt = test.part3.questions[nextIdx];
        instruction = `React briefly to their point and ask this Part 3 follow-up: "${fallbackPrompt}"`;
      } else {
        const closing = 'Thank you very much. That is the end of the Speaking test. Click "Finish & Grade Speaking" whenever you are ready for your Band score.';
        setTurns([...updatedTurns, { role: 'examiner', part: 3, text: closing, timestamp: Date.now() }]);
        speakText(closing);
        return;
      }
    }

    setPart(nextPart);
    setQIndex(nextIdx);

    let examinerLine = fallbackPrompt;
    if (isAIReady(settings)) {
      setLoadingReply(true);
      try {
        examinerLine = await generateExaminerReply(settings, test, updatedTurns, instruction);
      } catch {
        examinerLine = fallbackPrompt;
      } finally {
        setLoadingReply(false);
      }
    }

    setTurns([
      ...updatedTurns,
      { role: 'examiner', part: nextPart, text: examinerLine, timestamp: Date.now() },
    ]);
    speakText(examinerLine);
  };

  const handleGenerate = async () => {
    setErrorMsg('');
    setLoadingGen(true);
    try {
      const next = await generateSpeakingTest(settings, topicHint.trim() || undefined);
      setSavedTests(saveGeneratedTest('speaking', next));
      setTest(next);
      setStarted(false);
      setTurns([]);
      saveModuleDraft('speaking', next.id, null);
      setUsedOfflineGrader(false);
      setFeedback(null);
      setPart(1);
      setQIndex(0);
      setInLobby(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal generate Speaking test.');
    } finally {
      setLoadingGen(false);
    }
  };

  const isInterviewComplete =
    part === 3 &&
    turns.filter((t) => t.part === 3 && t.role === 'candidate').length >=
      test.part3.questions.length;

  const handleSaveWithoutAI = () => {
    setErrorMsg('');
    const pendingDraft = draftAnswer.trim();
    const turnsToSave: SpeakingTurn[] = pendingDraft
      ? [
          ...turns,
          { role: 'candidate', part, text: pendingDraft, timestamp: Date.now() },
        ]
      : turns;
    const candidateCount = turnsToSave.filter((t) => t.role === 'candidate').length;
    if (candidateCount === 0) {
      setErrorMsg('Jawab minimal satu pertanyaan dulu sebelum disimpan.');
      return;
    }
    stopMicCapture(true);
    setDraftAnswer('');
    saveModuleDraft('speaking', test.id, null);
    const summary = `Self-practice (${candidateCount} turns)`;
    if (fullMock && onMockComplete) {
      onMockComplete(0, summary);
      return;
    }
    const transcript = turnsToSave
      .map((t) => `[Part ${t.part}] ${t.role === 'examiner' ? 'Examiner' : 'You'}: ${t.text}`)
      .join('\n\n');
    addAttemptRecord({
      testId: test.id,
      module: 'speaking',
      mode,
      title: test.title,
      band: 0,
      summary,
      reviewText: `Disimpan tanpa penilaian AI.\n\n${transcript}`,
    });
    setCompletedMap(getCompletedTestMap());
    onDataChanged();
    setInLobby(true);
  };

  const handleFinishAndGrade = async () => {
    setErrorMsg('');
    const pendingDraft = draftAnswer.trim();
    const turnsToGrade: SpeakingTurn[] = pendingDraft
      ? [
          ...turns,
          { role: 'candidate', part, text: pendingDraft, timestamp: Date.now() },
        ]
      : turns;

    if (turnsToGrade.filter((t) => t.role === 'candidate').length === 0) {
      setErrorMsg('Jawab minimal satu pertanyaan dulu sebelum dinilai.');
      return;
    }
    if (
      !isInterviewComplete &&
      !window.confirm('Interview belum sampai akhir Part 3. Tetap akhiri dan nilai sekarang?')
    ) {
      return;
    }
    if (pendingDraft) {
      stopMicCapture(true);
      setTurns(turnsToGrade);
      setDraftAnswer('');
    }
    setLoadingGrade(true);
    saveModuleDraft('speaking', test.id, null);
    try {
      let result: SpeakingFeedback;
      let offline = false;
      if (isAIReady(settings)) {
        try {
          result = await gradeSpeakingSession(settings, test, turnsToGrade);
        } catch {
          result = evaluateSpeakingOffline(turnsToGrade);
          offline = true;
          setErrorMsg('AI tidak merespons / offline — nilai dihitung otomatis dengan Offline Estimator.');
        }
      } else {
        result = evaluateSpeakingOffline(turnsToGrade);
        offline = true;
      }

      setUsedOfflineGrader(offline);
      setFeedback(result);

      const summary = `${offline ? 'Offline Est. · ' : ''}Fluency ${result.criteria.fluency.toFixed(1)} · Lexical ${result.criteria.lexical.toFixed(1)} · Grammar ${result.criteria.grammar.toFixed(1)}`;
      if (!onMockComplete) {
        addAttemptRecord({
          testId: test.id,
          module: 'speaking',
          mode,
          title: test.title,
          band: result.overallBand,
          summary,
          reviewText: `Strengths: ${result.strengths.join('; ')}\n\nImprovements: ${result.improvements.join('; ')}\n\nSample Band 8+ Upgrade:\n${result.sampleUpgrade}`,
        });
        setCompletedMap(getCompletedTestMap());
      }
      if (result.vocabulary?.length) {
        addVocabEntries(
          result.vocabulary.map((v) => ({ ...v, sourceModule: 'speaking' }))
        );
      }
      if (result.mistakes?.length) {
        addMistakeEntries(
          result.mistakes.map((m) => ({ ...m, sourceModule: 'speaking' }))
        );
      }
      onDataChanged();
      if (onMockComplete) {
        onMockComplete(result.overallBand, summary);
      }
    } finally {
      setLoadingGrade(false);
    }
  };

  if (inLobby && !fullMock) {
    const allSets = [...STARTER_SPEAKING_SETS, ...savedTests];
    return (
      <>
        <AILoadingOverlay
          visible={loadingGen}
          taskLabel="Creating IELTS Speaking Part 1–3 cards..."
        />
        <ExerciseLobby
        module="speaking"
        title="Speaking Practice"
        description="Pilih topik Part 1–3 dari bank soal atau buat topik baru dengan AI. Timer Cue Card baru dimulai saat kamu masuk ke sesi wawancara."
        durationLabel="11–14 min interview"
        mode={mode}
        items={[
          ...STARTER_SPEAKING_SETS.map((s) => ({
            id: s.id,
            title: s.title,
            subtitle: `Part 1: ${s.part1.topic} · Part 3: ${s.part3.theme}`,
            badge: 'Part 1–3',
            bestBand: completedMap[s.id]?.bestBand,
            attempts: completedMap[s.id]?.attempts,
          })),
          ...savedTests.map((s) => ({
            id: s.id,
            title: s.title,
            subtitle: `Part 1: ${s.part1.topic}`,
            badge: 'AI · Part 1–3',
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
          stopSpeaking();
          const draft = loadModuleDraft<{
            turns: SpeakingTurn[];
            part: 1 | 2 | 3;
            qIndex: number;
            draftAnswer: string;
          }>('speaking', test.id);
          if (draft && draft.turns.length > 0) {
            setStarted(true);
            setTurns(draft.turns);
            setPart(draft.part);
            setQIndex(draft.qIndex);
            setDraftAnswer(draft.draftAnswer || '');
          } else {
            setStarted(false);
            setTurns([]);
            setPart(1);
            setQIndex(0);
            setDraftAnswer('');
          }
          setUsedOfflineGrader(false);
          setFeedback(null);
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
        taskLabel="Evaluating your Speaking responses..."
      />
      <div className="ios-glass rounded-3xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#68a37d]/20 text-[#9ae6b4]">
              <Mic className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Speaking Interview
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
                  stopSpeaking();
                  setInLobby(true);
                }}
                className="ios-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-slate-200 hover:bg-white/15"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Ganti Topik
              </button>
            )}
            <span className="ios-pill rounded-full px-3 py-1 text-xs font-semibold text-[#cbb6f8]">
              Part {part} / 3
            </span>
            {feedback && (
              <span className="rounded-full bg-[#68a37d]/20 px-3 py-1 text-xs font-semibold text-[#9ae6b4]">
                Band {feedback.overallBand.toFixed(1)}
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

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Cue Card / Exam Stage */}
        <div className="ios-glass space-y-4 rounded-3xl p-5 lg:col-span-5">
          {!started ? (
            <div className="space-y-3">
              <p className="text-sm leading-relaxed text-slate-200">
                Simulasi interaktif Part 1, Part 2 (Cue Card), dan Part 3 bersama British AI Examiner.
              </p>
              <p className="text-xs text-slate-400">
                {micSupported
                  ? 'Voice-to-text aktif. Di iPhone/iPad Safari, kamu juga bisa edit transkrip atau ketik manual jika suara terpotong.'
                  : 'Browser ini belum support live SpeechRecognition, gunakan rekam suara + input teks fallback.'}
              </p>
              <button
                type="button"
                onClick={startInterview}
                className="w-full rounded-2xl bg-[#68a37d] px-4 py-3 text-sm font-semibold text-[#0d1117] transition hover:brightness-110"
              >
                Start Speaking Interview
              </button>
            </div>
          ) : (
            <>
              {part === 2 ? (
                <div className="ios-glass-soft rounded-2xl border-[#d4a373]/40 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#d4a373]">
                      Part 2 Cue Card
                    </span>
                    <div className="flex gap-2 font-mono text-xs">
                      {prepLeft > 0 && (
                        <span className="rounded-lg bg-amber-500/20 px-2 py-0.5 text-amber-200">
                          Prep {formatDuration(prepLeft)}
                        </span>
                      )}
                      {speakLeft > 0 && (
                        <span className="rounded-lg bg-[#68a37d]/20 px-2 py-0.5 text-[#9ae6b4]">
                          Talk {formatDuration(speakLeft)}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-white">{test.part2.topic}</p>
                  <ul className="mt-2 space-y-1 text-xs text-slate-300">
                    {test.part2.bullets.map((b, i) => (
                      <li key={i}>{i === 0 ? b : `• ${b}`}</li>
                    ))}
                  </ul>
                  {part === 2 && prepLeft === 0 && speakLeft === 0 && (
                    <p className="mt-2 text-[11px] font-medium text-[#68a37d]">
                      Waktu bicara 2 menit selesai — klik Submit Answer untuk lanjut ke Part 3.
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setPrepLeft(0);
                      setSpeakLeft(test.part2.speakSeconds);
                    }}
                    className="mt-3 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20"
                  >
                    Start 2-Min Speaking Timer
                  </button>
                </div>
              ) : (
                <div className="ios-glass-soft rounded-2xl p-4 text-xs leading-relaxed text-slate-300">
                  <p className="mb-1 font-semibold text-white">
                    {part === 1
                      ? `Part 1 · ${test.part1.topic}`
                      : `Part 3 · ${test.part3.theme}`}
                  </p>
                  <p>
                    Jawab secara natural (2–4 kalimat untuk Part 1, lebih mendalam & beri contoh untuk Part 3).
                  </p>
                </div>
              )}

              {audioUrl && (
                <div className="ios-glass-soft rounded-2xl p-3">
                  <p className="mb-1.5 text-xs font-medium text-slate-300">
                    Self-Playback (Audio Terakhir)
                  </p>
                  <audio controls src={audioUrl} className="h-9 w-full" />
                </div>
              )}

              <button
                type="button"
                disabled={loadingGrade}
                onClick={handleFinishAndGrade}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold transition disabled:opacity-60 sm:text-sm ${
                  isInterviewComplete
                    ? 'bg-[#d4a373] text-[#0d1117] hover:brightness-110'
                    : 'border border-[#d4a373]/45 bg-[#d4a373]/10 text-[#d4a373] hover:bg-[#d4a373]/20'
                }`}
              >
                {loadingGrade ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CheckCircle2 className="h-4 w-4" />
                )}
                {loadingGrade ? 'Evaluating Transcript...' : 'Finish & Grade Speaking'}
              </button>
              {(!isAIReady(settings) || Boolean(errorMsg)) &&
                !feedback &&
                (turns.some((t) => t.role === 'candidate') || draftAnswer.trim()) && (
                  <button
                    type="button"
                    onClick={handleSaveWithoutAI}
                    className="w-full rounded-2xl bg-white/10 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/20"
                  >
                    {fullMock && onMockComplete
                      ? 'Finish Mock without AI Grade'
                      : 'Save Practice Without AI'}
                  </button>
                )}
            </>
          )}
        </div>

        {/* Live Transcript + Input */}
        <div className="ios-glass flex flex-col rounded-3xl p-5 lg:col-span-7">
          <div
            ref={transcriptRef}
            className="mb-3 max-h-72 flex-1 space-y-2.5 overflow-y-auto pr-1"
          >
            {turns.length === 0 && (
              <p className="py-12 text-center text-xs text-slate-400">
                Tekan “Start Speaking Interview” untuk memulai percakapan dengan examiner.
              </p>
            )}
            {turns.map((turn, idx) => (
              <div
                key={idx}
                className={`rounded-2xl p-3 text-xs leading-relaxed sm:text-sm ${
                  turn.role === 'examiner'
                    ? 'mr-6 border border-[#9d7ce0]/30 bg-[#9d7ce0]/10 text-slate-100'
                    : 'ml-6 border border-[#d4a373]/30 bg-[#d4a373]/10 text-white'
                }`}
              >
                <div className="mb-1 flex items-center justify-between text-[11px] font-semibold">
                  <span
                    className={
                      turn.role === 'examiner' ? 'text-[#cbb6f8]' : 'text-[#d4a373]'
                    }
                  >
                    {turn.role === 'examiner' ? `Examiner · Part ${turn.part}` : 'You'}
                  </span>
                  {turn.role === 'examiner' && (
                    <button
                      type="button"
                      onClick={() => speakText(turn.text)}
                      className="-m-1.5 rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                      aria-label="Replay examiner voice"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <p>{turn.text}</p>
              </div>
            ))}
            {loadingReply && (
              <p className="text-xs italic text-slate-400">Examiner is responding...</p>
            )}
          </div>

          {started && (
            <div className="mt-3 space-y-2 border-t border-white/10 pt-3">
              <textarea
                rows={3}
                value={draftAnswer}
                onChange={(e) => setDraftAnswer(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && draftAnswer.trim() && !loadingReply) {
                    e.preventDefault();
                    void handleSendAnswer();
                  }
                }}
                placeholder="Klik mic untuk bicara, atau ketik/edit jawaban di sini..."
                className="w-full rounded-2xl border border-white/15 bg-black/25 p-3 text-xs text-white placeholder-slate-500 outline-none focus:border-[#d4a373] sm:text-sm"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleToggleMic}
                  className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold transition ${
                    isListeningMic
                      ? 'bg-rose-500 text-white'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {isListeningMic ? (
                    <>
                      <MicOff className="h-4 w-4" />
                      Stop Mic
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4" />
                      Speak (Mic)
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={!draftAnswer.trim() || loadingReply}
                  onClick={handleSendAnswer}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#68a37d] px-4 py-2 text-xs font-semibold text-[#0d1117] transition hover:brightness-110 disabled:opacity-45"
                >
                  <Send className="h-3.5 w-3.5" />
                  Submit Answer
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {feedback && (
        <div ref={feedbackRef} className="ios-glass space-y-4 rounded-3xl p-5 sm:p-6">
          {usedOfflineGrader && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#d4a373]/30 bg-[#d4a373]/10 px-3.5 py-2 text-xs text-[#d4a373]">
              <span className="font-semibold">Offline Heuristic Estimate (Non-AI)</span>
              <span className="text-[11px] text-slate-300">
                Dihitung lokal dari kelancaran, variasi kosakata & pola grammar.
              </span>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="ios-glass-soft rounded-2xl p-3 text-center">
              <p className="text-[11px] text-slate-400">Estimated Band</p>
              <p className="mt-1 text-2xl font-bold text-[#68a37d]">
                {feedback.overallBand.toFixed(1)}
              </p>
            </div>
            {[
              ['Fluency', feedback.criteria.fluency],
              ['Lexical', feedback.criteria.lexical],
              ['Grammar', feedback.criteria.grammar],
            ].map(([lbl, val]) => (
              <div key={String(lbl)} className="ios-glass-soft rounded-2xl p-3 text-center">
                <p className="text-[11px] text-slate-400">{lbl}</p>
                <p className="mt-1 text-xl font-semibold text-white">
                  {Number(val).toFixed(1)}
                </p>
              </div>
            ))}
          </div>

          <div className="ios-glass-soft rounded-2xl p-3.5 text-xs text-slate-300">
            <span className="font-semibold text-[#d4a373]">Pronunciation Note: </span>
            {feedback.criteria.pronunciationNote}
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
              <p className="mb-1.5 font-semibold text-[#d4a373]">Improvements</p>
              <ul className="list-disc space-y-1 pl-4">
                {feedback.improvements.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          </div>

          {feedback.sampleUpgrade && (
            <div className="ios-glass-soft rounded-2xl border-[#68a37d]/35 p-4 text-xs leading-relaxed">
              <p className="mb-1 font-semibold text-[#9ae6b4]">
                Natural Band 8+ Spoken Upgrade
              </p>
              <p className="italic text-slate-200">{feedback.sampleUpgrade}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
