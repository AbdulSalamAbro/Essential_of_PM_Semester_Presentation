import { useState } from 'react';
import { ShieldAlert, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import QuizCheckCard from '../QuizCheckCard';
import {
  HEALTHCARE_RISKS,
  IMPACT_SCALE,
  PROB_SCALE,
  type RiskItem,
} from '../../data/simulationData';
import { QUIZ_CHECKS } from '../../data/courseData';

interface RiskSectionProps {
  presenterLabel: string;
  onJumpNext: () => void;
}

const KNOWN_UNKNOWN_GRID = [
  {
    title: 'Known–Known',
    tag: 'Facts & Requirements',
    tone: 'bg-slate-50 border-slate-200',
    desc: 'Confirmed seismic building code, fixed hospital bed count, licensed medical standards.',
    action: 'Document in Scope Baseline & Specs (not a risk).',
  },
  {
    title: 'Known–Unknown',
    tag: 'Identified Risks',
    tone: 'bg-blue-50/60 border-blue-200',
    desc: 'Imported MRI shipping delay, USD/PKR FX volatility, monsoon excavation flooding.',
    action: 'Track in Risk Register · fund with Contingency Reserve.',
  },
  {
    title: 'Unknown–Known',
    tag: 'Hidden Knowledge',
    tone: 'bg-amber-50/60 border-amber-200',
    desc: 'Silenced clinician workflow constraint discovered only during commissioning.',
    action: 'Surface via stakeholder workshops & expert reviews.',
  },
  {
    title: 'Unknown–Unknown',
    tag: 'Emergent / Black Swan',
    tone: 'bg-[#0B1730] text-white border-[#0B1730]',
    desc: 'Global supply shock, sudden pandemic demand pivot, unexpected geopolitical trade freeze.',
    action: 'Build resilience · governed by Management Reserve.',
  },
];

const THREAT_RESPONSES = [
  { name: 'Escalate', desc: 'Move outside PM authority to Program/Sponsor level.' },
  { name: 'Avoid', desc: 'Change the plan to eliminate the threat entirely (e.g., redesign out unsafe step).' },
  { name: 'Transfer', desc: 'Shift financial consequence to a third party (insurance, performance bonds, SLAs).' },
  { name: 'Mitigate', desc: 'Reduce probability or impact early (dual sourcing, mock inspections).' },
  { name: 'Accept', desc: 'Acknowledge actively (contingency reserve) or passively (no upfront action).' },
];

const OPPORTUNITY_RESPONSES = [
  { name: 'Escalate', desc: 'Elevate strategic upside beyond project boundaries to Portfolio/Sponsor.' },
  { name: 'Exploit', desc: 'Ensure the opportunity definitely happens (e.g., sign university MoU early).' },
  { name: 'Share', desc: 'Partner with another entity best able to capture shared value (donor solar co-funding).' },
  { name: 'Enhance', desc: 'Increase probability or positive impact through proactive investment.' },
  { name: 'Accept', desc: 'Take advantage if it arises without actively spending upfront budget.' },
];

function getCellTone(pLevel: number, iLevel: number, type: 'Threat' | 'Opportunity') {
  const score = PROB_SCALE[pLevel - 1].val * IMPACT_SCALE[iLevel - 1].val;
  if (type === 'Opportunity') {
    if (score >= 0.2) return 'bg-emerald-600/20 border-emerald-400';
    if (score >= 0.09) return 'bg-emerald-500/10 border-emerald-200';
    return 'bg-slate-50 border-slate-200';
  }
  if (score >= 0.24) return 'bg-red-500/18 border-red-300';
  if (score >= 0.09) return 'bg-amber-400/20 border-amber-300';
  return 'bg-slate-50 border-slate-200';
}

export default function RiskSection({ presenterLabel, onJumpNext }: RiskSectionProps) {
  const [matrixMode, setMatrixMode] = useState<'Threat' | 'Opportunity'>('Threat');
  const [selectedRiskId, setSelectedRiskId] = useState<string>('R-01');
  const [responseMode, setResponseMode] = useState<'Threat' | 'Opportunity'>('Threat');

  const visibleRisks = HEALTHCARE_RISKS.filter((r) => r.type === matrixMode);
  const selectedRisk: RiskItem =
    HEALTHCARE_RISKS.find((r) => r.id === selectedRiskId) ?? HEALTHCARE_RISKS[0];

  const handleModeChange = (mode: 'Threat' | 'Opportunity') => {
    setMatrixMode(mode);
    const first = HEALTHCARE_RISKS.find((r) => r.type === mode);
    if (first) setSelectedRiskId(first.id);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeader
        code="04"
        dimension="Risk & Uncertainty Management"
        weeksLabel="Weeks 3–4 · L8–L9"
        cloIds={['CLO 1']}
        presenterLabel={presenterLabel}
        title="Navigating Uncertainty: Threats, Opportunities & Reserves"
        lead="In PMBOK® 8th Edition, risk includes both negative threats and positive opportunities. Effective risk management pairs qualitative prioritization with quantitative exposure and funded reserves."
        framework={{
          what: 'Structured identification, analysis (qualitative & quantitative), response planning, and monitoring of project uncertainty.',
          why: 'Ignoring risks until they happen converts preventable threats into costly emergencies inside the Issue Log.',
          how: 'Classify Knowns vs Unknowns, plot items on the 5×5 P&I Matrix below, and assign triggers, owners, and proportional responses.',
          application: 'Click R-01 (Imported MRI Delay) to inspect its 70% probability × 80% impact rating, illustrative EMV exposure, and dual-sourcing response.',
          connection: 'Connects directly to Procurement SLAs (Sec. 5), Cost Baselines (Sec. 9), and University ERP FX reserves (Sec. 13).',
          lesson: 'Contingency reserves handle known-unknowns inside the cost baseline; management reserves stay outside for unknown-unknowns.',
        }}
        onJumpNext={onJumpNext}
        nextLabel="Procurement"
      />

      {/* Known / Unknown Matrix (PMBOK 8 Fig 2-46) */}
      <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {KNOWN_UNKNOWN_GRID.map((item) => {
          const isDark = item.title === 'Unknown–Unknown';
          return (
            <div key={item.title} className={`border p-5 ${item.tone}`}>
              <p className={`text-[11px] font-semibold uppercase tracking-wider ${isDark ? 'text-sky-300' : 'text-blue-700'}`}>
                {item.tag}
              </p>
              <h3 className={`mt-1.5 text-base font-bold ${isDark ? 'text-white' : 'text-[#0B1730]'}`}>
                {item.title}
              </h3>
              <p className={`mt-2 text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {item.desc}
              </p>
              <p className={`mt-3 border-t pt-2.5 text-[11px] font-medium ${isDark ? 'border-white/15 text-sky-200' : 'border-slate-200 text-slate-800'}`}>
                {item.action}
              </p>
            </div>
          );
        })}
      </div>

      {/* Interactive 5×5 Probability & Impact Matrix + Selected Risk Deep Dive */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border border-slate-200 bg-white p-5 md:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-[#0B1730]">
                Interactive 5×5 Probability & Impact Matrix
              </h3>
              <p className="text-xs text-slate-600">
                PMBOK® 8 scale · Click any plotted ID to inspect trigger, exposure, and response plan.
              </p>
            </div>
            <div className="flex border border-slate-300 text-xs">
              <button
                type="button"
                onClick={() => handleModeChange('Threat')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold transition-colors ${
                  matrixMode === 'Threat'
                    ? 'bg-red-700 text-white'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                Threats (6)
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('Opportunity')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold transition-colors ${
                  matrixMode === 'Opportunity'
                    ? 'bg-emerald-700 text-white'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <TrendingUp className="h-3.5 w-3.5" />
                Opportunities (2)
              </button>
            </div>
          </div>

          {/* 5x5 Matrix Grid */}
          <div className="mt-5 overflow-x-auto">
            <div className="min-w-[460px]">
              <div className="grid grid-cols-6 gap-1.5 text-center text-[11px]">
                <div className="flex items-end justify-end pr-2 pb-1 font-mono text-[10px] text-slate-500">
                  Prob \ Impact
                </div>
                {IMPACT_SCALE.map((imp) => (
                  <div key={imp.level} className="pb-1">
                    <p className="font-semibold text-slate-800">{imp.label}</p>
                    <p className="font-mono text-[10px] text-slate-500 tabular-nums">{imp.val.toFixed(2)}</p>
                  </div>
                ))}

                {[5, 4, 3, 2, 1].map((pLevel) => {
                  const pMeta = PROB_SCALE[pLevel - 1];
                  return (
                    <div key={pLevel} className="contents">
                      <div className="flex flex-col items-end justify-center pr-2">
                        <span className="font-semibold text-slate-800">{pMeta.label}</span>
                        <span className="font-mono text-[10px] text-slate-500 tabular-nums">{pMeta.val.toFixed(2)}</span>
                      </div>
                      {IMPACT_SCALE.map((imp) => {
                        const cellRisks = visibleRisks.filter(
                          (r) => r.probability === pLevel && r.impact === imp.level
                        );
                        const score = pMeta.val * imp.val;
                        return (
                          <div
                            key={`${pLevel}-${imp.level}`}
                            className={`relative flex min-h-[62px] flex-col items-center justify-center gap-1 border p-1 ${getCellTone(
                              pLevel,
                              imp.level,
                              matrixMode
                            )}`}
                          >
                            <span className="absolute right-1 top-0.5 font-mono text-[9px] text-slate-500/80 tabular-nums">
                              {score.toFixed(2)}
                            </span>
                            {cellRisks.map((r) => {
                              const isSel = r.id === selectedRisk.id;
                              return (
                                <button
                                  key={r.id}
                                  type="button"
                                  onClick={() => setSelectedRiskId(r.id)}
                                  className={`px-2 py-0.5 font-mono text-[11px] font-bold transition-transform hover:scale-105 ${
                                    isSel
                                      ? 'bg-[#0B1730] text-white ring-2 ring-blue-500'
                                      : r.type === 'Threat'
                                        ? 'bg-red-700 text-white'
                                        : 'bg-emerald-700 text-white'
                                  }`}
                                >
                                  {r.id}
                                </button>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="mt-4 text-[11px] text-slate-500">
            Note: Risk ratings and EMV estimates shown for the Smart Public Healthcare Facility are illustrative learning data.
          </p>
        </div>

        {/* Selected Risk Inspector */}
        <div className="flex flex-col justify-between border border-slate-200 bg-white p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-[#0B1730]">{selectedRisk.id}</span>
                <span className="text-slate-300">·</span>
                <span
                  className={`text-xs font-semibold uppercase tracking-wide ${
                    selectedRisk.type === 'Threat' ? 'text-red-700' : 'text-emerald-700'
                  }`}
                >
                  {selectedRisk.type}
                </span>
              </div>
              <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                Score {selectedRisk.score.toFixed(2)}
              </span>
            </div>

            <h4 className="mt-4 text-xl font-bold text-[#0B1730]">
              {selectedRisk.title}
            </h4>
            <p className="mt-1 text-xs font-medium text-slate-500">
              {selectedRisk.category} · Owner: <span className="text-slate-800">{selectedRisk.owner}</span>
            </p>

            <div className="mt-5 grid grid-cols-3 gap-3 border-y border-slate-100 py-3 text-center">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Prob.</p>
                <p className="font-mono text-base font-bold text-[#0B1730] tabular-nums">
                  {Math.round(selectedRisk.probValue * 100)}%
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Impact</p>
                <p className="font-mono text-base font-bold text-[#0B1730] tabular-nums">
                  {Math.round(selectedRisk.impactValue * 100)}%
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Strategy</p>
                <p className="text-xs font-bold text-blue-700 mt-1">{selectedRisk.strategy}</p>
              </div>
            </div>

            <div className="mt-5 space-y-4 text-xs leading-relaxed">
              <div>
                <p className="font-semibold uppercase tracking-wider text-slate-500 text-[10px]">
                  Illustrative Exposure (Quantitative Lens)
                </p>
                <p className="mt-1 font-mono text-slate-900">{selectedRisk.emvLabel}</p>
              </div>
              <div>
                <p className="font-semibold uppercase tracking-wider text-slate-500 text-[10px]">
                  Early Warning Trigger
                </p>
                <p className="mt-1 text-slate-700">{selectedRisk.trigger}</p>
              </div>
              <div>
                <p className="font-semibold uppercase tracking-wider text-slate-500 text-[10px]">
                  Planned Response Action
                </p>
                <p className="mt-1 text-slate-800">{selectedRisk.responsePlan}</p>
              </div>
              <div className="border-t border-slate-100 pt-3 flex items-center gap-2 text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                <span>
                  <strong>Residual Risk:</strong> {selectedRisk.residualRisk}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Response Strategies + Qualitative vs Quantitative + Reserves */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-[#0B1730]">
              PMBOK® 8 Risk Response Strategies
            </h3>
            <div className="flex border border-slate-200 text-xs">
              <button
                type="button"
                onClick={() => setResponseMode('Threat')}
                className={`px-3 py-1 font-semibold ${
                  responseMode === 'Threat' ? 'bg-[#0B1730] text-white' : 'text-slate-600'
                }`}
              >
                5 Threat Responses
              </button>
              <button
                type="button"
                onClick={() => setResponseMode('Opportunity')}
                className={`px-3 py-1 font-semibold ${
                  responseMode === 'Opportunity' ? 'bg-[#0B1730] text-white' : 'text-slate-600'
                }`}
              >
                5 Opportunity Responses
              </button>
            </div>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {(responseMode === 'Threat' ? THREAT_RESPONSES : OPPORTUNITY_RESPONSES).map((res) => (
              <div key={res.name} className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:gap-4 text-xs">
                <span className="w-24 font-bold text-blue-700 shrink-0">{res.name}</span>
                <span className="text-slate-700">{res.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-slate-200 bg-white p-6 lg:col-span-5">
          <h3 className="text-base font-bold text-[#0B1730] border-b border-slate-100 pb-3">
            Reserves & Register Discipline (Lecture 7–9)
          </h3>
          <div className="mt-4 space-y-4 text-xs leading-relaxed">
            <div>
              <p className="font-semibold text-[#0B1730]">Contingency Reserve · Inside Cost Baseline</p>
              <p className="mt-1 text-slate-600">
                Covers <strong>known–unknowns</strong> identified in the Risk Register. Managed under PM authority with tracked drawdown.
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#0B1730]">Management Reserve · Outside Cost Baseline</p>
              <p className="mt-1 text-slate-600">
                Covers <strong>unknown–unknowns</strong> (emergent shocks). Part of Total Budget; requires formal Sponsor/Board approval.
              </p>
            </div>
            <div className="border-t border-slate-100 pt-3 flex items-start gap-2 text-slate-700">
              <AlertCircle className="h-4 w-4 text-blue-700 shrink-0 mt-0.5" />
              <span>
                <strong>Risk Register ≠ Issue Log:</strong> Risks <em>might</em> happen in the future; Issues <em>have already</em> occurred and need active resolution.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Knowledge Check */}
      <div className="mt-10">
        <QuizCheckCard quiz={QUIZ_CHECKS[2]} />
      </div>
    </div>
  );
}
