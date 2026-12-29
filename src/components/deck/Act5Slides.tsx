import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Edit3,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import {
  ACTS,
  CHALLENGES_LESSONS,
  CLO_ALIGNMENT,
  OFFICIAL_SDGS_SHORT,
  POWER_SKILLS,
  PROFESSOR_QA_CARDS,
} from '../../data/deckData';

/* ───────────────────────── SLIDE 5.1 ───────────────────────── */
const RISK_MATRIX = [
  {
    id: 'kk',
    title: 'Known–Known',
    tag: 'Facts & Scope',
    accent: '#60A5FA',
    example: 'Fixed 8-campus count, PKR 460M ceiling, approved regulatory mandates.',
    action: 'Document in Scope Baseline & specs—NOT a risk.',
  },
  {
    id: 'ku',
    title: 'Known–Unknown',
    tag: 'Classic Risk',
    accent: '#FBBF24',
    example: 'FX swings on imported infra, vendor integration delays, legacy data gaps.',
    action: 'Track in Risk Register · fund via Contingency Reserve.',
  },
  {
    id: 'uk',
    title: 'Unknown–Known',
    tag: 'Hidden Fact',
    accent: '#A78BFA',
    example: 'Local campus workflow constraint known by staff but never surfaced in planning.',
    action: 'Uncover via stakeholder workshops & expert reviews.',
  },
  {
    id: 'uu',
    title: 'Unknown–Unknown',
    tag: 'Emergent / Black Swan',
    accent: '#FB7185',
    example: 'Unforeseen macro shock, sudden policy freeze, extreme disruption.',
    action: 'Build resilience · governed by Management Reserve.',
  },
];

