import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldCheck } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import QuizCheckCard from '../QuizCheckCard';
import { QUIZ_CHECKS } from '../../data/courseData';

interface FundamentalsSectionProps {
  presenterLabel: string;
  onJumpNext: () => void;
}

const ORG_STRUCTURES = [
  { name: 'Functional', authority: 'Low', resources: 'Low', role: 'Coordinator / Expediter', level: 1 },
  { name: 'Weak Matrix', authority: 'Low', resources: 'Low', role: 'Part-time PM', level: 2 },
  { name: 'Balanced Matrix', authority: 'Low–Moderate', resources: 'Low–Moderate', role: 'Shared Authority', level: 3 },
  { name: 'Strong Matrix', authority: 'Moderate–High', resources: 'Moderate–High', role: 'Full-time PM', level: 4 },
  { name: 'Projectized', authority: 'High–Almost Total', resources: 'High', role: 'Full-time PM', level: 5 },
];

export default function FundamentalsSection({
  presenterLabel,
  onJumpNext,
}: FundamentalsSectionProps) {
  const [scopePct, setScopePct] = useState(100);
  const [scheduleMonths, setScheduleMonths] = useState(18);
  const [budgetPKR, setBudgetPKR] = useState(600);
  const [contextTab, setContextTab] = useState<'eef' | 'opa'>('eef');

  // Simple illustrative trade-off computation for the Iron Triangle simulator
  // Baseline: Scope 100%, Schedule 18 mo, Budget 600M PKR
  const demandIndex = scopePct / 100;
  const capacityIndex = (scheduleMonths / 18) * 0.45 + (budgetPKR / 600) * 0.55;
  const balanceRatio = capacityIndex / demandIndex;

  let qualityStatus: 'Nominal' | 'Watch' | 'Critical' = 'Nominal';
  let qualitySummary = 'Balanced baseline: Scope, time, and funding support safe clinical delivery and full testing.';
  if (balanceRatio < 0.82) {
    qualityStatus = 'Critical';
    qualitySummary = 'High failure risk: Overloaded scope against constrained time/funding pushes teams to cut QA, safety testing, or staff training.';
  } else if (balanceRatio < 0.96) {
    qualityStatus = 'Watch';
    qualitySummary = 'Constraint tension: Requires schedule optimization, contingency monitoring, or formal descoping via change control.';
  }

  const handleResetTriangle = () => {
    setScopePct(100);
    setScheduleMonths(18);
    setBudgetPKR(600);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeader
        code="03"
        dimension="PM Fundamentals & Context"
        weeksLabel="Weeks 1–2 · L1–L5"
        cloIds={['CLO 3', 'CLO 5']}
        presenterLabel={presenterLabel}
        title="Foundations: Success, Trade-Offs & Project Context"
        lead="A project is a temporary initiative in a unique context undertaken to create value. Understanding constraints, organizational environment, and scope integrity sets the foundation before execution begins."
        framework={{
          what: 'Core PM definitions, Project vs PM Success, the Iron Triangle, EEFs/OPAs, organizational structures, ethics, and scope control.',
          why: 'Treating projects as isolated technical builds ignores organizational realities and causes silent scope creep.',
          how: 'Test live constraints in the Iron Triangle simulator below and compare how context factors differ from process assets.',
          application: 'Expanding our hospital simulation from 100% to 130% scope without raising the PKR 600M illustrative budget or 18-month timeline threatens clinical safety.',
          connection: 'Links directly to Risk (Sec. 4), Procurement (Sec. 5), and Integrated Change Control (Sec. 9).',
          lesson: 'Adapt to EEFs, leverage and update OPAs, and evaluate every trade-off holistically.',
        }}
        onJumpNext={onJumpNext}
        nextLabel="Risk Management"
      />

      {/* Part A: Interactive Iron Triangle Simulator */}
      <div className="border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              Interactive Simulation · Illustrative Baseline
            </p>
            <h3 className="mt-1 text-xl font-bold text-[#0B1730]">
              The Iron Triangle & Quality Pressure Simulator
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Adjust scope, schedule, or budget for the hypothetical Smart Public Healthcare Facility to see immediate trade-off pressure on quality and value.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetTriangle}
            className="border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-700"
          >
            Reset Baseline
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Dynamic SVG Triangle Stage */}
          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <svg
              viewBox="0 0 320 260"
              className="w-full max-w-[320px] h-auto"
              role="img"
              aria-label="Interactive Iron Triangle diagram showing Scope, Schedule, Cost, and Quality"
            >
              {/* Dynamic triangle vertices scaled by sliders */}
              {(() => {
                const topY = 128 - (scopePct / 140) * 96;
                const leftX = 160 - (scheduleMonths / 24) * 130;
                const rightX = 160 + (budgetPKR / 850) * 130;
                const baseY = 222;
                const strokeColor =
                  qualityStatus === 'Nominal'
                    ? '#1D4ED8'
                    : qualityStatus === 'Watch'
                      ? '#D97706'
                      : '#DC2626';
                const fillColor =
                  qualityStatus === 'Nominal'
                    ? 'rgba(29,78,216,0.08)'
                    : qualityStatus === 'Watch'
                      ? 'rgba(217,119,6,0.10)'
                      : 'rgba(220,38,38,0.10)';

                return (
                  <>
                    {/* Baseline ghost outline */}
                    <polygon
                      points="160,59 62,222 252,222"
                      fill="none"
                      stroke="#CBD5E1"
                      strokeDasharray="4 4"
                      strokeWidth="1.5"
                    />
                    {/* Live triangle */}
                    <polygon
                      points={`160,${topY} ${leftX},${baseY} ${rightX},${baseY}`}
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth="2.5"
                    />
                    {/* Center Quality Indicator */}
                    <text
                      x="160"
                      y="162"
                      textAnchor="middle"
                      fill={strokeColor}
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      QUALITY: {qualityStatus.toUpperCase()}
                    </text>
                    <text
                      x="160"
                      y="178"
                      textAnchor="middle"
                      fill="#475569"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      Balance {Math.round(balanceRatio * 100)}%
                    </text>
                    {/* Vertex markers */}
                    <circle cx="160" cy={topY} r="5" fill={strokeColor} />
                    <circle cx={leftX} cy={baseY} r="5" fill={strokeColor} />
                    <circle cx={rightX} cy={baseY} r="5" fill={strokeColor} />
                    {/* Labels */}
                    <text x="160" y={Math.max(18, topY - 12)} textAnchor="middle" fill="#0B1730" fontSize="11" fontWeight="700">
                      SCOPE {scopePct}%
                    </text>
                    <text x={Math.max(46, leftX)} y="246" textAnchor="middle" fill="#0B1730" fontSize="11" fontWeight="700">
                      TIME {scheduleMonths} mo
                    </text>
                    <text x={Math.min(272, rightX)} y="246" textAnchor="middle" fill="#0B1730" fontSize="11" fontWeight="700">
                      COST PKR {budgetPKR}M
                    </text>
                  </>
                );
              })()}
            </svg>
            <p className="mt-1 text-[11px] text-slate-500">
              Dashed outline = Approved baseline (100% · 18 mo · PKR 600M illustrative)
            </p>
          </div>

          {/* Sliders & Feedback Deck */}
          <div className="space-y-5 lg:col-span-7">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-800">
                <label htmlFor="scope-slider">Project Scope (Beds, Wings & EHR Modules)</label>
                <span className="font-mono text-blue-700 tabular-nums">{scopePct}%</span>
              </div>
              <input
                id="scope-slider"
                type="range"
                min={70}
                max={140}
                step={5}
                value={scopePct}
                onChange={(e) => setScopePct(Number(e.target.value))}
                className="mt-2 w-full accent-[#1D4ED8]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-800">
                <label htmlFor="schedule-slider">Target Schedule (Months to Handover)</label>
                <span className="font-mono text-blue-700 tabular-nums">{scheduleMonths} months</span>
              </div>
              <input
                id="schedule-slider"
                type="range"
                min={12}
                max={24}
                step={1}
                value={scheduleMonths}
                onChange={(e) => setScheduleMonths(Number(e.target.value))}
                className="mt-2 w-full accent-[#1D4ED8]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-800">
                <label htmlFor="budget-slider">Approved Budget Cap (PKR Millions · Illustrative)</label>
                <span className="font-mono text-blue-700 tabular-nums">PKR {budgetPKR}M</span>
              </div>
              <input
                id="budget-slider"
                type="range"
                min={420}
                max={840}
                step={20}
                value={budgetPKR}
                onChange={(e) => setBudgetPKR(Number(e.target.value))}
                className="mt-2 w-full accent-[#1D4ED8]"
              />
            </div>

            <div
              className={`border p-4 text-xs leading-relaxed ${
                qualityStatus === 'Nominal'
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                  : qualityStatus === 'Watch'
                    ? 'border-amber-200 bg-amber-50/80 text-amber-950'
                    : 'border-red-200 bg-red-50/80 text-red-950'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold">
                {qualityStatus === 'Nominal' ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                ) : (
                  <AlertTriangle
                    className={`h-4 w-4 shrink-0 ${qualityStatus === 'Watch' ? 'text-amber-700' : 'text-red-700'}`}
                  />
                )}
                <span>
                  {qualityStatus === 'Nominal'
                    ? 'NOMINAL — Sustainable Trade-Off Balance'
                    : qualityStatus === 'Watch'
                      ? 'WATCH — Constraint Tension Detected'
                      : 'CRITICAL — Unbalanced Triangle'}
                </span>
              </div>
              <p className="mt-1.5">{qualitySummary}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Project Success vs PM Success (PMBOK 8 Classic Contrasts) */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="border-t-2 border-[#0B1730] bg-white p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
            PMBOK® 8 Contrast · Outcome Effectiveness
          </p>
          <h3 className="mt-1.5 text-lg font-bold text-[#0B1730]">
            Sydney Opera House — Project Success
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Planned at <strong>AUS$7M / 4 years</strong>, delivered at <strong>AUS$102M / 14 years</strong>. Weak process efficiency—yet an enduring cultural and economic icon delivering massive long-term value.
          </p>
        </div>

        <div className="border-t-2 border-slate-400 bg-white p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
            PMBOK® 8 Contrast · Process Efficiency
          </p>
          <h3 className="mt-1.5 text-lg font-bold text-[#0B1730]">
            Montreal Highway 15 Overpass (2016)
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Well-managed <strong>CA$11M</strong> build demolished after roughly <strong>1 year</strong> due to strategic misalignment with a larger interchange plan. Efficient execution without lasting outcome value.
          </p>
        </div>
      </div>

      {/* Part C: EEFs vs OPAs + Organizational Structures */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border border-slate-200 bg-white p-6 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-[#0B1730]">
              Project Environment: EEFs vs OPAs
            </h3>
            <div className="flex border border-slate-200 text-xs">
              <button
                type="button"
                onClick={() => setContextTab('eef')}
                className={`px-3 py-1 font-semibold ${
                  contextTab === 'eef' ? 'bg-[#0B1730] text-white' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                EEFs (Adapt)
              </button>
              <button
                type="button"
                onClick={() => setContextTab('opa')}
                className={`px-3 py-1 font-semibold ${
                  contextTab === 'opa' ? 'bg-[#0B1730] text-white' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                OPAs (Use & Update)
              </button>
            </div>
          </div>

          {contextTab === 'eef' ? (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs leading-relaxed">
              <div>
                <p className="font-semibold text-blue-700 uppercase tracking-wide text-[11px]">Internal EEFs</p>
                <ul className="mt-2 space-y-1.5 text-slate-700">
                  <li>· Organizational culture & leadership</li>
                  <li>· Existing IT infrastructure & capacity</li>
                  <li>· Resource availability & skill mix</li>
                  <li>· Internal governance & structure</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-blue-700 uppercase tracking-wide text-[11px]">External EEFs</p>
                <ul className="mt-2 space-y-1.5 text-slate-700">
                  <li>· Health & radiation regulations</li>
                  <li>· USD/PKR FX & market inflation</li>
                  <li>· Weather & monsoon conditions</li>
                  <li>· Public health standards & politics</li>
                </ul>
              </div>
              <p className="sm:col-span-2 border-t border-slate-100 pt-3 text-slate-600">
                <strong className="text-[#0B1730]">Rule of thumb (Lecture 2):</strong> EEFs are conditions outside direct PM control—you adapt your plan to them.
              </p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs leading-relaxed">
              <div>
                <p className="font-semibold text-blue-700 uppercase tracking-wide text-[11px]">Policies & Procedures</p>
                <ul className="mt-2 space-y-1.5 text-slate-700">
                  <li>· PMO templates & WBS checklists</li>
                  <li>· Change control & CCB procedures</li>
                  <li>· Procurement & bidding standards</li>
                  <li>· Quality inspection protocols</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-blue-700 uppercase tracking-wide text-[11px]">Knowledge Repositories</p>
                <ul className="mt-2 space-y-1.5 text-slate-700">
                  <li>· Past hospital lessons learned</li>
                  <li>· Historical cost & risk databases</li>
                  <li>· Issue & defect tracking logs</li>
                  <li>· Previous vendor performance files</li>
                </ul>
              </div>
              <p className="sm:col-span-2 border-t border-slate-100 pt-3 text-slate-600">
                <strong className="text-[#0B1730]">Rule of thumb (Lecture 2):</strong> OPAs are internal assets you leverage—and enrich with new lessons throughout the project.
              </p>
            </div>
          )}
        </div>

        <div className="border border-slate-200 bg-white p-6 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-[#0B1730]">
              Organizational Structure & PM Authority
            </h3>
            <span className="text-[11px] font-medium text-slate-500">Lecture 2 Spectrum</span>
          </div>
          <div className="mt-4 space-y-2.5">
            {ORG_STRUCTURES.map((org) => (
              <div key={org.name} className="grid grid-cols-12 items-center gap-2 text-xs">
                <div className="col-span-4 font-semibold text-slate-900">{org.name}</div>
                <div className="col-span-5 h-2.5 bg-slate-100">
                  <div
                    className="h-full bg-[#1D4ED8]"
                    style={{ width: `${org.level * 20}%` }}
                  />
                </div>
                <div className="col-span-3 text-right text-[11px] text-slate-600 truncate">
                  {org.authority}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600">
            <ShieldCheck className="mr-1.5 inline h-3.5 w-3.5 text-blue-700" />
            Public healthcare initiatives often run as a <strong>Balanced-to-Strong Matrix</strong>, making stakeholder influence and clear governance critical when staff are shared with live hospitals.
          </p>
        </div>
      </div>

      {/* Part D: Scope Integrity + Ethics Callout */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="border-t border-slate-300 pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">Scope Integrity</p>
          <h4 className="mt-1 text-base font-bold text-[#0B1730]">Scope Creep vs Gold Plating</h4>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            <strong>Scope creep</strong> is uncontrolled expansion from sponsor or stakeholder requests without adjusting baselines. <strong>Gold plating</strong> is unrequested extra features added by the team itself. Both erode control.
          </p>
        </div>
        <div className="border-t border-slate-300 pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">Ethical Practice</p>
          <h4 className="mt-1 text-base font-bold text-[#0B1730]">Responsibility, Honesty & Fairness</h4>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            In public healthcare builds, ethical leadership means transparent vendor scoring, honest reporting of delays or defects, and refusing shortcuts that compromise patient safety.
          </p>
        </div>
        <div className="border-t border-slate-300 pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">PMI Talent Triangle</p>
          <h4 className="mt-1 text-base font-bold text-[#0B1730]">Beyond Technical Schedules</h4>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            As tested in Quiz Q12, strong project managers combine <strong>Ways of Working</strong> with <strong>Power Skills</strong> (conflict, communication) and <strong>Business Acumen</strong>.
          </p>
        </div>
      </div>

      {/* Part E: Quick Knowledge Check from Course Quiz */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <QuizCheckCard quiz={QUIZ_CHECKS[0]} compact />
        <QuizCheckCard quiz={QUIZ_CHECKS[3]} compact />
      </div>
    </div>
  );
}
