import { ArrowUp, MessageSquare } from 'lucide-react';
import { COURSE_INFO, KEY_LEARNINGS, PRESENTER_MEMBERS } from '../../data/courseData';

interface ConclusionSectionProps {
  presenterNames: Record<number, string>;
  onJumpToSection: (sectionId: number) => void;
}

export default function ConclusionSection({
  presenterNames,
  onJumpToSection,
}: ConclusionSectionProps) {
  const totalMinutes = PRESENTER_MEMBERS.reduce((sum, m) => sum + m.allocatedMinutes, 0);

  return (
    <div className="bg-[#0B1730] text-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4 text-xs text-slate-300">
          <div className="flex items-center gap-2.5">
            <span className="font-mono font-semibold text-sky-300">15</span>
            <span className="text-white/30">·</span>
            <span className="uppercase tracking-wider">Closing & Reflection</span>
            <span className="text-white/30">·</span>
            <span>Week 15 · CLO 6</span>
          </div>
          <span className="font-mono tabular-nums text-sky-300">
            Total Presentation: {totalMinutes} Minutes
          </span>
        </div>

        {/* 6 Key Learnings */}
        <div className="mt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
            Six Core Takeaways From MP7102
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            From Vision to Lasting Value
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {KEY_LEARNINGS.map((k) => (
              <div key={k.number} className="border-t border-white/20 pt-5">
                <span className="font-mono text-xs font-semibold text-sky-300">{k.number}</span>
                <h3 className="mt-2 text-lg font-bold text-white">{k.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{k.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Quote */}
        <div className="mt-16 border-y border-white/15 py-10 text-center">
          <blockquote className="mx-auto max-w-3xl text-xl font-medium italic leading-relaxed text-white sm:text-2xl">
            “Projects do not succeed merely because they finish on time or under budget—they succeed when disciplined planning, accountable leadership, and engaged stakeholders turn a clear vision into sustainable value.”
          </blockquote>
        </div>

        {/* Thank You & Questions */}
        <div className="mt-16 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky-300">
              <MessageSquare className="h-4 w-4" />
              Open Floor
            </p>
            <h3 className="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Thank You. Questions & Discussion?
            </h3>
            <p className="mt-3 text-sm text-slate-300">
              {COURSE_INFO.university} · {COURSE_INFO.program} ({COURSE_INFO.classSection}) · {COURSE_INFO.semester}
              <br />
              Instructor: {COURSE_INFO.instructor} · {COURSE_INFO.instructorEmail}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onJumpToSection(1)}
            className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-sky-300 hover:bg-white/10 whitespace-nowrap"
          >
            <ArrowUp className="h-4 w-4" />
            Back to Opening
          </button>
        </div>

        {/* Final Team Timing Summary */}
        <div className="mt-14 border-t border-white/15 pt-8">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-wider text-sky-300">
            Presentation Team & Logical Time Allocation
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 text-xs">
            {PRESENTER_MEMBERS.map((m) => (
              <div key={m.id} className="border-t border-white/15 pt-3">
                <div className="flex items-center justify-between font-mono text-sky-300 tabular-nums">
                  <span>Member {m.id}</span>
                  <span>{m.allocatedMinutes} min</span>
                </div>
                <p className="mt-1 font-semibold text-white">
                  {presenterNames[m.id] || m.defaultName}
                </p>
                <p className="text-slate-300">{m.roleTitle}</p>
                <p className="mt-1 text-[11px] text-slate-400 leading-relaxed">
                  {m.responsibility}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[11px] text-slate-400">
            Academic Honesty Note: Course structure, CLOs, SDGs, Week 7 EVM figures, and Case Studies 1–3 reflect uploaded MP7102 materials and PMBOK® Guide Eighth Edition (2025). Hypothetical figures inside the Smart Public Healthcare Facility simulation are explicitly labeled illustrative for classroom learning.
          </p>
        </div>
      </div>
    </div>
  );
}
