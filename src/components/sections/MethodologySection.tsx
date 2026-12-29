import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import { METHODOLOGY_SCENARIOS } from '../../data/simulationData';

interface MethodologySectionProps {
  presenterLabel: string;
  onJumpNext: () => void;
}

const COMPARISON_ROWS = [
  { criterion: 'Scope & Requirements', predictive: 'Defined & baselined early', agile: 'Evolving prioritized backlog', hybrid: 'Fixed core + flexible digital layers' },
  { criterion: 'Planning Rhythm', predictive: 'Upfront detailed plan', agile: 'Rolling-wave sprint planning', hybrid: 'Master roadmap + 2-week sprints' },
  { criterion: 'Change Handling', predictive: 'Formal CCB & baselines', agile: 'Backlog reprioritization', hybrid: 'CCB for infra · PO for UX features' },
  { criterion: 'Delivery Cadence', predictive: 'Milestone / end-of-phase', agile: 'Frequent usable increments', hybrid: 'Phased gates + iterative releases' },
  { criterion: 'Stakeholder Involvement', predictive: 'Heavy at initiation & sign-off', agile: 'Continuous (every sprint review)', hybrid: 'Tailored by workstream risk' },
  { criterion: 'Quality & Acceptance', predictive: 'Formal phase inspection', agile: 'Continuous DoD & automated tests', hybrid: 'Regulatory audits + sprint reviews' },
  { criterion: 'Contract Fit', predictive: 'Firm Fixed-Price EPC', agile: 'Capped T&M / outcome-based', hybrid: 'Fixed infra + agile software track' },
  { criterion: 'Best Context', predictive: 'Clear specs, high rework cost', agile: 'Uncertain UX, fast feedback value', hybrid: 'Mixed physical + digital programs' },
];

const HYBRID_PATTERNS = [
  { title: '1. Adaptive → Predictive', desc: 'Explore concept in Agile sprints first, then lock engineering and roll out predictively.' },
  { title: '2. Simultaneous Tracks', desc: 'Run construction predictively while software teams build EHR features in parallel sprints.' },
  { title: '3. Mostly Predictive + Agile', desc: 'Hospital infrastructure with one iterative patient-portal component.' },
  { title: '4. Mostly Agile + Predictive', desc: 'Digital health product with a formal regulatory compliance & security audit gate.' },
];

