import { useState } from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import { HEALTHCARE_STAKEHOLDERS, type StakeholderItem } from '../../data/simulationData';

interface StakeholderSectionProps {
  presenterLabel: string;
  onJumpNext: () => void;
}

const ENGAGEMENT_LEVELS = ['Unaware', 'Resistant', 'Neutral', 'Supportive', 'Leading'] as const;

export default function StakeholderSection({
  presenterLabel,
  onJumpNext,
}: StakeholderSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(HEALTHCARE_STAKEHOLDERS[2].id);

  const selected: StakeholderItem =
    HEALTHCARE_STAKEHOLDERS.find((s) => s.id === selectedId) ?? HEALTHCARE_STAKEHOLDERS[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeader
        code="08"
        dimension="Stakeholders, Issues & Knowledge"
        weeksLabel="Weeks 11–12"
        cloIds={['CLO 5', 'CLO 6']}
        presenterLabel={presenterLabel}
        title="Stakeholder Engagement, Issues & Lessons Learned"
        lead="Even a flawless engineering plan fails if key groups resist adoption. Mapping power, interest, and current vs desired engagement directs limited leadership time where it changes outcomes most."
        framework={{
          what: 'Power-Interest classification, Engagement Assessment Matrix (C vs D), issue resolution, trust building, and explicit vs tacit knowledge capture.',
          why: 'Unengaged high-interest end users (doctors, nurses, community) become late-stage blockers during go-live.',
          how: 'Click any of the 7 healthcare stakeholder groups plotted on the Power-Interest grid to inspect their strategy, channel, and risk.',
          application: 'Shifting clinicians from Resistant (C) to Supportive (D) before EHR launch requires co-design workshops—not top-down memos.',
          connection: 'Built on Communication channels (Sec. 7) and feeds Project Closure & Lessons Learned (Sec. 9 & 14, CLO 6).',
          lesson: 'Capture lessons learned continuously at every phase gate—don’t wait until closure when teams have dispersed.',
        }}
        onJumpNext={onJumpNext}
        nextLabel="Integration & EVM"
      />

      {/* Interactive Power-Interest Matrix + Inspector */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border border-slate-200 bg-white p-5 md:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-lg font-bold text-[#0B1730]">
                Interactive Power–Interest Matrix (7 Groups)
              </h3>
              <p className="text-xs text-slate-600">
                Click any marker to inspect tailored engagement strategy and communication channel.
              </p>
            </div>
          </div>

          <div className="relative mt-5 aspect-[16/11] w-full min-h-[300px] border border-slate-300 bg-slate-50">
            {/* Quadrant Grid Lines */}
            <div className="pointer-events-none absolute inset-0 grid grid-cols-2 grid-rows-2">
              <div className="border-b border-r border-slate-300 bg-slate-50 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Keep Satisfied
                </p>
                <p className="text-[10px] text-slate-400">High Power · Low Interest</p>
              </div>
              <div className="border-b border-slate-300 bg-blue-50/70 p-3 text-right">
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-800">
                  Manage Closely
                </p>
                <p className="text-[10px] text-blue-600/80">High Power · High Interest</p>
              </div>
              <div className="border-r border-slate-300 bg-white p-3 flex flex-col justify-end">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Monitor
                </p>
                <p className="text-[10px] text-slate-400">Low Power · Low Interest</p>
              </div>
              <div className="bg-sky-50/50 p-3 flex flex-col justify-end text-right">
                <p className="text-[10px] font-bold uppercase tracking-wider text-sky-800">
                  Keep Informed
                </p>
                <p className="text-[10px] text-sky-700/80">Low Power · High Interest</p>
              </div>
            </div>

            {/* Axis labels */}
            <span className="pointer-events-none absolute -left-1 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
              Power →
            </span>
            <span className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
              Interest →
            </span>

            {/* Plotted Stakeholder Nodes */}
            {HEALTHCARE_STAKEHOLDERS.map((s) => {
              const isSel = s.id === selected.id;
              const isGap = s.currentLevel !== s.desiredLevel;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedId(s.id)}
                  style={{
                    left: `${s.interest}%`,
                    bottom: `${s.power}%`,
                  }}
                  className={`absolute -translate-x-1/2 translate-y-1/2 px-2 py-1 text-[10px] font-bold transition-all whitespace-nowrap shadow-sm border ${
                    isSel
                      ? 'z-20 bg-[#0B1730] text-white border-sky-400 scale-105'
                      : isGap
                        ? 'z-10 bg-white text-slate-900 border-amber-500 hover:border-blue-600'
                        : 'z-10 bg-white text-slate-800 border-slate-300 hover:border-blue-600'
                  }`}
                >
                  {s.name.split(' ')[0]}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-[11px] text-slate-500">
            Amber-bordered markers indicate an active gap between Current (C) and Desired (D) engagement level.
          </p>
        </div>

        {/* Selected Stakeholder Details */}
        <div className="flex flex-col justify-between border border-slate-200 bg-white p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 text-xs">
              <span className="font-semibold uppercase tracking-wider text-blue-700">
                {selected.quadrant}
              </span>
              <span className="font-mono text-slate-500 tabular-nums">
                P:{selected.power} · I:{selected.interest}
              </span>
            </div>
            <h4 className="mt-3 text-xl font-bold text-[#0B1730]">{selected.name}</h4>
            <p className="text-xs text-slate-500">{selected.group}</p>

            <div className="mt-4 flex items-center gap-2 border-y border-slate-100 py-3 text-xs">
              <span className="text-slate-500">Current:</span>
              <span className={`font-bold ${selected.currentLevel === 'Resistant' ? 'text-red-700' : 'text-slate-900'}`}>
                {selected.currentLevel}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-slate-500">Desired:</span>
              <span className="font-bold text-emerald-700">{selected.desiredLevel}</span>
            </div>

            <div className="mt-4 space-y-3.5 text-xs leading-relaxed">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Primary Interest</p>
                <p className="mt-1 text-slate-800">{selected.primaryInterest}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Engagement Strategy</p>
                <p className="mt-1 text-slate-800">{selected.engagementStrategy}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Channel</p>
                <p className="mt-1 font-medium text-blue-700">{selected.commChannel}</p>
              </div>
              <div className="border-t border-slate-100 pt-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-red-700">Risk If Ignored</p>
                <p className="mt-1 text-slate-700">{selected.keyRiskIfIgnored}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Engagement Assessment Matrix (C vs D) */}
      <div className="mt-10 overflow-x-auto border border-slate-200 bg-white">
        <div className="border-b border-slate-100 px-5 py-4">
          <h3 className="text-base font-bold text-[#0B1730]">
            Stakeholder Engagement Assessment Matrix (C = Current · D = Desired)
          </h3>
        </div>
        <table className="w-full min-w-[640px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
              <th className="px-4 py-3">Stakeholder Group</th>
              {ENGAGEMENT_LEVELS.map((lvl) => (
                <th key={lvl} className="px-3 py-3 text-center w-24">
                  {lvl}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {HEALTHCARE_STAKEHOLDERS.map((s) => (
              <tr
                key={s.id}
                onClick={() => setSelectedId(s.id)}
                className={`cursor-pointer transition-colors ${
                  s.id === selected.id ? 'bg-blue-50/50' : 'hover:bg-slate-50'
                }`}
              >
                <td className="px-4 py-2.5 font-semibold text-[#0B1730]">{s.name}</td>
                {ENGAGEMENT_LEVELS.map((lvl) => {
                  const isC = s.currentLevel === lvl;
                  const isD = s.desiredLevel === lvl;
                  return (
                    <td key={lvl} className="px-3 py-2.5 text-center font-mono">
                      {isC && isD ? (
                        <span className="inline-block bg-emerald-700 px-2 py-0.5 text-[11px] font-bold text-white">
                          C·D
                        </span>
                      ) : isC ? (
                        <span className="inline-block bg-amber-600 px-2 py-0.5 text-[11px] font-bold text-white">
                          C
                        </span>
                      ) : isD ? (
                        <span className="inline-block bg-[#0B1730] px-2 py-0.5 text-[11px] font-bold text-white">
                          D
                        </span>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Knowledge Management: Explicit vs Tacit */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="border-t-2 border-[#0B1730] bg-white p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
            <BookOpen className="h-4 w-4" />
            Explicit Knowledge
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Easily codified and stored in OPAs: <strong>lessons-learned registers, inspection checklists, vendor SLA scorecards, radiation compliance filings, and EHR training manuals.</strong>
          </p>
        </div>
        <div className="border-t-2 border-slate-400 bg-white p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
            <BookOpen className="h-4 w-4" />
            Tacit Knowledge
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Experience-based insights shared through human interaction: <strong>peer shadowing during MRI calibration, informal debriefs with nurses, and seasoned PM judgment on local customs delays.</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
