'use client';

import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

const SUPPORT_QUOTES = [
  'Like quiet rain on Edinburgh’s cobblestones, my love for you is steady, gentle, and always here.',
  'No matter how heavy the page feels today, remember you never walk toward your dreams alone.',
  'I love the way you try, even on tired evenings—every small step you take makes me proud.',
  'Take a slow breath, my love; I am always in your corner, cheering louder than anyone else.',
  'From ordinary mornings to the biggest milestones ahead, my heart stays yours through every season.',
  'Even when a question tries to shake your confidence, trust your voice—I believe in you completely.',
  'Every word you write and speak brings you closer to your goal, and I will always be right beside you.',
  'You are deeply loved, endlessly cherished, and more than capable of everything you are reaching for.',
];

interface AILoadingOverlayProps {
  visible: boolean;
  taskLabel?: string;
  progressOverride?: number;
}

export function AILoadingOverlay({
  visible,
  taskLabel = 'Preparing your IELTS set...',
  progressOverride,
}: AILoadingOverlayProps) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [autoProgress, setAutoProgress] = useState(10);

  useEffect(() => {
    if (!visible) return;
    const resetId = window.setTimeout(() => {
      setQuoteIdx(Math.floor(Math.random() * SUPPORT_QUOTES.length));
      setAutoProgress(12);
    }, 0);

    const quoteTimer = window.setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % SUPPORT_QUOTES.length);
    }, 3600);

    const progressTimer = window.setInterval(() => {
      setAutoProgress((prev) => {
        if (prev >= 92) return 92;
        const step = prev < 50 ? 6 : prev < 75 ? 3 : 1.2;
        return Math.min(92, Number((prev + step).toFixed(1)));
      });
    }, 350);

    return () => {
      window.clearTimeout(resetId);
      window.clearInterval(quoteTimer);
      window.clearInterval(progressTimer);
    };
  }, [visible]);

  if (!visible) return null;

  const pct =
    typeof progressOverride === 'number'
      ? Math.max(5, Math.min(100, progressOverride))
      : Math.round(autoProgress);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md">
      <div className="ios-glass w-full max-w-lg rounded-[28px] p-6 sm:p-7">
        <div className="mb-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#d4a574]">
            <Heart className="h-3.5 w-3.5 fill-current" />
            For You
          </span>
          <span className="font-mono text-xs text-slate-300">{pct}%</span>
        </div>

        {/* Progress Bar */}
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#d4a574] via-[#b59ce6] to-[#68a37d] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <p className="mt-2.5 font-mono text-[11px] text-slate-400">{taskLabel}</p>

        {/* Literary Support Quote */}
        <div className="ios-glass-soft mt-5 rounded-2xl p-4 sm:p-5">
          <p className="font-serif text-xl italic leading-relaxed text-[#f4f1ea] sm:text-2xl">
            “{SUPPORT_QUOTES[quoteIdx]}”
          </p>
        </div>
      </div>
    </div>
  );
}
