import { useState } from 'react';
import SectionHeader from '../SectionHeader';
import { COURSE_INFO } from '../../data/courseData';
import { RACI_MATRIX, RACI_ROLES, type RACILetter } from '../../data/simulationData';

interface ResourceTeamSectionProps {
  presenterLabel: string;
  onJumpNext: () => void;
}

const RACI_STYLES: Record<RACILetter, string> = {
  A: 'bg-[#0B1730] text-white font-bold',
  R: 'bg-[#1D4ED8] text-white font-bold',
  C: 'bg-sky-100 text-sky-900 font-semibold',
  I: 'bg-slate-100 text-slate-600 font-medium',
};

const CONFLICT_TECHNIQUES = [
  {
    name: 'Collaborate / Problem-Solve',
    outcome: 'Win–Win (Best long-term)',
    application: 'Bring civil engineers and IT leads together to reroute conduits cleanly without blocking MRI shielding.',
    recommended: true,
  },
  {
    name: 'Compromise / Reconcile',
    outcome: 'Lose–Lose / Partial satisfaction',
    application: 'Split weekend access between civil finishing and network cabling crews when timeline is tight.',
    recommended: false,
  },
  {
    name: 'Smooth / Accommodate',
    outcome: 'Yield to preserve relationship',
    application: 'Defer minor room-color preference to keep clinical department heads aligned on workflow changes.',
    recommended: false,
  },
  {
    name: 'Force / Direct',
    outcome: 'Win–Lose (Emergency only)',
    application: 'Halt unsafe scaffolding immediately to enforce statutory safety rules—non-negotiable.',
    recommended: false,
  },
  {
    name: 'Withdraw / Avoid',
    outcome: 'Postpone / Temporary cool-off',
    application: 'Pause heated budget debate briefly until Finance verifies exact FX vendor quotes.',
    recommended: false,
  },
];

const TUCKMAN_STAGES = [
  { stage: 'Forming', focus: 'Establish clear charter, RACI, and ground rules.' },
  { stage: 'Storming', focus: 'Facilitate open conflict resolution and build safety.' },
  { stage: 'Norming', focus: 'Align cadences, shared trust, and team working agreements.' },
  { stage: 'Performing', focus: 'Empower high-trust execution and proactive issue solving.' },
  { stage: 'Adjourning', focus: 'Recognize effort, capture lessons learned, release staff cleanly.' },
];