export function Slide5_1() {
  const [selectedId, setSelectedId] = useState('ku');
  const active = RISK_MATRIX.find((r) => r.id === selectedId) ?? RISK_MATRIX[1];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Interactive 2x2 Matrix */}
      <div className="border border-slate-800 bg-[#0B1931] p-5 lg:col-span-7">
        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-300 border-b border-slate-800 pb-3">
          2×2 Risk Classification Matrix · Click Any Quadrant
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {RISK_MATRIX.map((cell) => {
            const isSel = cell.id === active.id;
            return (
              <button
                key={cell.id}
                type="button"
                onClick={() => setSelectedId(cell.id)}
                className={`border p-4 text-left transition-all ${
                  isSel
                    ? 'bg-[#132648] text-white'
                    : 'border-slate-800 bg-[#071122] text-slate-300 hover:border-slate-600'
                }`}
                style={{
                  borderTopWidth: '3px',
                  borderTopColor: cell.accent,
                  borderRightColor: isSel ? cell.accent : undefined,
                  borderBottomColor: isSel ? cell.accent : undefined,
                  borderLeftColor: isSel ? cell.accent : undefined,
                }}
              >
                <span className="font-mono text-[10px] font-bold uppercase" style={{ color: cell.accent }}>
                  {cell.tag}
                </span>
                <p className="mt-1 text-base font-bold text-white">{cell.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{cell.action}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-4 border border-slate-700/80 bg-[#0F2140] px-4 py-3 text-xs leading-relaxed">
          <span className="font-bold" style={{ color: active.accent }}>{active.title} Example:</span>{' '}
          <span className="text-slate-200">{active.example}</span>
        </div>
      </div>

      {/* Risk vs Issue + Appetite vs Threshold */}
      <div className="flex flex-col gap-4 lg:col-span-5">
        <div className="border border-slate-800 bg-[#0F2140] p-5 text-xs leading-relaxed">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300 mb-3">
            Risk vs. Issue (Lectures 8–9)
          </p>
          <div className="space-y-3">
            <div className="border border-amber-400/35 bg-[#071122] p-3.5">
              <p className="font-bold text-amber-300">RISK → Risk Register</p>
              <p className="mt-1 text-slate-300">
                Future uncertainty (<strong>might</strong> happen). Includes <em>both</em> threats and opportunities. Proactive mitigation.
              </p>
            </div>
            <div className="border border-rose-400/35 bg-[#071122] p-3.5">
              <p className="font-bold text-rose-300">ISSUE → Issue Log</p>
              <p className="mt-1 text-slate-300">
                Current problem (<strong>has already</strong> occurred). Requires immediate corrective action & ownership.
              </p>
            </div>
          </div>
        </div>

        <div className="border border-slate-800 bg-[#0B1931] p-5 text-xs leading-relaxed flex-1">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-300 mb-2">
            Risk Appetite vs. Risk Threshold
          </p>
          <p className="text-slate-300">
            <strong className="text-white">Appetite:</strong> Degree of uncertainty an organization is willing to accept for reward (strategic attitude).
          </p>
          <p className="mt-2.5 text-slate-300">
            <strong className="text-white">Threshold:</strong> Specific measurable limit (e.g., <em>±5% FX swing</em> or <em>&gt;2-week slip</em>) that triggers escalation.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── SLIDE 5.2 ───────────────────────── */
const RISK_STEPS = [
  ['01', 'Plan Risk Mgmt'],
  ['02', 'Identify Risks'],
  ['03', 'Analyze (Qual + Quant)'],
  ['04', 'Plan Responses'],
  ['05', 'Implement Responses'],
  ['06', 'Monitor Risks'],
];

const RESILIENCE_RISKS = [
  { area: 'Legacy Data Quality', response: 'Early cleansing sprints & parallel reconciliation checks.' },
  { area: 'Vendor Integration Delays', response: 'Clear API milestones, SLAs & escalated executive reviews.' },
  { area: 'Cybersecurity & Privacy', response: 'Pen-testing gates & encryption built before go-live.' },
  { area: 'Campus Head Resistance', response: 'Local champions, co-design UAT & protected training time.' },
];

export function Slide5_2() {
  return (
    <div className="space-y-5">
      {/* 6-Process Risk Flow */}
      <div className="border border-slate-800 bg-[#0B1931] p-5">
        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-300 border-b border-slate-800 pb-3">
          6-Process Risk Management Flow · Lectures 8–9
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {RISK_STEPS.map(([n, label], i) => (
            <div key={n} className="border border-slate-800 bg-[#071122] px-3 py-2.5 text-xs">
              <div className="flex items-center justify-between font-mono text-[10px] text-rose-400">
                <span className="font-bold">{n}</span>
                {i < 5 && <ArrowRight className="hidden h-3 w-3 text-slate-600 lg:inline" />}
              </div>
              <p className="mt-1 font-bold text-white leading-snug">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Side-by-Side Response Playbook */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="border border-rose-500/35 bg-[#0B1931] p-5 lg:col-span-4">
          <div className="flex items-center gap-2 text-rose-300 text-xs font-bold uppercase tracking-wider border-b border-slate-800 pb-2.5">
            <ShieldAlert className="h-4 w-4" />
            Threat Responses (5)
          </div>
          <div className="mt-3 space-y-2 text-xs">
            {[
              ['Avoid', 'Eliminate the threat by changing the plan.'],
              ['Mitigate', 'Reduce probability or impact proactively.'],
              ['Transfer', 'Shift financial risk (insurance, bond, SLA).'],
              ['Accept', 'Active (contingency) or passive watch.'],
              ['Escalate', 'Elevate beyond PM authority to Sponsor.'],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-2">
                <span className="w-16 font-bold text-rose-300 shrink-0">{k}</span>
                <span className="text-slate-300">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-emerald-500/35 bg-[#0B1931] p-5 lg:col-span-4">
          <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider border-b border-slate-800 pb-2.5">
            <TrendingUp className="h-4 w-4" />
            Opportunity Responses (5)
          </div>
          <div className="mt-3 space-y-2 text-xs">
            {[
              ['Exploit', 'Ensure the upside definitely happens.'],
              ['Enhance', 'Boost probability or positive impact.'],
              ['Share', 'Partner with entity best placed to capture.'],
              ['Accept', 'Take advantage if it arises naturally.'],
              ['Escalate', 'Elevate strategic upside to Portfolio.'],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-2">
                <span className="w-16 font-bold text-emerald-300 shrink-0">{k}</span>
                <span className="text-slate-300">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-slate-800 bg-[#0F2140] p-5 lg:col-span-4">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300 border-b border-slate-700/80 pb-2.5">
            Project Resilience · Advance Case Risks
          </p>
          <div className="mt-3 space-y-2.5 text-xs">
            {RESILIENCE_RISKS.map((r) => (
              <div key={r.area}>
                <p className="font-bold text-white">{r.area}</p>
                <p className="text-slate-300 text-[11px]">{r.response}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── SLIDE 5.3 ───────────────────────── */
export function Slide5_3() {
  const [selectedId, setSelectedId] = useState(CHALLENGES_LESSONS[0].id);
  const active = CHALLENGES_LESSONS.find((c) => c.id === selectedId) ?? CHALLENGES_LESSONS[0];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Left: Challenges & Lessons Learned */}
      <div className="border border-slate-800 bg-[#0B1931] p-5 lg:col-span-6 flex flex-col justify-between">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300 border-b border-slate-800 pb-2.5">
            Guidelines Sec. 2.4 · Challenges & Lessons Learned
          </p>
          <div className="mt-3 space-y-2">
            {CHALLENGES_LESSONS.map((item, idx) => {
              const sel = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full border px-3.5 py-2.5 text-left text-xs transition-all ${
                    sel
                      ? 'bg-[#132648] text-white'
                      : 'border-slate-800 bg-[#071122] text-slate-300 hover:border-slate-600'
                  }`}
                  style={{
                    borderColor: sel ? item.accent : undefined,
                  }}
                >
                  <span className="font-mono text-[10px] font-bold mr-2" style={{ color: item.accent }}>
                    0{idx + 1}
                  </span>
                  <span className="font-semibold">{item.challenge}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 border border-slate-700/80 bg-[#0F2140] p-4 text-xs leading-relaxed space-y-2">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
              What We Learned
            </span>
            <p className="mt-0.5 text-slate-100">{active.lesson}</p>
          </div>
          <div className="border-t border-slate-700/70 pt-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
              What We Would Do Differently
            </span>
            <p className="mt-0.5 text-slate-200">{active.differently}</p>
          </div>
        </div>
      </div>

      {/* Right: 6 Power Skills & Teamwork Matrix */}
      <div className="border border-slate-800 bg-[#0B1931] p-5 lg:col-span-6 flex flex-col justify-between">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-300 border-b border-slate-800 pb-2.5">
            Guidelines Sec. 3 · 6 Power Skills & Teamwork Demonstrated
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {POWER_SKILLS.map((ps) => (
              <div
                key={ps.name}
                className="border border-slate-800 bg-[#071122] p-3.5 text-xs"
                style={{ borderTop: `2px solid ${ps.accent}` }}
              >
                <p className="font-bold text-white">{ps.name}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-300">{ps.evidence}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 border border-rose-500/30 bg-[#0F2140] px-4 py-3 text-xs italic leading-relaxed text-slate-200">
          “Project management is not just about managing scope, schedule, cost and resources. It is equally about managing people, building relationships, making decisions and delivering value through effective teamwork.”
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── SLIDE 5.4 ───────────────────────── */
interface Slide5_4Props {
  speakerNames: Record<number, string>;
  memberPractices: Record<number, [string, string, string]>;
  onUpdatePractice: (actId: number, idx: 0 | 1 | 2, text: string) => void;
  onResetPractices: () => void;
}

export function Slide5_4({
  speakerNames,
  memberPractices,
  onUpdatePractice,
  onResetPractices,
}: Slide5_4Props) {
  const [editingAct, setEditingAct] = useState<number | null>(null);
  const memberActs = ACTS.filter((a) => a.id > 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border border-slate-800 bg-[#0B1931] px-4 py-2.5 text-xs">
        <span className="text-slate-300">
          <strong className="text-white">Guidelines Sec. 2.5:</strong> At least{' '}
          <strong className="text-sky-300">3 key practices per member</strong> applied to future professional roles. Click <strong className="text-white">Edit</strong> on any card to personalize (saved locally).
        </span>
        <button
          type="button"
          onClick={() => {
            setEditingAct(null);
            onResetPractices();
          }}
          className="text-[11px] font-semibold text-slate-400 hover:text-sky-300 whitespace-nowrap"
        >
          Reset defaults
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {memberActs.map((act) => {
          const isEditing = editingAct === act.id;
          const items = memberPractices[act.id];
          const displayName = speakerNames[act.id] || act.defaultName;

          return (
            <div
              key={act.id}
              className="flex flex-col justify-between border border-slate-800 bg-[#0B1931] p-4"
              style={{ borderTop: `3px solid ${act.accentHex}` }}
            >
              <div>
                <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-2.5">
                  <div className="min-w-0">
                    <p
                      className="font-mono text-[10px] font-bold uppercase"
                      style={{ color: act.accentHex }}
                    >
                      {act.shortLabel}
                    </p>
                    <p className="truncate text-sm font-bold text-white">{displayName}</p>
                    <p className="truncate text-[10px] text-slate-400">{act.lecturesCovered}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingAct(isEditing ? null : act.id)}
                    className="text-slate-400 hover:text-white shrink-0 p-1"
                    aria-label={isEditing ? `Done editing ${displayName}` : `Edit ${displayName} commitments`}
                    title={isEditing ? 'Done' : 'Edit practices'}
                  >
                    {isEditing ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Edit3 className="h-3.5 w-3.5" />}
                  </button>
                </div>

                <div className="mt-3 space-y-2.5 text-xs">
                  {([0, 1, 2] as const).map((idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span
                        className="font-mono text-[10px] font-bold shrink-0 mt-0.5"
                        style={{ color: act.accentHex }}
                      >
                        0{idx + 1}
                      </span>
                      {isEditing ? (
                        <textarea
                          rows={2}
                          value={items[idx]}
                          onChange={(e) => onUpdatePractice(act.id, idx, e.target.value)}
                          className="w-full border border-slate-600 bg-[#071122] px-2 py-1 text-[11px] leading-snug text-white focus:border-sky-400 focus:outline-none"
                        />
                      ) : (
                        <p className="text-[11px] leading-relaxed text-slate-200">{items[idx]}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────────────────── SLIDE 5.5 ───────────────────────── */
export function Slide5_5() {
  const [openQaIdx, setOpenQaIdx] = useState<number | null>(0);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Left: CLOs & SDGs Synthesis */}
      <div className="space-y-4 lg:col-span-6">
        <div className="border border-slate-800 bg-[#0B1931] p-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300 border-b border-slate-800 pb-2.5">
            Course Outline CLO Alignment (Lectures 1–9 vs Part 2)
          </p>
          <div className="mt-3 space-y-2 text-xs">
            {CLO_ALIGNMENT.map((c) => {
              const isPart2 = c.status.startsWith('Part 2');
              return (
                <div key={c.code} className="flex items-start justify-between gap-3 border-b border-slate-800/70 pb-2">
                  <div>
                    <span className="font-mono font-bold text-white mr-2">{c.code}</span>
                    <span className="text-slate-300">{c.summary}</span>
                  </div>
                  <span
                    className={`font-mono text-[10px] font-semibold shrink-0 whitespace-nowrap ${
                      isPart2 ? 'text-slate-400' : 'text-emerald-300'
                    }`}
                  >
                    {c.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border border-slate-800 bg-[#0F2140] p-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-300 mb-2.5">
            Official UN SDGs Supported (MP7102 Outline)
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 text-[11px]">
            {OFFICIAL_SDGS_SHORT.map((s) => (
              <div key={s.num} className="border border-slate-700/80 bg-[#071122] px-2.5 py-2">
                <p className="font-mono font-bold text-teal-300">SDG {s.num}</p>
                <p className="font-semibold text-white truncate">{s.title}</p>
                <p className="text-[10px] text-slate-400 truncate">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Expandable Professor Q&A Prep Cards */}
      <div className="border border-slate-800 bg-[#0B1931] p-5 lg:col-span-6">
        <div className="border-b border-slate-800 pb-3">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-300">
            Anticipated Q&A · Instructor Aziz Ahmed Channa
          </p>
          <h3 className="mt-1 text-base font-bold text-white">
            Team Q&A Defense Cards (All Members Prepared)
          </h3>
        </div>

        <div className="mt-4 space-y-2">
          {PROFESSOR_QA_CARDS.map((card, idx) => {
            const open = openQaIdx === idx;
            return (
              <div key={card.q} className="border border-slate-800 bg-[#071122]">
                <button
                  type="button"
                  onClick={() => setOpenQaIdx(open ? null : idx)}
                  className="flex w-full items-start justify-between gap-3 px-4 py-2.5 text-left text-xs font-bold text-white hover:bg-[#0F2140] transition-colors"
                  aria-expanded={open}
                >
                  <span>
                    <span className="font-mono text-rose-400 mr-2">Q{idx + 1}.</span>
                    {card.q}
                  </span>
                  {open ? (
                    <ChevronUp className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                  )}
                </button>
                {open && (
                  <div className="border-t border-slate-800 px-4 py-3 text-xs leading-relaxed text-slate-200">
                    <p>{card.a}</p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                      <span className="text-sky-300">Source: {card.ref}</span>
                      <span className="text-amber-300">Lead: {card.owner}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
