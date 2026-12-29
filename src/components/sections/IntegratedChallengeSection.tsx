import { useState } from 'react';
import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import QuizCheckCard from '../QuizCheckCard';
import { INTEGRATED_CHALLENGES } from '../../data/simulationData';
import { QUIZ_CHECKS } from '../../data/courseData';

interface IntegratedChallengeSectionProps {
  presenterLabel: string;
  onJumpNext: () => void;
}

export default function IntegratedChallengeSection({
  presenterLabel,
  onJumpNext,
}: IntegratedChallengeSectionProps) {
  const [selectedId, setSelectedId] = useState(INTEGRATED_CHALLENGES[0].id);
  const [revealed, setRevealed] = useState<boolean>(true);

  const crisis =
    INTEGRATED_CHALLENGES.find((c) => c.id === selectedId) ?? INTEGRATED_CHALLENGES[0];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setRevealed(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeader
        code="12"
        dimension="Synthesis Simulation"
        weeksLabel="Week 14 Capstone"
        cloIds={['CLO 1', 'CLO 2', 'CLO 3', 'CLO 4', 'CLO 5']}
        presenterLabel={presenterLabel}
        title="Integrated Project Management Challenge: 5 Live Crises"
        lead="Real project managers never solve one domain at a time. Select any simultaneous crisis inside our Smart Public Healthcare Facility to trace cross-domain ripple effects and principled governance responses."
        framework={{
          what: 'Five realistic multi-domain crises covering supplier delays, regulation changes, community friction, fixed-deadline scope creep, and resource conflicts.',
          why: 'Siloed reactions fix one symptom while breaking two other performance domains.',
          how: 'Select a crisis tab below, examine every affected domain ripple, and contrast the weak reaction against the principled PM solution.',
          application: 'Every crisis draws on PMBOK® 8 Principles, Risk Reserves, Change Control, Stakeholder Engagement, and Ethical Leadership simultaneously.',
          connection: 'Directly bridges our Healthcare Simulation to the three real course case studies in Section 13.',
          lesson: 'Pause, assess combined cross-domain impact first, then act transparently through governance.',
        }}
        onJumpNext={onJumpNext}
        nextLabel="Course Case Studies"
      />

      {/* 5 Crisis Tabs */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {INTEGRATED_CHALLENGES.map((ch) => {
          const active = ch.id === crisis.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleSelect(ch.id)}
              className={`border p-3.5 text-left transition-colors ${
                active
                  ? 'border-[#0B1730] bg-[#0B1730] text-white'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-blue-500'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className={active ? 'text-sky-300' : 'text-blue-700'}>{ch.code}</span>
                <span
                  className={
                    ch.urgency === 'Critical'
                      ? active
                        ? 'text-red-300 font-bold'
                        : 'text-red-700 font-bold'
                      : active
                        ? 'text-amber-300'
                        : 'text-amber-700'
                  }
                >
                  {ch.urgency}
                </span>
              </div>
              <p className="mt-1.5 text-xs font-bold leading-snug">{ch.title}</p>
            </button>
          );
        })}
      </div>

      {/* Active Crisis Analysis Workspace */}
      <div className="mt-6 border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              {crisis.code} · {crisis.principleLink}
            </p>
            <h3 className="mt-1 text-xl font-bold text-[#0B1730] md:text-2xl">
              {crisis.title}
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700">
              <AlertTriangle className="h-4 w-4" />
              {crisis.urgency} Priority
            </span>
            <button
              type="button"
              onClick={() => setRevealed((prev) => !prev)}
              className="border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-700 whitespace-nowrap"
            >
              {revealed ? 'Hide Answer' : 'Reveal Answer'}
            </button>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-700">
          {crisis.scenario}
        </p>

        {/* Cross-Domain Ripple Effects */}
        <div className="mt-6">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Cross-Domain Ripple Effects ({crisis.affectedDomains.join(' · ')})
          </p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {crisis.rippleEffects.map((ef) => (
              <div key={ef.domain} className="border border-slate-200 bg-slate-50/70 p-4 text-xs">
                <p className="font-bold text-blue-700 uppercase tracking-wide text-[10px]">
                  {ef.domain}
                </p>
                <p className="mt-1.5 leading-relaxed text-slate-700">{ef.impact}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Weak Reaction vs Recommended Principled Response */}
        {revealed && (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="border border-red-200 bg-red-50/60 p-5 text-xs leading-relaxed">
              <div className="flex items-center gap-2 font-bold text-red-800">
                <XCircle className="h-4 w-4 shrink-0" />
                <span>Reactive Trap (Avoid)</span>
              </div>
              <p className="mt-2 text-slate-800">{crisis.weakReaction}</p>
            </div>

            <div className="border border-emerald-200 bg-emerald-50/70 p-5 text-xs leading-relaxed">
              <div className="flex items-center gap-2 font-bold text-emerald-900">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Recommended Integrated PM Response</span>
              </div>
              <p className="mt-2 text-slate-800">{crisis.recommendedResponse}</p>
            </div>
          </div>
        )}
      </div>

      {/* Capstone Quiz Check Q15 */}
      <div className="mt-10">
        <QuizCheckCard quiz={QUIZ_CHECKS[4]} />
      </div>
    </div>
  );
}