export default function ResourceTeamSection({
  presenterLabel,
  onJumpNext,
}: ResourceTeamSectionProps) {
  const [highlightRole, setHighlightRole] = useState<string>('All');
  const [selectedRowIdx, setSelectedRowIdx] = useState<number>(0);
  const [selectedConflict, setSelectedConflict] = useState<string>(CONFLICT_TECHNIQUES[0].name);

  const activeRow = RACI_MATRIX[selectedRowIdx];
  const activeConflict =
    CONFLICT_TECHNIQUES.find((c) => c.name === selectedConflict) ?? CONFLICT_TECHNIQUES[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeader
        code="06"
        dimension="People, Resources & Leadership"
        weeksLabel="Week 9 · Resources Domain"
        cloIds={['CLO 3']}
        presenterLabel={presenterLabel}
        title="Teams, Accountability & Conflict Leadership"
        lead="Contracts secure equipment and expertise—but people deliver projects. Clear RACI accountability, smart resource leveling, and constructive conflict resolution turn cross-functional specialists into one delivery team."
        framework={{
          what: 'Resource planning, team acquisition, RAM/RACI governance, Tuckman team stages, leadership styles, and PMBOK® 8 conflict resolution.',
          why: 'Ambiguous ownership creates finger-pointing when deadlines tighten, especially in matrix environments.',
          how: 'Filter the interactive RACI matrix by role below, click any deliverable row for rationale, and test the 5 conflict-resolution techniques.',
          application: 'Every hospital deliverable has exactly one Accountable (A) owner across Sponsor, PM, Risk Mgr, Procurement, Engineering, Quality Lead, and Vendors.',
          connection: 'Complements Procurement external teams (Sec. 5) and feeds Communication cadences (Sec. 7).',
          lesson: 'Rule of RACI: Multiple people can be Responsible (R), but exactly ONE person must be Accountable (A) for each deliverable.',
        }}
        onJumpNext={onJumpNext}
        nextLabel="Communication"
      />

      {/* Top Editorial Split: Collaboration Image + Tuckman Stages */}
      <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="relative overflow-hidden border border-slate-200 bg-slate-100 lg:col-span-5">
          <img
            src={COURSE_INFO.assets.teamCollab}
            alt="Project management and engineering team reviewing architectural blueprints"
            className="h-64 w-full object-cover lg:h-full"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="border border-slate-200 bg-white p-6 lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
            Team Development & Resource Optimization
          </p>
          <h3 className="mt-1 text-xl font-bold text-[#0B1730]">
            Building High-Trust Teams (Tuckman Stages)
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-5">
            {TUCKMAN_STAGES.map((t, i) => (
              <div key={t.stage} className="border-t border-slate-300 pt-2.5 text-xs">
                <span className="font-mono text-[11px] text-blue-700 font-semibold">0{i + 1}</span>
                <p className="font-bold text-[#0B1730] mt-0.5">{t.stage}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{t.focus}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2 text-xs">
            <div>
              <p className="font-bold text-[#0B1730]">Resource Leveling</p>
              <p className="mt-1 text-slate-600">
                Resolves over-allocation by adjusting start/finish dates—<strong>can extend</strong> the critical path and end date.
              </p>
            </div>
            <div>
              <p className="font-bold text-[#0B1730]">Resource Smoothing</p>
              <p className="mt-1 text-slate-600">
                Adjusts activities strictly within available float so the <strong>project completion date stays unchanged</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive RACI Matrix */}
      <div className="border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              Interactive Responsibility Assignment Matrix
            </p>
            <h3 className="mt-1 text-xl font-bold text-[#0B1730]">
              RACI Matrix — Smart Public Healthcare Facility
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px]">
            {(['R', 'A', 'C', 'I'] as RACILetter[]).map((l) => (
              <span key={l} className="inline-flex items-center gap-1.5">
                <span className={`inline-flex h-5 w-5 items-center justify-center font-mono ${RACI_STYLES[l]}`}>
                  {l}
                </span>
                <span className="text-slate-600">
                  {l === 'R' ? 'Responsible' : l === 'A' ? 'Accountable' : l === 'C' ? 'Consulted' : 'Informed'}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Role Filter Buttons */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setHighlightRole('All')}
            className={`border px-2.5 py-1 text-xs font-semibold ${
              highlightRole === 'All'
                ? 'border-[#0B1730] bg-[#0B1730] text-white'
                : 'border-slate-200 text-slate-600 hover:border-blue-500'
            }`}
          >
            All 7 Roles
          </button>
          {RACI_ROLES.map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setHighlightRole(role)}
              className={`border px-2.5 py-1 text-xs font-semibold ${
                highlightRole === role
                  ? 'border-blue-600 bg-blue-50 text-blue-900'
                  : 'border-slate-200 text-slate-600 hover:border-blue-400'
              }`}
            >
              {role}
            </button>
          ))}
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[740px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                <th className="px-3 py-3 w-64">Deliverable / Governance Gate</th>
                <th className="px-2 py-3 w-28">Phase</th>
                {RACI_ROLES.map((role) => (
                  <th
                    key={role}
                    className={`px-2 py-3 text-center ${
                      highlightRole === role ? 'bg-blue-50 text-blue-800' : ''
                    }`}
                  >
                    {role}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {RACI_MATRIX.map((row, idx) => {
                const isSelected = idx === selectedRowIdx;
                return (
                  <tr
                    key={row.deliverable}
                    onClick={() => setSelectedRowIdx(idx)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-blue-50/60' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="px-3 py-2.5 font-semibold text-[#0B1730]">{row.deliverable}</td>
                    <td className="px-2 py-2.5 text-slate-500">{row.phase}</td>
                    {RACI_ROLES.map((role) => {
                      const val = row.assignments[role];
                      const dimmed = highlightRole !== 'All' && highlightRole !== role;
                      return (
                        <td
                          key={role}
                          className={`px-2 py-2.5 text-center transition-opacity ${
                            dimmed ? 'opacity-25' : 'opacity-100'
                          }`}
                        >
                          <span
                            className={`inline-flex h-6 w-6 items-center justify-center font-mono text-[11px] ${RACI_STYLES[val]}`}
                          >
                            {val}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-700">
          <span className="font-semibold text-blue-700">Selected Gate Rationale ({activeRow.deliverable}):</span>{' '}
          {activeRow.rationale}
        </div>
      </div>

      {/* PMBOK 8 Five Conflict Resolution Techniques */}
      <div className="mt-10 border border-slate-200 bg-white p-6 md:p-8">
        <div className="border-b border-slate-100 pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
            PMBOK® 8th Edition · p. 157 Scenario
          </p>
          <h3 className="mt-1 text-xl font-bold text-[#0B1730]">
            Conflict Resolution: Civil vs IT Conduit Clash
          </h3>
          <p className="mt-1 text-xs text-slate-600">
            Explore how each of the five conflict-resolution techniques plays out when two teams dispute hospital floor-routing priorities.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-wrap gap-2 lg:col-span-5 lg:flex-col">
            {CONFLICT_TECHNIQUES.map((t) => {
              const active = t.name === activeConflict.name;
              return (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setSelectedConflict(t.name)}
                  className={`border px-4 py-3 text-left text-xs transition-colors ${
                    active
                      ? 'border-[#0B1730] bg-[#0B1730] text-white'
                      : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-blue-500'
                  }`}
                >
                  <p className="font-bold">{t.name}</p>
                  <p className={`mt-0.5 text-[11px] ${active ? 'text-sky-300' : 'text-slate-500'}`}>
                    {t.outcome}
                  </p>
                </button>
              );
            })}
          </div>
          <div className="flex flex-col justify-center border border-slate-200 bg-slate-50/50 p-6 lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              {activeConflict.recommended ? 'Recommended Default for Complex Issues' : 'Situational Tool'}
            </p>
            <h4 className="mt-1 text-xl font-bold text-[#0B1730]">{activeConflict.name}</h4>
            <p className="mt-1 text-xs font-medium text-slate-500">Typical outcome: {activeConflict.outcome}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-800">
              <strong>Hospital application:</strong> {activeConflict.application}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
