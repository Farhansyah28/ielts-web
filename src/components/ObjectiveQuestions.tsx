'use client';

import { isObjectiveAnswerCorrect } from '@/lib/ielts';
import { ObjectiveExplanation, ObjectiveQuestion } from '@/lib/types';
import { CheckCircle2, XCircle } from 'lucide-react';

interface ObjectiveQuestionsProps {
  questions: ObjectiveQuestion[];
  answers: Record<string, string>;
  onChange: (questionId: string, value: string) => void;
  submitted: boolean;
  aiExplanations?: Record<number, ObjectiveExplanation>;
}

const TFNG_CHOICES = ['TRUE', 'FALSE', 'NOT GIVEN'];
const YNNG_CHOICES = ['YES', 'NO', 'NOT GIVEN'];

export function ObjectiveQuestions({
  questions,
  answers,
  onChange,
  submitted,
  aiExplanations,
}: ObjectiveQuestionsProps) {
  return (
    <div className="space-y-3.5">
      {questions.map((q) => {
        const userVal = answers[q.id] || '';
        const correct = submitted ? isObjectiveAnswerCorrect(q, userVal) : false;
        const aiExp = aiExplanations?.[q.number];

        return (
          <div
            key={q.id}
            className={`ios-glass-soft rounded-2xl p-4 transition-colors ${
              submitted
                ? correct
                  ? 'border-[#68a37d]/45 bg-[#68a37d]/10'
                  : 'border-rose-400/45 bg-rose-500/10'
                : 'hover:border-white/20'
            }`}
          >
            <div className="mb-2.5 flex items-start justify-between gap-3">
              <p className="text-sm font-medium leading-relaxed text-slate-100">
                <span className="mr-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-white/10 px-1.5 font-mono text-xs text-[#d4a373]">
                  {q.number}
                </span>
                {q.prompt}
              </p>
              {submitted &&
                (correct ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#68a37d]" />
                ) : (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-400" />
                ))}
            </div>

            {(q.type === 'tfng' || q.type === 'ynng') && (
              <div className="flex flex-wrap gap-2">
                {(q.type === 'tfng' ? TFNG_CHOICES : YNNG_CHOICES).map((choice) => {
                  const active = userVal.toUpperCase() === choice;
                  return (
                    <button
                      key={choice}
                      type="button"
                      disabled={submitted}
                      onClick={() => onChange(q.id, choice)}
                      className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'bg-[#d4a373] text-[#0d1117]'
                          : 'bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {choice}
                    </button>
                  );
                })}
              </div>
            )}

            {(q.type === 'mcq' || q.type === 'matching_headings') && q.options && (
              <div className="space-y-1.5">
                {q.options.map((opt) => {
                  const optCode = opt.split(/[.\s]/)[0].trim();
                  const active = userVal === opt || userVal === optCode;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => onChange(q.id, optCode)}
                      className={`flex w-full items-center rounded-xl px-3 py-2 text-left text-xs transition sm:text-sm ${
                        active
                          ? 'border border-[#d4a373]/60 bg-[#d4a373]/20 text-white'
                          : 'border border-white/5 bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {(q.type === 'completion' || q.type === 'short_answer') && (
              <input
                type="text"
                disabled={submitted}
                value={userVal}
                onChange={(e) => onChange(q.id, e.target.value)}
                placeholder="Type your exact answer..."
                className="w-full rounded-xl border border-white/15 bg-black/25 px-3.5 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-[#d4a373]"
              />
            )}

            {submitted && (
              <div className="mt-3 space-y-1 border-t border-white/10 pt-2.5 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-slate-400">Answer Key:</span>
                  <span className="rounded-md bg-[#68a37d]/20 px-2 py-0.5 font-mono font-semibold text-[#9ae6b4]">
                    {q.answer}
                  </span>
                  {q.evidenceRef && (
                    <span className="text-slate-400">· {q.evidenceRef}</span>
                  )}
                </div>
                {(aiExp?.explanation || q.explanation) && (
                  <p className="leading-relaxed text-slate-300">
                    {aiExp?.explanation || q.explanation}
                  </p>
                )}
                {aiExp?.evidenceQuote && (
                  <p className="italic text-[#d4a373]/90">
                    “{aiExp.evidenceQuote}”
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
