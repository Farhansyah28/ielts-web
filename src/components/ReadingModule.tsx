'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  generateReadingTest,
  isAIReady,
  reviewObjectiveMistakes,
} from '@/lib/ai-client';
import {
  formatDuration,
  isObjectiveAnswerCorrect,
  rawScoreToBand,
} from '@/lib/ielts';
import { getStarterReading, getStarterReadingSets } from '@/lib/starter-pack';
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
  ObjectiveExplanation,
  ReadingTest,
} from '@/lib/types';
import { ArrowLeft, ArrowRight, BookOpen, Check, Loader2, Sparkles } from 'lucide-react';
import { AILoadingOverlay } from './AILoadingOverlay';
import { ExerciseLobby } from './ExerciseLobby';
import { ObjectiveQuestions } from './ObjectiveQuestions';
import { TestReadyModal } from './TestReadyModal';

interface ReadingModuleProps {
  settings: AISettings;
  mode: ExamMode;
  onModeChange?: (mode: ExamMode) => void;
  onDataChanged: () => void;
  fullMock?: boolean;
  initialTest?: ReadingTest;
  onMockComplete?: (band: number, summary: string) => void;
}

export function ReadingModule({
  settings,
  mode,
  onModeChange,
  onDataChanged,
  fullMock = false,
  initialTest,
  onMockComplete,
}: ReadingModuleProps) {
  const [customTest, setCustomTest] = useState<ReadingTest | null>(initialTest ?? null);
  const [savedTests, setSavedTests] = useState<ReadingTest[]>([]);
  const [completedMap, setCompletedMap] = useState<
    Record<string, { attempts: number; bestBand: number }>
  >({});
  const [inLobby, setInLobby] = useState(!fullMock);
  const [readyToStart, setReadyToStart] = useState(false);
  const test =
    customTest && customTest.mode === mode
      ? customTest
      : getStarterReading(mode);
  const [activePassageIdx, setActivePassageIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [topicHint, setTopicHint] = useState('');
  const [loadingGen, setLoadingGen] = useState(false);
  const [loadingReview, setLoadingReview] = useState(false);
  const [aiExplained, setAiExplained] = useState(false);
  const [aiExplanations, setAiExplanations] = useState<Record<number, ObjectiveExplanation>>({});
  const [errorMsg, setErrorMsg] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(fullMock ? 60 * 60 : 20 * 60);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setSavedTests(
        loadSavedTests<ReadingTest>('reading').filter((t) => t.mode === mode)
      );
      setCompletedMap(getCompletedTestMap());
    }, 0);
    return () => window.clearTimeout(id);
  }, [mode]);

  useEffect(() => {
    if (inLobby || !readyToStart || submitted || loadingReview) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [inLobby, readyToStart, submitted, loadingReview, test.id]);

  const currentPassage = test.passages[activePassageIdx] || test.passages[0];
  const allQuestions = useMemo(
    () => test.passages.flatMap((p) => p.questions),
    [test]
  );

  const scoreInfo = useMemo(() => {
    const correct = allQuestions.filter((q) =>
      isObjectiveAnswerCorrect(q, answers[q.id])
    ).length;
    const band = rawScoreToBand(correct, allQuestions.length, 'reading', mode);
    return { correct, total: allQuestions.length, band };
  }, [allQuestions, answers, mode]);

  const handleGenerate = async () => {
    setErrorMsg('');
    saveModuleDraft('reading', test.id, null);
    setLoadingGen(true);
    try {
      const next = await generateReadingTest(settings, mode, {
        fullMock,
        topicHint: topicHint.trim() || undefined,
      });
      setSavedTests(
        saveGeneratedTest('reading', next).filter((t) => t.mode === mode)
      );
      setCustomTest(next);
      setActivePassageIdx(0);
      setAnswers({});
      saveModuleDraft('reading', next.id, null);
      setSubmitted(false);
      setAiExplained(false);
      setAiExplanations({});
      setSecondsLeft(fullMock ? 60 * 60 : 20 * 60);
      setReadyToStart(false);
      setInLobby(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal generate Reading.');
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
    setErrorMsg('');
    saveModuleDraft('reading', test.id, null);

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
        module: 'reading',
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
    saveModuleDraft('reading', test.id, null);
    setLoadingReview(true);
    try {
      const passageDump = test.passages
        .map(
          (p) =>
            `=== ${p.title} ===\n` +
            p.paragraphs.map((para) => `[${para.label}] ${para.text}`).join('\n')
        )
        .join('\n\n');

      const review = await reviewObjectiveMistakes(
        settings,
        'reading',
        passageDump,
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
          review.vocabulary.map((v) => ({ ...v, sourceModule: 'reading' }))
        );
      }
      if (review.mistakes?.length) {
        addMistakeEntries(
          review.mistakes.map((m) => ({ ...m, sourceModule: 'reading' }))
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
    const starters = getStarterReadingSets(mode);
    const allSets = [...starters, ...savedTests];
    return (
      <>
        <AILoadingOverlay
          visible={loadingGen}
          taskLabel="Writing IELTS Reading passage & questions..."
        />
        <ExerciseLobby
        module="reading"
        title="Reading Practice"
        description="Pilih track Academic atau General Training, lalu pilih bacaan dari Bank Soal atau buat bacaan baru dengan AI. Timer baru mulai saat kamu klik Mulai."
        durationLabel="20 min passage"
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
            subtitle: s.passages[0]?.title,
            badge: s.isOfficialSample
              ? `Official · ${s.passages.reduce((sum, p) => sum + p.questions.length, 0)} Qs · ${s.mode}`
              : `${s.passages.reduce((sum, p) => sum + p.questions.length, 0)} Qs · ${s.mode}`,
            bestBand: completedMap[s.id]?.bestBand,
            attempts: completedMap[s.id]?.attempts,
          })),
          ...savedTests.map((s) => ({
            id: s.id,
            title: s.title,
            subtitle: s.passages[0]?.title,
            badge: `AI · ${s.passages.reduce((sum, p) => sum + p.questions.length, 0)} Qs`,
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
          const draft = loadModuleDraft<{
            answers: Record<string, string>;
            activePassageIdx: number;
          }>('reading', test.id);
          setActivePassageIdx(draft?.activePassageIdx ?? 0);
          setAnswers(draft?.answers ?? {});
          setSubmitted(false);
          setAiExplained(false);
          setAiExplanations({});
          setSecondsLeft(20 * 60);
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
        visible={loadingReview}
        taskLabel="Checking answers & fetching AI passage evidence..."
      />
      <TestReadyModal
        visible={!readyToStart && !submitted}
        moduleLabel={`${mode === 'academic' ? 'Academic' : 'General Training'} Reading`}
        title={test.title}
        durationLabel={fullMock ? '60 min' : '20 min'}
        rules={[
          `${test.passages.length} Passage · ${allQuestions.length} soal total.`,
          'Perhatikan kata kunci & parafrase antara bacaan dan pertanyaan.',
          'Untuk True/False/Not Given, bedakan False (bertentangan) dan Not Given (tidak disebut).',
        ]}
        onStart={() => setReadyToStart(true)}
        onBack={fullMock ? undefined : () => setInLobby(true)}
      />
      <div className="ios-glass rounded-3xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#d4a373]/20 text-[#d4a373]">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400">
                {mode === 'academic' ? 'Academic' : 'General Training'} Reading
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
            {submitted && (
              <span className="rounded-full bg-[#68a37d]/20 px-3 py-1 text-xs font-semibold text-[#9ae6b4]">
                Band {scoreInfo.band.toFixed(1)} · {scoreInfo.correct}/{scoreInfo.total}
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

      {test.passages.length > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {test.passages.map((p, idx) => {
              const answeredCount = p.questions.filter((q) =>
                Boolean((answers[q.id] || '').trim())
              ).length;
              const allDone = answeredCount === p.questions.length;
              return (
                <button
                  key={p.passageNumber}
                  type="button"
                  onClick={() => {
                    setActivePassageIdx(idx);
                    if (!submitted && !fullMock) {
                      saveModuleDraft('reading', test.id, { answers, activePassageIdx: idx });
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-semibold transition ${
                    idx === activePassageIdx
                      ? 'bg-[#d4a373] text-[#0d1117]'
                      : 'ios-glass-soft text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {allDone && <Check className="h-3.5 w-3.5" />}
                  Passage {p.passageNumber} · {answeredCount}/{p.questions.length}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[11px] text-slate-400">
            Total {totalAnswered}/{allQuestions.length} dijawab
          </span>
        </div>
      )}

      {/* Split Pane Reading Layout */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="ios-glass rounded-3xl p-5 sm:p-6 lg:col-span-6 lg:max-h-[70vh] lg:overflow-y-auto">
          <h3 className="font-serif text-2xl font-semibold text-white">
            {currentPassage.title}
          </h3>
          {currentPassage.subtitle && (
            <p className="mt-1 text-xs italic text-slate-400">{currentPassage.subtitle}</p>
          )}
          <div className="mt-4 space-y-4 text-sm leading-7 text-slate-200">
            {currentPassage.paragraphs.map((para) => (
              <p key={para.label}>
                <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#d4a373]/20 font-mono text-xs font-bold text-[#d4a373]">
                  {para.label}
                </span>
                {para.text}
              </p>
            ))}
          </div>
        </div>

        <div className="ios-glass rounded-3xl p-5 lg:col-span-6 lg:max-h-[70vh] lg:overflow-y-auto">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-sm font-semibold text-white">
              Questions ({currentPassage.questions.length})
            </h4>
          </div>

          <ObjectiveQuestions
            questions={currentPassage.questions}
            answers={answers}
            onChange={(qId, val) => {
              const next = { ...answers, [qId]: val };
              setAnswers(next);
              if (!submitted && !fullMock) {
                saveModuleDraft('reading', test.id, { answers: next, activePassageIdx });
              }
            }}
            submitted={submitted}
            aiExplanations={aiExplanations}
          />

          {!submitted ? (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              {activePassageIdx < test.passages.length - 1 ? (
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
                    onClick={() => setActivePassageIdx(activePassageIdx + 1)}
                    className="inline-flex items-center gap-1.5 rounded-2xl bg-[#d4a373] px-5 py-2.5 text-xs font-semibold text-[#0d1117] transition hover:brightness-110 sm:text-sm"
                  >
                    Lanjut ke Passage {test.passages[activePassageIdx + 1].passageNumber}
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
                    {fullMock ? 'Submit Reading & Next Section' : 'Check Answers (Instant)'}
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
    </div>
  );
}