export default function MethodologySection({
  presenterLabel,
  onJumpNext,
}: MethodologySectionProps) {
  const [selectedScenarioId, setSelectedScenarioId] = useState(METHODOLOGY_SCENARIOS[2].id);
  const [userPick, setUserPick] = useState<'Predictive' | 'Agile' | 'Hybrid' | null>(null);

  const scenario =
    METHODOLOGY_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? METHODOLOGY_SCENARIOS[0];

  const handleSelectScenario = (id: string) => {
    setSelectedScenarioId(id);
    setUserPick(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeader
        code="10"
        dimension="Tailoring & Delivery Approaches"
        weeksLabel="Week 14 · PMBOK® 8 Ch. 4"
        cloIds={['CLO 3', 'CLO 4', 'CLO 5']}
        presenterLabel={presenterLabel}
        title="Predictive, Agile & Hybrid: Tailoring to Context"
        lead="There is no universally superior methodology. PMBOK® 8th Edition guides teams to tailor delivery approaches based on deliverable stability, project complexity, and organizational readiness."
        framework={{
          what: 'Predictive (plan-driven), Agile (adaptive/iterative), and Hybrid combinations, plus the Inverted Triangle concept.',
          why: 'Forcing rigid waterfall on evolving patient UX wastes rework; forcing pure Agile on radiation shielding invites safety disasters.',
          how: 'Compare all 8 operational criteria below and test your tailoring judgment across 3 hospital workstreams.',
          application: 'Our Smart Public Healthcare Facility combines Predictive engineering gates with Agile digital patient services.',
          connection: 'Mirrors Case Study 1 (Smart Citizen hybrid pivot after Year 1, Sec. 13).',
          lesson: 'Tailoring beats dogma: choose the governance rigor each deliverable’s uncertainty actually demands.',
        }}
        onJumpNext={onJumpNext}
        nextLabel="Value & SDGs"
      />

      {/* Inverted Triangle Concept (PMBOK 8 Fig 4-3) */}
      <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="border border-slate-200 bg-white p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
            Predictive · Plan-Driven
          </p>
          <h3 className="mt-1 text-lg font-bold text-[#0B1730]">Fixed Scope → Variable Time & Cost</h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Physical hospital blueprints and safety compliance fix <strong>what must be built</strong>. Plans estimate the schedule and cost required to satisfy those specifications completely.
          </p>
        </div>
        <div className="border border-[#0B1730] bg-[#0B1730] p-6 text-white">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
            Agile · Inverted Triangle
          </p>
          <h3 className="mt-1 text-lg font-bold">Fixed Time & Cost → Variable Scope</h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Teams commit to fixed 2-week sprints and capped funding, then prioritize the <strong>highest-value backlog features</strong> first based on continuous user feedback.
          </p>
        </div>
      </div>

      {/* Interactive 3-Scenario Decision Simulator */}
      <div className="border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              Interactive Decision Simulator
            </p>
            <h3 className="mt-1 text-xl font-bold text-[#0B1730]">
              Which Delivery Approach Fits Best?
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {METHODOLOGY_SCENARIOS.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSelectScenario(sc.id)}
                className={`border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  sc.id === scenario.id
                    ? 'border-[#0B1730] bg-[#0B1730] text-white'
                    : 'border-slate-300 text-slate-700 hover:border-blue-600'
                }`}
              >
                Scenario {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h4 className="text-lg font-bold text-[#0B1730]">{scenario.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{scenario.context}</p>

            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Pick the Best Approach:
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-2.5">
              {(['Predictive', 'Agile', 'Hybrid'] as const).map((choice) => {
                const picked = userPick === choice;
                const isBest = choice === scenario.recommended;
                let cls = 'border-slate-300 bg-slate-50 text-slate-800 hover:border-blue-600';
                if (userPick && isBest) cls = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold';
                else if (userPick && picked && !isBest) cls = 'border-amber-500 bg-amber-50 text-amber-950';
                return (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => setUserPick(choice)}
                    className={`border py-3 text-center text-xs font-semibold transition-colors ${cls}`}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border border-slate-200 bg-slate-50/70 p-5 lg:col-span-6">
            {userPick ? (
              <div className="space-y-3 text-xs leading-relaxed">
                <div className="flex items-center gap-2 font-bold text-[#0B1730]">
                  <CheckCircle2 className={`h-4 w-4 ${userPick === scenario.recommended ? 'text-emerald-700' : 'text-amber-700'}`} />
                  <span>
                    {userPick === scenario.recommended
                      ? `Spot on — ${scenario.recommended} fits best.`
                      : `Recommended: ${scenario.recommended} (you selected ${userPick}).`}
                  </span>
                </div>
                <p className="text-slate-700">{scenario.reason}</p>
                <div className="border-t border-slate-200 pt-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Tailored Practices
                  </p>
                  <p className="mt-1 font-medium text-[#0B1730]">
                    {scenario.keyPractices.join(' · ')}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex h-full items-center justify-center text-center text-xs text-slate-500">
                Choose Predictive, Agile, or Hybrid to reveal the tailoring rationale and practical controls.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 8-Criteria Comparison Table */}
      <div className="mt-10 overflow-x-auto border border-slate-200 bg-white">
        <table className="w-full min-w-[680px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
              <th className="px-4 py-3 w-44">Criterion</th>
              <th className="px-4 py-3">Predictive</th>
              <th className="px-4 py-3">Agile</th>
              <th className="px-4 py-3 bg-blue-50/70 text-blue-900">Hybrid</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.criterion} className="hover:bg-slate-50/60">
                <td className="px-4 py-2.5 font-semibold text-[#0B1730]">{row.criterion}</td>
                <td className="px-4 py-2.5 text-slate-600">{row.predictive}</td>
                <td className="px-4 py-2.5 text-slate-600">{row.agile}</td>
                <td className="px-4 py-2.5 bg-blue-50/30 font-medium text-[#0B1730]">{row.hybrid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 4 Hybrid Patterns Strip */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HYBRID_PATTERNS.map((hp) => (
          <div key={hp.title} className="border-t border-slate-300 pt-3">
            <h4 className="text-sm font-bold text-[#0B1730]">{hp.title}</h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{hp.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
