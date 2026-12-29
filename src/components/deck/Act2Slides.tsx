import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PERFORMANCE_DOMAINS, type DomainId } from '../../data/deckData';

/* ───────────────────────── SLIDE 2.1 ───────────────────────── */
const FOCUS_AREAS = [
  { num: '01', name: 'Initiating', count: 2, desc: 'Authorize project & identify initial stakeholders.' },
  { num: '02', name: 'Planning', count: 20, desc: 'Align baselines across scope, schedule, finance, risk & sourcing.' },
  { num: '03', name: 'Executing', count: 8, desc: 'Acquire teams, lead execution, QA, risk & stakeholder plans.' },
  { num: '04', name: 'Monitoring & Controlling', count: 9, desc: 'Track variance, validate scope, assess changes & monitor risks.' },
  { num: '05', name: 'Closing', count: 1, desc: 'Formal acceptance, lessons learned & phase/project closure.' },
];

export function Slide2_1() {
  return (
    <div className="space-y-5">
      {/* Top Bridge Visual: 5 Focus Areas × 7 Domains = 40 Processes */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { metric: '5', label: 'Focus Areas', sub: 'Reimagined Process Groups across lifecycle' },
          { metric: '7', label: 'Performance Domains', sub: 'Interconnected outcome-focused practice areas' },
          { metric: '40', label: 'Non-Prescriptive Processes', sub: 'Tailored to context—not a rigid checklist' },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="border border-slate-800 bg-[#0B1931] p-5 text-center"
            style={{ borderTop: `2px solid ${['#38BDF8', '#60A5FA', '#2DD4BF'][i]}` }}
          >
            <p className="font-mono text-4xl font-extrabold text-white tabular-nums">{stat.metric}</p>
            <p className="mt-1 text-sm font-bold text-sky-200">{stat.label}</p>
            <p className="mt-1 text-xs text-slate-400">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* 5 Focus Areas Horizontal Flow */}
      <div className="border border-slate-800 bg-[#0B1931] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-white">
            The 5 Focus Areas (Life Cycle Flow)
          </span>
          <span className="font-mono text-xs text-sky-300 tabular-nums">
            2 + 20 + 8 + 9 + 1 = 40 Processes
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {FOCUS_AREAS.map((fa) => (
            <div key={fa.name} className="border border-slate-800 bg-[#071122] p-4">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-sky-300 font-bold">{fa.num}</span>
                <span className="text-slate-400 tabular-nums">{fa.count} proc.</span>
              </div>
              <p className="mt-2 text-sm font-bold text-white">{fa.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{fa.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Note on Procurement */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <div className="border border-slate-800 bg-[#0F2140] px-5 py-4 lg:col-span-8 text-xs leading-relaxed text-slate-200">
          <span className="font-bold text-sky-300">Key PMBOK® 8th Ed. Structural Shift:</span>{' '}
          The 7 domains are <strong>Governance (9), Scope (6), Schedule (3), Finance (4), Stakeholders (7), Resources (5), and Risk (6)</strong>. Note that <strong>Procurement</strong> is integrated inside Governance (<em>Plan Sourcing Strategy</em>) and detailed in <strong>Appendix X4</strong>.
        </div>
        <div className="border border-slate-800 bg-[#0B1931] px-5 py-4 lg:col-span-4 text-xs leading-relaxed text-slate-300">
          <span className="font-bold text-emerald-300">Course Alignment:</span>{' '}
          Lectures 3–9 deep-dive 5 core domains; Procurement & Team/Resource execution follow in Part 2.
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── SLIDE 2.2 ───────────────────────── */
export function Slide2_2() {
  const [selectedId, setSelectedId] = useState<DomainId>('scope');
  const active =
    PERFORMANCE_DOMAINS.find((d) => d.id === selectedId) ?? PERFORMANCE_DOMAINS[0];

  // Radial positions on 440x360 viewBox
  const cx = 220;
  const cy = 180;
  const radius = 126;

  return (
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
      {/* Interactive 7-Node Radial SVG Hub */}
      <div className="flex flex-col items-center justify-center border border-slate-800 bg-[#0B1931] p-4 lg:col-span-6">
        <svg
          viewBox="0 0 440 360"
          className="w-full max-w-[440px] h-auto"
          role="img"
          aria-label="Interactive 7 Performance Domains radial diagram"
        >
          {/* Outer subtle ring */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="rgba(148,163,184,0.18)"
            strokeDasharray="4 5"
            strokeWidth="1.5"
          />

          {/* Ripple connection lines from active node to linked domains */}
          {PERFORMANCE_DOMAINS.map((d, i) => {
            const angle = (i * 2 * Math.PI) / 7 - Math.PI / 2;
            const x = cx + radius * Math.cos(angle);
            const y = cy + radius * Math.sin(angle);
            const isLinked = active.linkedDomains.includes(d.id);
            const isActive = d.id === active.id;

            // Connect every node gently to center hub
            return (
              <line
                key={`hub-${d.id}`}
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                stroke={isActive ? active.accent : isLinked ? active.accent : 'rgba(148,163,184,0.2)'}
                strokeWidth={isActive ? 2.5 : isLinked ? 1.8 : 1}
                strokeOpacity={isActive ? 1 : isLinked ? 0.65 : 0.35}
              />
            );
          })}

          {/* Center Value Node */}
          <circle cx={cx} cy={cy} r="44" fill="#0F2140" stroke={active.accent} strokeWidth="2" />
          <text x={cx} y={cy - 4} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
            INTENDED
          </text>
          <text x={cx} y={cy + 12} textAnchor="middle" fill={active.accent} fontSize="12" fontWeight="800">
            VALUE
          </text>

          {/* 7 Clickable Domain Nodes */}
          {PERFORMANCE_DOMAINS.map((d, i) => {
            const angle = (i * 2 * Math.PI) / 7 - Math.PI / 2;
            const x = cx + radius * Math.cos(angle);
            const y = cy + radius * Math.sin(angle);
            const isActive = d.id === active.id;
            const isLinked = active.linkedDomains.includes(d.id);

            return (
              <g
                key={d.id}
                onClick={() => setSelectedId(d.id)}
                style={{ cursor: 'pointer' }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(d.id);
                  }
                }}
              >
                <rect
                  x={x - 52}
                  y={y - 20}
                  width="104"
                  height="40"
                  fill={isActive ? '#132648' : '#071122'}
                  stroke={isActive ? d.accent : isLinked ? active.accent : '#334155'}
                  strokeWidth={isActive ? 2.5 : 1.5}
                />
                <text
                  x={x}
                  y={y - 1}
                  textAnchor="middle"
                  fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                  fontSize="11"
                  fontWeight="700"
                >
                  {d.name}
                </text>
                <text
                  x={x}
                  y={y + 13}
                  textAnchor="middle"
                  fill={d.accent}
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {d.processCount} proc.
                </text>
              </g>
            );
          })}
        </svg>
        <p className="mt-1 text-[11px] text-slate-400">
          Click any domain node to inspect its key areas & cross-domain ripple effect.
        </p>
      </div>

      {/* Active Domain Details Panel */}
      <div className="flex flex-col justify-between border border-slate-800 bg-[#0F2140] p-6 lg:col-span-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/80 pb-3">
            <span className="font-mono text-xs font-bold uppercase" style={{ color: active.accent }}>
              {active.lectureRef}
            </span>
            <span className="font-mono text-xs text-slate-300 tabular-nums">
              {active.processCount} Processes
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-bold text-white">
            {active.name} Performance Domain
          </h3>
          <p className="mt-1 text-sm text-slate-300">{active.tagline}</p>

          <div className="mt-5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
              Core Focus Areas
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
              {active.keyAreas.map((k, idx) => (
                <div
                  key={k}
                  className="flex items-center gap-2 border border-slate-700/70 bg-[#071122] px-3 py-2 text-slate-100"
                >
                  <span className="font-mono text-[10px]" style={{ color: active.accent }}>
                    0{idx + 1}
                  </span>
                  <span>{k}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ripple Effect Highlight */}
        <div
          className="mt-5 border bg-[#071122] p-4 text-xs leading-relaxed"
          style={{ borderColor: `${active.accent}66` }}
        >
          <p className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: active.accent }}>
            Cross-Domain Ripple Effect
          </p>
          <p className="text-slate-200">{active.rippleText}</p>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-400">
            <span>Impacts:</span>
            {active.linkedDomains.map((id) => {
              const target = PERFORMANCE_DOMAINS.find((d) => d.id === id);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedId(id)}
                  className="inline-flex items-center gap-0.5 text-slate-200 hover:underline"
                >
                  {target?.name}
                  <ArrowRight className="h-2.5 w-2.5" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── SLIDE 2.3 ───────────────────────── */
const GOV_PILLARS = [
  { num: '01', name: 'Decision Authority', desc: 'Defines clearly who can authorize scope, cost, or priority decisions.' },
  { num: '02', name: 'Accountability', desc: 'Assigns clear ownership for outcomes—eliminating diffusion of blame.' },
  { num: '03', name: 'Oversight', desc: 'Tracks progress, baseline variance, quality compliance & audit health.' },
  { num: '04', name: 'Escalation', desc: 'Routes major blockers beyond PM authority to the right sponsor tier.' },
  { num: '05', name: 'Change Approval', desc: 'Evaluates impacts holistically before updating approved baselines.' },
  { num: '06', name: 'Strategic Alignment', desc: 'Ensures deliverables remain tied to real value & policy goals.' },
];

const CS1_STAKEHOLDERS = [
  { group: 'Citizens (Millions)', interest: 'Simple, secure, fast & accessible services (varying digital literacy).', posture: 'High Interest' },
  { group: 'Government Departments', interest: 'Meeting unique agency workflows while coordinating shared data.', posture: 'High Power & Interest' },
  { group: 'Technology Vendors', interest: 'Clear specs, fair contracts, timely sign-offs & payment milestones.', posture: 'Active Partners' },
  { group: 'Regulators & Privacy Bodies', interest: 'Data privacy, cybersecurity compliance & evolving legal mandates.', posture: 'High Power' },
  { group: 'Internal Employees / Staff', interest: 'Manageable workload, clear training & smooth legacy transition.', posture: 'Adoption Drivers' },
];

export function Slide2_3() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* 6 Governance Pillars */}
      <div className="border border-slate-800 bg-[#0B1931] p-5 lg:col-span-6">
        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300 border-b border-slate-800 pb-3">
          6 Governance Pillars · Lecture 3
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {GOV_PILLARS.map((g) => (
            <div key={g.num} className="border border-slate-800 bg-[#071122] p-3.5">
              <span className="font-mono text-[10px] font-bold text-sky-400">{g.num}</span>
              <p className="mt-1 text-sm font-bold text-white">{g.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{g.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study 1 Stakeholder Matrix */}
      <div className="border border-slate-800 bg-[#0F2140] p-5 lg:col-span-6">
        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-violet-300 border-b border-slate-700/80 pb-3">
          Case Study 1 · Smart Citizen Stakeholder Matrix (5 Groups)
        </p>
        <div className="mt-3 divide-y divide-slate-800/80 text-xs">
          {CS1_STAKEHOLDERS.map((s) => (
            <div key={s.group} className="py-3 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div>
                <p className="font-bold text-white">{s.group}</p>
                <p className="mt-0.5 text-slate-300 leading-relaxed">{s.interest}</p>
              </div>
              <span className="font-mono text-[10px] font-semibold text-violet-300 shrink-0 whitespace-nowrap sm:text-right">
                {s.posture}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
