import { useState } from 'react';
import { ArrowRight, AlertTriangle } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import {
  COURSE_CASE_STUDIES,
  ERP_BUDGET_ITEMS,
  ERP_BUDGET_SUMMARY,
  ERP_CPM_TASKS,
} from '../../data/caseStudies';

interface CaseStudiesSectionProps {
  presenterLabel: string;
  onJumpNext: () => void;
}

export default function CaseStudiesSection({
  presenterLabel,
  onJumpNext,
}: CaseStudiesSectionProps) {
  const [selectedCaseId, setSelectedCaseId] = useState<string>('university-erp');
  const [showCriticalOnly, setShowCriticalOnly] = useState<boolean>(false);

  const activeCase =
    COURSE_CASE_STUDIES.find((c) => c.id === selectedCaseId) ?? COURSE_CASE_STUDIES[0];

  const displayedTasks = showCriticalOnly
    ? ERP_CPM_TASKS.filter((t) => t.critical)
    : ERP_CPM_TASKS;

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeader
        code="13"
        dimension="Real-World Evidence"
        weeksLabel="Case Discussions 1–3"
        cloIds={['CLO 1', 'CLO 2', 'CLO 3', 'CLO 4', 'CLO 5']}
        presenterLabel={presenterLabel}
        title="Applied Course Case Studies (Actual MP7102 Data)"
        lead="Unlike our illustrative healthcare simulation, all figures below come directly from the three official case study PDFs assigned in MP7102—proving that governance, quality gates, and schedule math govern real transformations."
        framework={{
          what: 'Structured analysis of Smart Citizen, School SMS (PKR 15M), and University Enterprise ERP (PKR 460M).',
          why: 'Grounding theory in authentic Pakistan-contextualized cases reveals real multi-vendor, FX, regulatory, and adoption trade-offs.',
          how: 'Switch tabs between all three cases; inspect the interactive 23-month CPM schedule and PKR 460M Month-6 reserve exposure for University ERP.',
          application: 'Shows how identical PMBOK® 8 discipline governs public digital services, schools, universities, and hospitals alike.',
          connection: 'Reinforces Risk (Sec. 4), Procurement (Sec. 5), Quality (Sec. 11), and EVM/Reserve Control (Sec. 9).',
          lesson: 'In University ERP, discovering the 23-month critical path vs 20-month target early—and protecting reserves—is decisive leadership.',
        }}
        onJumpNext={onJumpNext}
        nextLabel="CLO Mapping"
      />

      {/* Case Selector Tabs */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {COURSE_CASE_STUDIES.map((cs) => {
          const active = cs.id === activeCase.id;
          return (
            <button
              key={cs.id}
              type="button"
              onClick={() => setSelectedCaseId(cs.id)}
              className={`border p-4 text-left transition-colors ${
                active
                  ? 'border-[#0B1730] bg-[#0B1730] text-white'
                  : 'border-slate-200 bg-white text-slate-900 hover:border-blue-500'
              }`}
            >
              <p className={`text-[11px] font-mono ${active ? 'text-sky-300' : 'text-blue-700'}`}>
                {cs.label}
              </p>
              <p className="mt-1 text-base font-bold leading-snug">{cs.title}</p>
              <p className={`mt-1 text-xs line-clamp-2 ${active ? 'text-slate-300' : 'text-slate-600'}`}>
                {cs.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Structured 8-Part Case Brief */}
      <div className="mt-6 border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-[11px] font-mono font-semibold text-blue-700">
              Source: {activeCase.sourceDoc}
            </p>
            <h3 className="mt-1 text-2xl font-bold text-[#0B1730]">{activeCase.title}</h3>
          </div>
          <span className="font-mono text-xs font-semibold text-slate-600">
            {activeCase.closLinked.join(' · ')}
          </span>
        </div>

        {/* Scale Metrics Strip */}
        <div className="mt-5 grid grid-cols-2 gap-4 border-b border-slate-100 pb-5 sm:grid-cols-4">
          {activeCase.scaleStats.map((st) => (
            <div key={st.label}>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                {st.label}
              </p>
              <p className="mt-1 font-mono text-base font-bold text-[#0B1730] tabular-nums">
                {st.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 text-xs leading-relaxed">
          <div className="space-y-5 lg:col-span-6">
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                1. Context & 2. Core Problem
              </h4>
              <p className="mt-1.5 text-slate-700">{activeCase.context}</p>
              <p className="mt-2 font-medium text-[#0B1730]">{activeCase.problem}</p>
            </div>

            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                3. Key Challenges
              </h4>
              <ul className="mt-2 space-y-1.5 text-slate-700">
                {activeCase.keyChallenges.map((c) => (
                  <li key={c}>· {c}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                4. Applied PM Concepts & 5. Strategic Decisions
              </h4>
              <p className="mt-1.5 font-medium text-slate-600">
                {activeCase.pmConcepts.join(' · ')}
              </p>
              <ul className="mt-2.5 space-y-2 text-slate-800">
                {activeCase.strategicDecisions.map((d) => (
                  <li key={d} className="flex gap-2">
                    <ArrowRight className="h-3.5 w-3.5 text-blue-700 shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                6. Lessons Learned
              </h4>
              <ul className="mt-1.5 space-y-1 text-slate-700">
                {activeCase.lessonsLearned.map((l) => (
                  <li key={l}>· {l}</li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-700">
                Connection to Smart Healthcare Facility Simulation
              </p>
              <p className="mt-1 text-slate-800">{activeCase.healthcareConnection}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Deep-Dive for University ERP (Exact CPM 23-mo + PKR 460M Budget) */}
      {activeCase.id === 'university-erp' && (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* CPM Bar Visualization */}
          <div className="border border-slate-200 bg-white p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-red-700">
                  Critical Path = 23 Months vs 20-Month Target (+3 mo shortfall)
                </p>
                <h4 className="text-base font-bold text-[#0B1730]">
                  University ERP Network Schedule (Tasks A–O)
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setShowCriticalOnly((p) => !p)}
                className="border border-slate-300 px-3 py-1 text-[11px] font-semibold text-slate-700 hover:border-blue-600"
              >
                {showCriticalOnly ? 'Show All 15 Tasks' : 'Critical Path Only'}
              </button>
            </div>

            <div className="mt-4 overflow-x-auto">
              <div className="min-w-[480px] space-y-1.5">
                {/* 20-month target header marker */}
                <div className="relative mb-2 flex items-center text-[10px] font-mono text-slate-500">
                  <span>M0</span>
                  <span className="ml-auto mr-[13%] text-amber-700 font-bold">Target M20</span>
                  <span className="text-red-700 font-bold">M23</span>
                </div>
                {displayedTasks.map((t) => {
                  const leftPct = (t.es / 23) * 100;
                  const widthPct = (t.duration / 23) * 100;
                  return (
                    <div key={t.id} className="grid grid-cols-12 items-center gap-2 text-[11px]">
                      <div className="col-span-4 truncate pr-2">
                        <span className="font-mono font-bold text-slate-800 mr-1.5">{t.id}</span>
                        <span className="text-slate-600">{t.name}</span>
                      </div>
                      <div className="relative col-span-7 h-4 bg-slate-100">
                        {/* Target 20m vertical line */}
                        <div
                          className="absolute inset-y-0 w-px bg-amber-600/80 z-10"
                          style={{ left: `${(20 / 23) * 100}%` }}
                        />
                        <div
                          className={`absolute inset-y-0.5 flex items-center justify-center text-[9px] font-mono font-bold text-white ${
                            t.critical ? 'bg-red-700' : 'bg-[#1D4ED8]'
                          }`}
                          style={{ left: `${leftPct}%`, width: `${Math.max(widthPct, 4)}%` }}
                          title={`${t.name}: M${t.es}–M${t.ef} (${t.duration} mo, Float: ${t.float} mo)`}
                        >
                          {t.duration}m
                        </div>
                      </div>
                      <div className="col-span-1 text-right font-mono text-[10px] text-slate-500 tabular-nums">
                        {t.float === 0 ? 'CP' : `+${t.float}`}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <p className="mt-3 text-[11px] text-slate-500">
              Red = Critical Path (0 float, 23 months total). Blue = Non-critical tasks with float. Amber line = 20-month academic cycle deadline.
            </p>
          </div>

          {/* Exact PKR 460M Budget + Month-6 +38M Pressure */}
          <div className="border border-slate-200 bg-white p-6 lg:col-span-5">
            <div className="border-b border-slate-100 pb-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                Actual Case Financial Plan (PKR Millions)
              </p>
              <h4 className="text-base font-bold text-[#0B1730]">
                PKR 460M Budget & Month-6 +38M Exposure
              </h4>
            </div>

            <div className="mt-3 divide-y divide-slate-100 text-xs">
              {ERP_BUDGET_ITEMS.map((item) => (
                <div key={item.category} className="flex items-baseline justify-between py-1.5 gap-2">
                  <div className="min-w-0">
                    <span className="text-slate-700">{item.category}</span>
                    {item.exposureMonth6 && (
                      <span className="ml-2 font-mono text-[10px] font-bold text-red-700">
                        +{item.exposureMonth6}M
                      </span>
                    )}
                  </div>
                  <span className="font-mono font-semibold text-[#0B1730] tabular-nums shrink-0">
                    {item.planned}M
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-1.5 border-t border-slate-200 pt-3 text-xs font-mono tabular-nums">
              <div className="flex justify-between">
                <span className="text-slate-600 font-sans">Direct Project Work</span>
                <span className="font-bold">PKR {ERP_BUDGET_SUMMARY.directWork}M</span>
              </div>
              <div className="flex justify-between text-amber-800">
                <span className="font-sans">+ Contingency Reserve (10%)</span>
                <span className="font-bold">PKR {ERP_BUDGET_SUMMARY.contingencyReserve}M</span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-1">
                <span className="text-[#0B1730] font-sans font-bold">Cost Baseline</span>
                <span className="font-bold">PKR {ERP_BUDGET_SUMMARY.costBaseline}M</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span className="font-sans">+ Management Reserve</span>
                <span>PKR {ERP_BUDGET_SUMMARY.managementReserve}M</span>
              </div>
              <div className="flex justify-between border-t border-slate-300 pt-1.5 text-sm text-[#0B1730]">
                <span className="font-sans font-bold">Total Approved Cap</span>
                <span className="font-bold">PKR {ERP_BUDGET_SUMMARY.totalBudget}M</span>
              </div>
            </div>

            <div className="mt-4 border border-red-200 bg-red-50/70 p-3 text-[11px] leading-relaxed text-red-950 flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-red-700 shrink-0 mt-0.5" />
              <span>
                <strong>Month-6 Alert:</strong> Vendor (+18M) + FX (+12M) + Migration (+8M) = <strong>+PKR 38M</strong>, completely depleting the PKR 38M Contingency Reserve if unmitigated!
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
