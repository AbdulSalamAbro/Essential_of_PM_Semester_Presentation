import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, HelpCircle } from 'lucide-react';
import type { QuizCheckItem } from '../data/courseData';

interface QuizCheckCardProps {
  quiz: QuizCheckItem;
  compact?: boolean;
}

export default function QuizCheckCard({ quiz, compact = false }: QuizCheckCardProps) {
  const [selected, setSelected] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const isCorrect = selected === quiz.correctKey;

  return (
    <div className={`border border-slate-200 bg-white ${compact ? 'p-5' : 'p-6 md:p-7'}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700">
          <HelpCircle className="h-4 w-4 shrink-0" />
          <span>{quiz.sourceLabel}</span>
        </div>
        <span className="text-[11px] font-medium tracking-wide text-slate-500 uppercase">
          {quiz.conceptTag}
        </span>
      </div>

      <p className="mt-4 text-sm font-semibold leading-relaxed text-[#0B1730] md:text-[15px]">
        {quiz.question}
      </p>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {quiz.options.map((opt) => {
          const picked = selected === opt.key;
          const showAsCorrect = selected !== null && opt.key === quiz.correctKey;
          const showAsWrong = picked && !isCorrect;

          let stateClass =
            'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-blue-500 hover:bg-blue-50/40';
          if (showAsCorrect) {
            stateClass = 'border-emerald-600 bg-emerald-50 text-emerald-950';
          } else if (showAsWrong) {
            stateClass = 'border-red-500 bg-red-50 text-red-950';
          }

          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => setSelected(opt.key)}
              disabled={selected !== null}
              className={`flex items-start gap-3 border px-3.5 py-3 text-left text-xs leading-relaxed transition-colors md:text-[13px] ${stateClass} disabled:cursor-default`}
            >
              <span className="font-mono font-semibold shrink-0">{opt.key}.</span>
              <span className="flex-1">{opt.text}</span>
              {showAsCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" />}
              {showAsWrong && <XCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="text-xs leading-relaxed text-slate-700 md:text-[13px]">
            <span className={`font-semibold ${isCorrect ? 'text-emerald-700' : 'text-red-700'}`}>
              {isCorrect ? 'Correct.' : `Best answer: ${quiz.correctKey}.`}
            </span>{' '}
            {quiz.explanation}
          </div>
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 shrink-0 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
