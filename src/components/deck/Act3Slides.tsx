import { useState } from 'react';
import { ArrowRight, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { QC_TOOLS } from '../../data/deckData';

/* ───────────────────────── SLIDE 3.1 ───────────────────────── */
const SCOPE_PROCESSES = [
  { num: '01', name: 'Plan Scope Mgmt', desc: 'Establish how scope will be defined, validated & controlled.' },
  { num: '02', name: 'Elicit Requirements', desc: 'Capture, analyze & prioritize stakeholder & business needs.' },
  { num: '03', name: 'Define Scope', desc: 'Document inclusions, exclusions, deliverables & acceptance.' },
  { num: '04', name: 'Scope Structure', desc: 'Break into WBS (Predictive) or Product Backlog (Agile).' },
  { num: '05', name: 'Monitor & Control', desc: 'Manage approved changes; stop silent scope creep.' },
  { num: '06', name: 'Validate Scope', desc: 'Obtain formal sponsor/customer acceptance of deliverables.' },
];

export function Slide3_1() {
  return (
    <div className="space-y-5">
      {/* 6-Process Flow */}
      <div className="border border-slate-800 bg-[#0B1931] p-5">
        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300 border-b border-slate-800 pb-3">
          6-Process Scope Management Flow · Lectures 4–5
        </p>
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
          {SCOPE_PROCESSES.map((sp, i) => (
            <div key={sp.num} className="relative border border-slate-800 bg-[#071122] p-3.5">
              <div className="flex items-center justify-between font-mono text-[10px] text-emerald-400">
                <span className="font-bold">{sp.num}</span>
                {i < SCOPE_PROCESSES.length - 1 && (
                  <ArrowRight className="hidden h-3 w-3 text-slate-600 lg:inline" />
                )}
              </div>
              <p className="mt-1.5 text-xs font-bold text-white leading-snug">{sp.name}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-400">{sp.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Predictive vs Agile + Scope Creep vs Gold Plating */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="border border-slate-800 bg-[#0F2140] p-5 lg:col-span-4" style={{ borderTop: '2px solid #60A5FA' }}>
          <p className="font-mono text-[10px] font-bold uppercase text-sky-300">Predictive Scope</p>
          <h3 className="mt-1 text-base font-bold text-white">WBS + Fixed Scope Baseline</h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Detailed specs and exclusions signed upfront. Any addition goes through <strong>formal Change Control Board (CCB)</strong> approval before work starts.
          </p>
        </div>

        <div className="border border-slate-800 bg-[#0F2140] p-5 lg:col-span-4" style={{ borderTop: '2px solid #34D399' }}>
          <p className="font-mono text-[10px] font-bold uppercase text-emerald-300">Agile Scope</p>
          <h3 className="mt-1 text-base font-bold text-white">Dynamic Backlog + DoD</h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Work evolves as Epics → Features → User Stories. Controlled via <strong>Product Owner prioritization</strong>, Definition of Ready (DoR) & Definition of Done (DoD).
          </p>
        </div>

        <div className="border border-rose-500/35 bg-[#0B1931] p-5 lg:col-span-4">
          <div className="flex items-center gap-2 text-rose-300 text-xs font-bold uppercase">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            Two Scope Traps (Quiz Q13)
          </div>
          <div className="mt-3 space-y-2.5 text-xs leading-relaxed">
            <p className="text-slate-200">
              <strong className="text-rose-300">Scope Creep:</strong> Uncontrolled expansion from sponsor/stakeholder additions without baseline adjustment.
            </p>
            <p className="text-slate-200">
              <strong className="text-amber-300">Gold Plating:</strong> Extra unrequested features added by the team beyond approved requirements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── SLIDE 3.2 ───────────────────────── */
const RECALLS = [
  { name: 'Takata Air Bags (2008)', cost: '$40.0B' },
  { name: 'VW Diesel (2015)', cost: '$18.3B' },
  { name: 'Merck Vioxx (2004)', cost: '$8.9B' },
  { name: 'Samsung Note 7 (2016)', cost: '$5.3B' },
  { name: 'GM Ignition (2014)', cost: '$4.1B' },
  { name: 'Toyota Floor Mat (2010)', cost: '$3.2B' },
];

export function Slide3_2() {
  const [selectedTool, setSelectedTool] = useState(QC_TOOLS[1].name);
  const activeTool = QC_TOOLS.find((t) => t.name === selectedTool) ?? QC_TOOLS[0];

  return (
    <div className="space-y-5">
      {/* Split Cost of Quality */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="border border-emerald-500/35 bg-[#0B1931] p-5 lg:col-span-4">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
            Cost of Conformance · Proactive
          </p>
          <h3 className="mt-1 text-lg font-bold text-white">Invest to Prevent Failure</h3>
          <div className="mt-3 space-y-2 text-xs text-slate-300">
            <p><strong className="text-white">Prevention:</strong> Training, SOPs, design reviews, right tools & time to do it right.</p>
            <p><strong className="text-white">Appraisal:</strong> Testing, QA audits & formal inspections.</p>
          </div>
        </div>

        <div className="border border-rose-500/35 bg-[#0B1931] p-5 lg:col-span-4">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-300">
            Cost of Nonconformance · Failure
          </p>
          <h3 className="mt-1 text-lg font-bold text-white">Pay More After Defects</h3>
          <div className="mt-3 space-y-2 text-xs text-slate-300">
            <p><strong className="text-white">Internal Failure:</strong> Rework & scrap caught before launch.</p>
            <p><strong className="text-white">External Failure:</strong> Recalls, liabilities, warranties & lost trust.</p>
          </div>
        </div>

        <div className="border border-slate-800 bg-[#0F2140] p-5 lg:col-span-4">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
            Lecture 5 · Six Biggest Recalls
          </p>
          <div className="mt-3 grid grid-cols-1 gap-1.5 text-xs">
            {RECALLS.map((r) => (
              <div key={r.name} className="flex items-baseline justify-between border-b border-slate-800/80 pb-1">
                <span className="text-slate-200">{r.name}</span>
                <span className="font-mono font-bold text-rose-300 tabular-nums">{r.cost}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive 7 Basic QC Tools Grid */}
      <div className="border border-slate-800 bg-[#0B1931] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-white">
            7 Basic Quality Control Tools · Click Any Tool
          </span>
          <span className="text-[11px] text-slate-400">
            Verification = “built right” · Validation = “right product”
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {QC_TOOLS.map((t, i) => {
            const active = t.name === activeTool.name;
            return (
              <button
                key={t.name}
                type="button"
                onClick={() => setSelectedTool(t.name)}
                className={`border p-3 text-left transition-colors ${
                  active
                    ? 'border-emerald-400 bg-emerald-500/15 text-white'
                    : 'border-slate-800 bg-[#071122] text-slate-300 hover:border-slate-600'
                }`}
              >
                <span className="font-mono text-[10px] font-bold text-emerald-400">0{i + 1}</span>
                <p className="mt-1 text-xs font-bold leading-snug">{t.name}</p>
                <p className="mt-0.5 text-[10px] text-slate-400">{t.role}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-4 border border-slate-700/80 bg-[#0F2140] px-4 py-3 text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <span className="font-bold text-emerald-300">{activeTool.name} ({activeTool.role}):</span>{' '}
            <span className="text-slate-200">{activeTool.desc}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── SLIDE 3.3 ───────────────────────── */
const SMS_CHALLENGES = [
  { tag: 'Scope Creep', issue: 'Director requests unplanned Transport Module mid-project.', response: 'Log formal Change Request · assess impact or defer to Phase 2.' },
  { tag: 'Opportunity', issue: 'Parent representative proposes a mobile Parent Portal.', response: 'Evaluate value & cost via backlog governance—not ad-hoc.' },
  { tag: 'Defect Gate', issue: 'Report card omits exam marks; vendor says “launch & fix later.”', response: 'Reject launch! Fails acceptance criteria → root-cause repair first.' },
  { tag: 'People & Risk', issue: 'Teacher resistance + overloaded IT + Finance vs Teacher clash.', response: 'Protect IT capacity, co-design workflows, never cut training blindly.' },
];

export function Slide3_3() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Case Overview */}
      <div className="border border-slate-800 bg-[#0B1931] p-6 lg:col-span-5 flex flex-col justify-between">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
            Week 6 Group Case Study · School SMS
          </p>
          <h3 className="mt-1.5 text-xl font-bold text-white">
            5-Campus Private Educational Network
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Digital rollout replacing paper/spreadsheet admissions, attendance, fee collection, exams, and parent comms—plus legacy accounting integration.
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2 border-y border-slate-800 py-4 text-center">
            <div>
              <p className="font-mono text-xl font-bold text-white tabular-nums">5</p>
              <p className="text-[10px] text-slate-400">Campuses</p>
            </div>
            <div>
              <p className="font-mono text-xl font-bold text-amber-300 tabular-nums">6 mo</p>
              <p className="text-[10px] text-slate-400">Timeline</p>
            </div>
            <div>
              <p className="font-mono text-xl font-bold text-sky-300 tabular-nums">15M</p>
              <p className="text-[10px] text-slate-400">PKR Budget</p>
            </div>
          </div>
        </div>

        <div className="mt-4 border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-100">
          <div className="flex items-center gap-1.5 font-bold text-emerald-300 mb-1">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            Core Lesson (Week 6 Quiz Q5, Q6, Q14, Q15)
          </div>
          Never cut quality, hide defects, or rush sponsor requests. Run <strong>holistic impact assessments</strong> and formal change control first.
        </div>
      </div>

      {/* 4 Month-2 Pressure Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
        {SMS_CHALLENGES.map((c) => (
          <div key={c.tag} className="border border-slate-800 bg-[#0F2140] p-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
                {c.tag}
              </span>
              <p className="mt-1.5 text-sm font-bold text-white leading-snug">{c.issue}</p>
            </div>
            <div className="mt-4 border-t border-slate-700/80 pt-3 flex items-start gap-2 text-xs text-slate-200 leading-relaxed">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong className="text-emerald-300">Decision:</strong> {c.response}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
