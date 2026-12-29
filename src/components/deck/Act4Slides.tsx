import { useState } from 'react';
import { ArrowRight, AlertTriangle } from 'lucide-react';
import { ERP_CASE_BUDGET, ERP_MONTH6_EXPOSURE } from '../../data/deckData';

/* ───────────────────────── SLIDE 4.1 ───────────────────────── */
const SCHED_TOOLS = [
  {
    id: 'cpm',
    label: 'Critical Path (CPM)',
    accent: '#2DD4BF',
    summary: 'Longest sequence of dependent activities with zero float—determines the shortest possible project duration.',
    bullets: [
      'Uses PDM dependencies: FS (most common), SS, FF, SF.',
      'Forward pass finds ES/EF; backward pass finds LS/LF & Float.',
      'Any slip on a Critical Path task directly delays final completion.',
    ],
  },
  {
    id: 'resources',
    label: 'Leveling vs Smoothing',
    accent: '#60A5FA',
    summary: 'Both balance over-allocated teams—but only one protects the deadline.',
    bullets: [
      'Resource Leveling: Delays tasks to fix overallocation; CAN extend the project end date.',
      'Resource Smoothing: Adjusts tasks strictly within float; NEVER changes the end date.',
      'Essential when specialized IT/campus staff are shared.',
    ],
  },
  {
    id: 'compression',
    label: 'Crashing vs Fast Tracking',
    accent: '#FBBF24',
    summary: 'Two ways to compress a critical path—each carries a distinct trade-off.',
    bullets: [
      'Crashing: Adds resources/overtime on critical tasks → increases COST (no rework jump if well planned).',
      'Fast Tracking: Overlaps sequential phases in parallel → increases RISK & rework.',
      'Never compress by cutting QA, testing, or safety gates.',
    ],
  },
];

