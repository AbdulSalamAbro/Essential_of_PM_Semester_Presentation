import { useState } from 'react';
import { ArrowRight, Clock, Sparkles, PackageCheck } from 'lucide-react';
import {
  PRINCIPLES_LIST,
  VALUE_DELIVERY_TABLE,
  OFFICIAL_SDGS_SHORT,
} from '../../data/deckData';

/* ───────────────────────── SLIDE 1.1 ───────────────────────── */
export function Slide1_1() {
  const [highlightCol, setHighlightCol] = useState<'project' | 'program' | 'portfolio' | 'operations'>('program');

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* 3-Pillar Definition Row */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-12">
        {[
          { icon: Clock, label: 'Temporary', text: 'Defined start & end date—not ongoing routine operations (Quiz 1).' },
          { icon: Sparkles, label: 'Unique', text: 'Created in a distinct context with specific stakeholders & constraints.' },
          { icon: PackageCheck, label: 'Deliverable-Driven', text: 'Exists to create value via tangible or intangible outputs & outcomes.' },
        ].map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.label}
              className="border border-slate-800 bg-[#0B1931] p-4"
              style={{ borderTop: '2px solid #60A5FA' }}
            >
              <div className="flex items-center gap-2 text-sky-300">
                <Icon className="h-4 w-4" />
                <span className="text-sm font-bold text-white">{p.label}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{p.text}</p>
            </div>
          );
        })}
      </div>

      {/* Interactive Comparison Table */}
      <div className="overflow-x-auto border border-slate-800 bg-[#0B1931] lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-4 py-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
            System for Value Delivery (PMBOK® 8th Ed.)
          </span>
          <div className="flex gap-1 text-[11px]">
            {(['project', 'program', 'portfolio', 'operations'] as const).map((col) => (
              <button
                key={col}
                type="button"
                onClick={() => setHighlightCol(col)}
                className={`px-2 py-1 font-semibold capitalize transition-colors ${
                  highlightCol === col
                    ? 'bg-sky-500/25 text-sky-200 border border-sky-400/50'
                    : 'text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                {col}
              </button>
            ))}
          </div>
        </div>

        <table className="w-full min-w-[540px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              <th className="px-4 py-2.5 w-32">Dimension</th>
              {(['project', 'program', 'portfolio', 'operations'] as const).map((c) => (
                <th
                  key={c}
                  className={`px-3 py-2.5 capitalize ${
                    highlightCol === c ? 'bg-sky-500/10 text-sky-300' : ''
                  }`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {VALUE_DELIVERY_TABLE.map((row) => (
              <tr key={row.dimension}>
                <td className="px-4 py-3 font-semibold text-slate-300">{row.dimension}</td>
                {(['project', 'program', 'portfolio', 'operations'] as const).map((c) => (
                  <td
                    key={c}
                    className={`px-3 py-3 leading-relaxed transition-colors ${
                      highlightCol === c
                        ? 'bg-sky-500/10 text-white font-medium'
                        : 'text-slate-400'
                    }`}
                  >
                    {row[c]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Case Study 1 Spotlight */}
      <div className="flex flex-col justify-between border border-sky-500/35 bg-[#0F2140] p-5 lg:col-span-4">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
            Case Study 1 Spotlight · Lecture 2
          </p>
          <h3 className="mt-1.5 text-base font-bold text-white">
            Smart Citizen Digital Transformation
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            A <strong>3-year, 12-component</strong> citizen ecosystem spanning Digital ID, Payments, Healthcare, Cloud & Cybersecurity is a{' '}
            <strong className="text-sky-200">Program inside a public Portfolio</strong>—not just a single mobile app.
          </p>
        </div>

        <div className="mt-4 border-t border-slate-700/80 pt-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Value Chain (Lecture 2)
          </p>
          <div className="space-y-1.5 text-xs">
            {[
              ['Outputs', 'Digital Citizen App & ID portal'],
              ['Outcomes', 'Online self-service completion'],
              ['Benefits', 'Fewer physical visits · faster service'],
              ['Value', 'Better citizen trust & efficiency'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center gap-2">
                <span className="w-16 font-mono text-[10px] font-bold text-sky-300 shrink-0">{k}</span>
                <ArrowRight className="h-3 w-3 text-slate-600 shrink-0" />
                <span className="text-slate-200">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── SLIDE 1.2 ───────────────────────── */
const APPROACHES = [
  {
    id: 'predictive',
    name: 'Predictive',
    subtitle: 'Plan-Driven',
    color: '#60A5FA',
    certainty: 'High Requirement Certainty',
    cycle: 'Single upfront baseline · Phase-gate sign-off',
    change: 'Low tolerance · Formal CCB required',
    caseFit: 'Cloud infrastructure, cybersecurity architecture, regulatory compliance & major vendor contracts.',
  },
  {
    id: 'iterative',
    name: 'Iterative / Incremental',
    subtitle: 'Progressive Refinement',
    color: '#2DD4BF',
    certainty: 'Moderate Certainty',
    cycle: 'Repeated prototypes or staged usable releases',
    change: 'Feedback guides next refinement / release',
    caseFit: 'Pilot department rollouts and staged integration across legacy government databases.',
  },
  {
    id: 'adaptive',
    name: 'Adaptive (Agile)',
    subtitle: 'Value-Driven Sprints',
    color: '#34D399',
    certainty: 'Low / Evolving Certainty',
    cycle: 'Short 1–4 week cycles · Frequent increments',
    change: 'Embraced via Product Backlog reprioritization',
    caseFit: 'Citizen-facing mobile app screens, online service UX & grievance feedback workflows.',
  },
  {
    id: 'hybrid',
    name: 'Hybrid',
    subtitle: 'Tailored Blend',
    color: '#FBBF24',
    certainty: 'Mixed Workstream Certainty',
    cycle: 'Predictive backbone + Agile delivery tracks',
    change: 'Formal gates for core · Flexible UX backlog',
    caseFit: 'Case Study 1 Year-1 Pivot: deliver early visible citizen wins while preserving security & procurement controls.',
  },
];

export function Slide1_2() {
  const [selectedIdx, setSelectedIdx] = useState(3); // Hybrid highlighted by default
  const active = APPROACHES[selectedIdx];

  return (
    <div className="space-y-5">
      {/* Interactive Spectrum Selector */}
      <div className="border border-slate-800 bg-[#0B1931] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          <span>← Low Uncertainty / Stable Requirements</span>
          <span>High Uncertainty / Evolving Needs →</span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {APPROACHES.map((app, idx) => {
            const isSel = idx === selectedIdx;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`border p-4 text-left transition-all ${
                  isSel
                    ? 'bg-[#132648] text-white'
                    : 'border-slate-800 bg-[#071122] text-slate-300 hover:border-slate-600'
                }`}
                style={{
                  borderTopWidth: '3px',
                  borderTopColor: app.color,
                  borderRightColor: isSel ? app.color : undefined,
                  borderBottomColor: isSel ? app.color : undefined,
                  borderLeftColor: isSel ? app.color : undefined,
                }}
              >
                <span className="font-mono text-[10px] font-bold" style={{ color: app.color }}>
                  0{idx + 1} · {app.subtitle.toUpperCase()}
                </span>
                <p className="mt-1 text-base font-bold text-white">{app.name}</p>
                <p className="mt-1 text-[11px] text-slate-400">{app.certainty}</p>
              </button>
            );
          })}
        </div>

        {/* Dynamic Spectrum Slider Bar */}
        <div className="mt-5">
          <input
            type="range"
            min={0}
            max={3}
            step={1}
            value={selectedIdx}
            onChange={(e) => setSelectedIdx(Number(e.target.value))}
            aria-label="Select delivery approach along spectrum"
            className="w-full accent-sky-400"
          />
        </div>
      </div>

      {/* Active Approach Deep Comparison + Case Study 1 Pivot */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="border border-slate-800 bg-[#0F2140] p-6 lg:col-span-7">
          <div className="flex items-baseline justify-between border-b border-slate-700/80 pb-3">
            <h3 className="text-xl font-bold text-white">
              {active.name} <span className="text-sm font-normal text-slate-400">({active.subtitle})</span>
            </h3>
            <span className="font-mono text-xs font-semibold" style={{ color: active.color }}>
              {active.certainty}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 text-xs leading-relaxed">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Planning & Delivery Rhythm
              </p>
              <p className="mt-1.5 text-sm text-slate-100">{active.cycle}</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Change Posture
              </p>
              <p className="mt-1.5 text-sm text-slate-100">{active.change}</p>
            </div>
            <div className="sm:col-span-2 border-t border-slate-700/80 pt-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                Where It Fits in Smart Citizen Case Study 1
              </p>
              <p className="mt-1.5 text-sm text-slate-200">{active.caseFit}</p>
            </div>
          </div>
        </div>

        <div className="border border-amber-400/35 bg-[#0B1931] p-6 lg:col-span-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
            Case Study 1 · End of Year 1 Pivot
          </p>
          <h3 className="mt-1.5 text-base font-bold text-white">
            Why Hybrid Solved Two Competing Pressures
          </h3>
          <div className="mt-4 space-y-3 text-xs leading-relaxed">
            <div className="border border-slate-800 bg-[#071122] p-3.5">
              <p className="font-bold text-emerald-300">Adaptive Track → Visible Early Wins</p>
              <p className="mt-1 text-slate-300">
                Short development cycles for citizen-facing mobile apps, feedback, and progressive rollout.
              </p>
            </div>
            <div className="border border-slate-800 bg-[#071122] p-3.5">
              <p className="font-bold text-sky-300">Predictive Track → Non-Negotiable Foundations</p>
              <p className="mt-1 text-slate-300">
                Upfront planning and formal controls for cloud infrastructure, cybersecurity, privacy regulation & procurement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── SLIDE 1.3 ───────────────────────── */
export function Slide1_3() {
  const [activeNum, setActiveNum] = useState<number>(1);
  const active = PRINCIPLES_LIST.find((p) => p.num === activeNum) ?? PRINCIPLES_LIST[0];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Interactive 6-Node Principles Grid */}
      <div className="border border-slate-800 bg-[#0B1931] p-5 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-white">
            6 PMBOK® 8th Ed. Principles · Click Any Node
          </span>
          <span className="text-[11px] text-slate-400">
            Mindsets: <span className="text-sky-300">Proactive</span> ·{' '}
            <span className="text-amber-300">Ownership</span> ·{' '}
            <span className="text-emerald-300">Value-Driven</span>
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES_LIST.map((p) => {
            const isSel = p.num === active.num;
            return (
              <button
                key={p.num}
                type="button"
                onClick={() => setActiveNum(p.num)}
                className={`border p-4 text-left transition-all ${
                  isSel
                    ? 'bg-[#132648] text-white'
                    : 'border-slate-800 bg-[#071122] text-slate-300 hover:border-slate-600'
                }`}
                style={{
                  borderTopWidth: '2px',
                  borderTopColor: p.accent,
                  borderRightColor: isSel ? p.accent : undefined,
                  borderBottomColor: isSel ? p.accent : undefined,
                  borderLeftColor: isSel ? p.accent : undefined,
                }}
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span style={{ color: p.accent }} className="font-bold">0{p.num}</span>
                  <span className="text-slate-400 uppercase">{p.group}</span>
                </div>
                <p className="mt-1.5 text-sm font-bold leading-snug text-white">{p.name}</p>
              </button>
            );
          })}
        </div>

        {/* Selected Principle Detail + SDG link */}
        <div className="mt-4 border border-slate-700/80 bg-[#0F2140] p-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-white">
              Principle {active.num}: {active.name}
            </p>
            <span className="font-mono text-[10px] uppercase" style={{ color: active.accent }}>
              {active.group} Mindset
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{active.desc}</p>
          {active.num === 5 && (
            <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-700 pt-3">
              {OFFICIAL_SDGS_SHORT.map((s) => (
                <span
                  key={s.num}
                  className="border border-teal-400/40 bg-teal-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-teal-200"
                >
                  SDG {s.num}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Column: EEFs vs OPAs + Org Structures */}
      <div className="flex flex-col gap-4 lg:col-span-4">
        <div className="border border-slate-800 bg-[#0B1931] p-5 text-xs">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
            Project Environment (Lecture 2)
          </p>
          <div className="mt-3 space-y-3">
            <div className="border-t border-slate-800 pt-2.5">
              <p className="font-bold text-white">EEFs — Adapt To Them</p>
              <p className="mt-1 text-slate-300 leading-relaxed">
                Internal culture, IT systems, leadership · External regulations, market FX, weather & public policy.
              </p>
            </div>
            <div className="border-t border-slate-800 pt-2.5">
              <p className="font-bold text-white">OPAs — Use & Update</p>
              <p className="mt-1 text-slate-300 leading-relaxed">
                Templates, checklists, PMO standards, change procedures · Lessons learned & historical risk logs.
              </p>
            </div>
          </div>
        </div>

        <div className="border border-slate-800 bg-[#0B1931] p-5 text-xs flex-1">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
            PM Authority Spectrum
          </p>
          <div className="mt-3 space-y-2">
            {[
              ['Functional', 20, 'Low / Coordinator'],
              ['Weak Matrix', 40, 'Low / Part-time'],
              ['Balanced Matrix', 60, 'Shared Authority'],
              ['Strong Matrix', 80, 'Mod–High / Full-time'],
              ['Projectized', 100, 'High–Total'],
            ].map(([name, w, label]) => (
              <div key={name as string}>
                <div className="flex justify-between text-[11px]">
                  <span className="font-semibold text-slate-100">{name}</span>
                  <span className="text-slate-400">{label}</span>
                </div>
                <div className="mt-1 h-1.5 w-full bg-slate-800">
                  <div className="h-full bg-sky-400" style={{ width: `${w}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
