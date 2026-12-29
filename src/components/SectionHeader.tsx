import { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

export interface TeachingFramework {
  what: string;
  why: string;
  how: string;
  application: string;
  connection: string;
  lesson: string;
}

interface SectionHeaderProps {
  code: string;
  dimension: string;
  weeksLabel: string;
  cloIds: string[];
  presenterLabel: string;
  title: string;
  lead: string;
  framework?: TeachingFramework;
  onJumpNext?: () => void;
  nextLabel?: string;
}

export default function SectionHeader({
  code,
  dimension,
  weeksLabel,
  cloIds,
  presenterLabel,
  title,
  lead,
  framework,
  onJumpNext,
  nextLabel,
}: SectionHeaderProps) {
  const [showFramework, setShowFramework] = useState(false);

  return (
    <div className="mb-10 md:mb-12">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 text-xs font-medium tracking-wide text-slate-600 uppercase">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="font-mono font-semibold text-blue-700 tabular-nums">{code}</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-slate-900">{dimension}</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>{weeksLabel}</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="font-mono text-slate-700">{cloIds.join(', ')}</span>
        </div>
        <div className="text-[11px] font-medium text-slate-500 normal-case tracking-normal">
          Lead: <span className="font-semibold text-slate-800">{presenterLabel}</span>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#0B1730] md:text-4xl lg:text-[2.5rem] lg:leading-[1.12]">
            {title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 md:text-lg">
            {lead}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          {framework && (
            <button
              type="button"
              onClick={() => setShowFramework((prev) => !prev)}
              className="inline-flex items-center gap-1.5 border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-600 hover:text-blue-700 whitespace-nowrap"
            >
              {showFramework ? 'Hide Learning Lens' : 'Learning Lens (6 Questions)'}
              {showFramework ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          )}
          {onJumpNext && nextLabel && (
            <button
              type="button"
              onClick={onJumpNext}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 transition-colors hover:text-[#0B1730] whitespace-nowrap"
            >
              Next: {nextLabel}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {framework && showFramework && (
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 border-y border-slate-200 bg-white px-6 py-6 md:grid-cols-2 lg:grid-cols-3 animate-reveal">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-blue-700 uppercase">01 · What Is It?</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{framework.what}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-blue-700 uppercase">02 · Why It Matters</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{framework.why}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-blue-700 uppercase">03 · How It Works</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{framework.how}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-blue-700 uppercase">04 · Healthcare Application</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{framework.application}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-blue-700 uppercase">05 · Connected Domains</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{framework.connection}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-blue-700 uppercase">06 · Key Lesson</p>
            <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#0B1730]">{framework.lesson}</p>
          </div>
        </div>
      )}
    </div>
  );
}