export function Slide4_1() {
  const [toolId, setToolId] = useState('cpm');
  const active = SCHED_TOOLS.find((t) => t.id === toolId) ?? SCHED_TOOLS[0];

  return (
    <div className="space-y-5">
      {/* 5-Step Schedule Process Flow */}
      <div className="border border-slate-800 bg-[#0B1931] p-5">
        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-300 border-b border-slate-800 pb-3">
          Schedule Management Process Flow · Lecture 6
        </p>
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-5">
          {[
            ['01', 'Plan Schedule Mgmt', 'Policies, units & thresholds'],
            ['02', 'Define & Sequence', 'Activities & PDM links'],
            ['03', 'Estimate Durations', 'Analogous, Parametric, PERT'],
            ['04', 'Develop Schedule', 'CPM, float & baseline'],
            ['05', 'Monitor & Control', 'Track variance & recover'],
          ].map(([n, t, d], idx) => (
            <div key={n} className="border border-slate-800 bg-[#071122] p-3.5">
              <div className="flex items-center justify-between font-mono text-[10px] text-teal-300">
                <span className="font-bold">{n}</span>
                {idx < 4 && <ArrowRight className="hidden h-3 w-3 text-slate-600 sm:inline" />}
              </div>
              <p className="mt-1.5 text-xs font-bold text-white">{t}</p>
              <p className="mt-1 text-[11px] text-slate-400">{d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Schedule Tools Selector */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-2.5 lg:col-span-4">
          {SCHED_TOOLS.map((t) => {
            const isSel = t.id === active.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setToolId(t.id)}
                className={`border p-4 text-left transition-all ${
                  isSel
                    ? 'bg-[#132648] text-white'
                    : 'border-slate-800 bg-[#0B1931] text-slate-300 hover:border-slate-600'
                }`}
                style={{
                  borderTopWidth: '2px',
                  borderTopColor: t.accent,
                  borderRightColor: isSel ? t.accent : undefined,
                  borderBottomColor: isSel ? t.accent : undefined,
                  borderLeftColor: isSel ? t.accent : undefined,
                }}
              >
                <p className="text-sm font-bold text-white">{t.label}</p>
                <p className="mt-1 text-[11px] text-slate-400 line-clamp-2">{t.summary}</p>
              </button>
            );
          })}
        </div>

        <div className="border border-slate-800 bg-[#0F2140] p-6 lg:col-span-8 flex flex-col justify-center">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider" style={{ color: active.accent }}>
            Interactive Comparison · Trade-Off View
          </p>
          <h3 className="mt-1 text-2xl font-bold text-white">{active.label}</h3>
          <p className="mt-2 text-sm text-slate-300">{active.summary}</p>

          <div className="mt-5 space-y-2.5 border-t border-slate-700/80 pt-4 text-xs sm:text-sm">
            {active.bullets.map((b, i) => (
              <div key={b} className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold shrink-0 mt-0.5" style={{ color: active.accent }}>
                  0{i + 1}
                </span>
                <span className="text-slate-100 leading-relaxed">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── SLIDE 4.2 ───────────────────────── */
export function Slide4_2() {
  return (
    <div className="space-y-5">
      {/* 4-Process Finance Flow */}
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {[
          ['01', 'Plan Financial Mgmt', 'Rules, currency & reporting'],
          ['02', 'Estimate Costs', 'Analogous · Parametric · Bottom-Up'],
          ['03', 'Develop Budget', 'Cost Baseline + Reserves'],
          ['04', 'Monitor & Control', 'EVM variance & forecasting'],
        ].map(([n, t, d]) => (
          <div
            key={n}
            className="border border-slate-800 bg-[#0B1931] p-4"
            style={{ borderTop: '2px solid #FBBF24' }}
          >
            <span className="font-mono text-[10px] font-bold text-amber-300">{n}</span>
            <p className="mt-1 text-sm font-bold text-white">{t}</p>
            <p className="mt-1 text-[11px] text-slate-400">{d}</p>
          </div>
        ))}
      </div>

      {/* Bottom Split: Estimating Accuracy Funnel + EVM Reference & Lecture 7 Exercise */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="border border-slate-800 bg-[#0B1931] p-5 lg:col-span-6">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300 border-b border-slate-800 pb-3">
            Estimating Accuracy Funnel · Lecture 7
          </p>
          <div className="mt-4 space-y-4">
            {[
              { name: 'ROM (Rough Order of Magnitude)', range: '−25% to +75%', w: '100%', color: '#FB7185', note: 'Initiation · Analogous / Expert judgment' },
              { name: 'Budget Estimate', range: '−10% to +25%', w: '68%', color: '#FBBF24', note: 'Mid-Planning · Parametric models' },
              { name: 'Definitive Estimate', range: '−5% to +10%', w: '44%', color: '#34D399', note: 'Execution · Bottom-Up WBS packages' },
            ].map((tier) => (
              <div key={tier.name}>
                <div className="flex flex-wrap justify-between gap-2 text-xs">
                  <span className="font-bold text-white">{tier.name}</span>
                  <span className="font-mono font-bold tabular-nums" style={{ color: tier.color }}>
                    {tier.range}
                  </span>
                </div>
                <div className="mt-1.5 h-3.5 w-full bg-slate-900">
                  <div className="h-full" style={{ width: tier.w, backgroundColor: tier.color }} />
                </div>
                <p className="mt-1 text-[11px] text-slate-400">{tier.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-slate-800 bg-[#0F2140] p-5 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/80 pb-3">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
              EVM Quick Reference · Lecture 7 Exercise
            </span>
            <span className="font-mono text-[10px] text-slate-300 tabular-nums">
              EV=90 · PV=130 · AC=170 · BAC=150
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 text-xs">
            {[
              { label: 'CV = EV − AC', val: '−80', note: 'Over budget', bad: true },
              { label: 'SV = EV − PV', val: '−40', note: 'Behind schedule', bad: true },
              { label: 'CPI = EV / AC', val: '0.53', note: '53% cost eff.', bad: true },
              { label: 'SPI = EV / PV', val: '0.69', note: '69% pace', bad: true },
              { label: 'EAC = BAC / CPI', val: '283.3', note: 'Forecast total', bad: true },
              { label: 'ETC = EAC − AC', val: '113.3', note: 'Remaining est.', bad: false },
            ].map((m) => (
              <div key={m.label} className="border border-slate-700/70 bg-[#071122] p-3">
                <p className="font-mono text-[10px] text-slate-400">{m.label}</p>
                <p className={`mt-1 font-mono text-xl font-bold tabular-nums ${m.bad ? 'text-rose-300' : 'text-amber-300'}`}>
                  {m.val}
                </p>
                <p className="text-[10px] text-slate-400">{m.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-slate-300">
            <strong>Takeaway:</strong> CPI &lt; 1 and SPI &lt; 1 together require root-cause analysis and formal recovery—not optimism.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── SLIDE 4.3 ───────────────────────── */
export function Slide4_3() {
  return (
    <div className="space-y-5">
      {/* Top 4 Constraint KPIs */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: 'Scope Footprint', val: '8 Campuses', sub: 'SIS, Finance, HR, SC, LMS, Cloud' },
          { label: 'Users Impacted', val: '45,000', sub: 'Students · + 3,500 Employees' },
          { label: 'Target vs CPM', val: '20 mo vs 23 mo', sub: '3-mo shortfall (+6 mo miss penalty)' },
          { label: 'Fixed Budget Cap', val: 'PKR 460M', sub: 'Finance refuses cap increase' },
        ].map((k, i) => (
          <div
            key={k.label}
            className="border border-slate-800 bg-[#0B1931] p-4"
            style={{ borderTop: `2px solid ${['#38BDF8', '#60A5FA', '#FB7185', '#FBBF24'][i]}` }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{k.label}</p>
            <p className="mt-1 font-mono text-xl font-extrabold text-white tabular-nums sm:text-2xl">{k.val}</p>
            <p className="mt-0.5 text-[11px] text-slate-400">{k.sub}</p>
          </div>
        ))}
      </div>

      {/* Budget Breakdown Chart + Month-6 Crisis */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="border border-slate-800 bg-[#0B1931] p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Financial Breakdown (PKR 460M Total)
            </span>
            <span className="font-mono text-xs text-amber-300 tabular-nums">
              Cost Baseline = PKR 418M
            </span>
          </div>

          {/* Stacked Horizontal Bar */}
          <div className="mt-4 flex h-8 w-full overflow-hidden border border-slate-700">
            {ERP_CASE_BUDGET.map((b) => (
              <div
                key={b.label}
                style={{ width: `${b.pct}%`, backgroundColor: b.color }}
                className="flex items-center justify-center font-mono text-[10px] font-bold text-[#050C18]"
                title={`${b.label}: PKR ${b.value}M`}
              >
                {b.pct > 15 ? `PKR ${b.value}M` : `${b.value}M`}
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2.5 text-xs">
            {ERP_CASE_BUDGET.map((b) => (
              <div key={b.label} className="flex items-start justify-between gap-3 border-b border-slate-800/70 pb-2">
                <div className="flex items-start gap-2.5">
                  <span className="mt-1 inline-block h-2.5 w-2.5 shrink-0" style={{ backgroundColor: b.color }} />
                  <div>
                    <p className="font-bold text-white">{b.label}</p>
                    <p className="text-[11px] text-slate-400">{b.note}</p>
                  </div>
                </div>
                <span className="font-mono font-bold text-white tabular-nums shrink-0">
                  PKR {b.value}M
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Month 6 Crisis */}
        <div className="border border-rose-500/40 bg-[#0F2140] p-5 lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-rose-300 text-xs font-bold uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              Month-6 Crisis Exposure
            </div>
            <h3 className="mt-1.5 text-lg font-bold text-white">
              +PKR 38M Exhausts 100% of Contingency
            </h3>

            <div className="mt-4 space-y-2 text-xs">
              {ERP_MONTH6_EXPOSURE.map((e) => (
                <div key={e.item} className="flex items-center justify-between border border-slate-700/80 bg-[#071122] px-3.5 py-2.5">
                  <span className="text-slate-200">{e.item}</span>
                  <span className="font-mono font-bold text-rose-300 tabular-nums">+PKR {e.amount}M</span>
                </div>
              ))}
              <div className="flex items-center justify-between border-t border-slate-700 pt-2.5 font-mono text-sm font-bold">
                <span className="font-sans text-white">Total Exposure vs PKR 38M Contingency</span>
                <span className="text-rose-400 tabular-nums">PKR 0M Left</span>
              </div>
            </div>
          </div>

          <div className="mt-4 border-t border-slate-700/80 pt-3 space-y-1.5 text-xs leading-relaxed text-slate-200">
            <p>
              <strong className="text-amber-300">Decision &amp; Reasoning:</strong> Challenge the +18M vendor scope claim, hedge FX exposure, stage migration, and protect the <strong>PKR 42M Management Reserve</strong> for true unknown-unknowns via formal Governance.
            </p>
            <p className="text-[11px] text-slate-400">
              <strong className="text-sky-300">Workplace Parallel:</strong> Same reserve discipline applies to banking, telecom, and public-sector IT rollouts facing vendor claims and FX swings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
