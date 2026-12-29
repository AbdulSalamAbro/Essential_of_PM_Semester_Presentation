import { useState } from 'react';
import { ArrowRight, Compass, ShieldAlert, Briefcase, Users, Layers } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import {
  COURSE_WEEKS,
  PMBOK8_DOMAINS,
  PMBOK8_PRINCIPLES,
  type CourseWeek,
} from '../../data/courseData';

interface BigPictureRoadmapProps {
  presenterLabel: string;
  onJumpToSection: (sectionId: number) => void;
}

const DIMENSIONS: {
  key: CourseWeek['dimension'];
  label: string;
  weeks: string;
  icon: typeof Compass;
  summary: string;
  targetSection: number;
}[] = [
  {
    key: 'Foundations',
    label: 'Foundations & Context',
    weeks: 'Weeks 1–2',
    icon: Compass,
    summary: 'Project value, Iron Triangle, EEFs/OPAs, org structures, ethics, and core concepts.',
    targetSection: 3,
  },
  {
    key: 'Risk',
    label: 'Risk & Uncertainty',
    weeks: 'Weeks 3–4',
    icon: ShieldAlert,
    summary: 'Risk identification, 5×5 P&I threats/opportunities, quantitative exposure, and responses.',
    targetSection: 4,
  },
  {
    key: 'Procurement & Resources',
    label: 'Procurement & Teams',
    weeks: 'Weeks 5–6, 9',
    icon: Briefcase,
    summary: 'Make-or-Buy, SOW/RFP, contract types, WBS/RBS, RACI accountability, and conflict handling.',
    targetSection: 5,
  },
  {
    key: 'Comms & Stakeholders',
    label: 'Communication & Stakeholders',
    weeks: 'Weeks 10–12',
    icon: Users,
    summary: 'Push/Pull/Interactive channels, PMIS, Power-Interest matrix, issues, and lessons learned.',
    targetSection: 7,
  },
  {
    key: 'Integration & Delivery',
    label: 'Integration, Controls & Delivery',
    weeks: 'Weeks 7, 13–15',
    icon: Layers,
    summary: 'EVM controls, change governance, predictive/agile/hybrid tailoring, cases, and closure.',
    targetSection: 9,
  },
];

const FOCUS_AREAS = [
  { name: 'Initiating', count: 2, summary: 'Authorize project & identify initial stakeholders.' },
  { name: 'Planning', count: 20, summary: 'Establish scope, schedule, finance, risk, sourcing & comms baselines.' },
  { name: 'Executing', count: 8, summary: 'Acquire resources, lead team, implement quality, risk & stakeholder plans.' },
  { name: 'Monitoring & Controlling', count: 9, summary: 'Track performance, EVM variance, scope validation & change control.' },
  { name: 'Closing', count: 1, summary: 'Formal deliverable acceptance, lessons learned & phase/project closure.' },
];

export default function BigPictureRoadmap({
  presenterLabel,
  onJumpToSection,
}: BigPictureRoadmapProps) {
  const [selectedDimension, setSelectedDimension] = useState<CourseWeek['dimension'] | 'All'>('All');
  const [selectedDomainName, setSelectedDomainName] = useState<string>(PMBOK8_DOMAINS[0].name);
  const [activeTab, setActiveTab] = useState<'principles' | 'domains'>('principles');

  const filteredWeeks =
    selectedDimension === 'All'
      ? COURSE_WEEKS
      : COURSE_WEEKS.filter((w) => w.dimension === selectedDimension);

  const selectedDomain =
    PMBOK8_DOMAINS.find((d) => d.name === selectedDomainName) ?? PMBOK8_DOMAINS[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeader
        code="02"
        dimension="Course Architecture"
        weeksLabel="Weeks 1–15"
        cloIds={['CLO 1', 'CLO 2', 'CLO 3', 'CLO 4', 'CLO 5', 'CLO 6']}
        presenterLabel={presenterLabel}
        title="The Big Picture: How the Entire Semester Connects"
        lead="Rather than isolated weekly lectures, MP7102 forms one integrated system aligned with PMBOK® Guide Eighth Edition (2025): 6 principles, 5 focus areas, and 7 performance domains containing 40 nonprescriptive processes."
        framework={{
          what: 'A unified roadmap linking all 15 weeks of MP7102 to the PMBOK® 8th Edition framework.',
          why: 'Projects rarely fail because of one missing template—they fail when domains operate in disconnected silos.',
          how: 'Filter the 5 learning dimensions below to inspect weekly topics, assessments, and CLOs, then explore PMBOK® 8 principles and domains.',
          application: 'Every decision on the Smart Public Healthcare Facility triggers updates across Scope, Schedule, Finance, Risk, Resources, Stakeholders, and Governance.',
          connection: 'Connects directly to every downstream section (Sections 3–14).',
          lesson: 'Think in systems: PMBOK® 8 embeds Procurement inside Governance (Plan Sourcing Strategy) & Appendix X4—reflecting modern holistic delivery.',
        }}
        onJumpNext={() => onJumpToSection(3)}
        nextLabel="Foundations"
      />

      {/* 5 Focus Areas Horizontal Journey Strip */}
      <div className="mb-10 border-y border-slate-200 bg-white py-5 px-4 sm:px-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="font-semibold uppercase tracking-wider text-slate-700">
            PMBOK® 8 Five Focus Areas · 40 Processes Total
          </span>
          <span className="font-mono tabular-nums text-blue-700">2 + 20 + 8 + 9 + 1 = 40</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {FOCUS_AREAS.map((fa, idx) => (
            <div key={fa.name} className="relative flex flex-col gap-1 border-t border-slate-200 pt-3 lg:border-t-0 lg:pt-0">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-mono font-semibold text-blue-700">0{idx + 1}</span>
                <span className="font-mono text-xs text-slate-500 tabular-nums">{fa.count} proc.</span>
              </div>
              <p className="text-sm font-bold text-[#0B1730]">{fa.name}</p>
              <p className="text-xs leading-relaxed text-slate-600">{fa.summary}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 5 Learning Dimensions Filter Strip */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-lg font-bold text-[#0B1730]">
          15-Week Course Journey by Learning Dimension
        </h3>
        <button
          type="button"
          onClick={() => setSelectedDimension('All')}
          className={`text-xs font-semibold transition-colors ${
            selectedDimension === 'All'
              ? 'text-blue-700 underline underline-offset-4'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          Show All 15 Weeks
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {DIMENSIONS.map((dim) => {
          const Icon = dim.icon;
          const active = selectedDimension === dim.key;
          return (
            <button
              key={dim.key}
              type="button"
              onClick={() => setSelectedDimension(active ? 'All' : dim.key)}
              className={`border p-4 text-left transition-colors ${
                active
                  ? 'border-blue-600 bg-[#0B1730] text-white'
                  : 'border-slate-200 bg-white text-slate-900 hover:border-blue-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon className={`h-4 w-4 ${active ? 'text-sky-300' : 'text-blue-700'}`} />
                <span className={`font-mono text-[11px] ${active ? 'text-sky-200' : 'text-slate-500'}`}>
                  {dim.weeks}
                </span>
              </div>
              <p className="mt-3 text-sm font-bold leading-snug">{dim.label}</p>
              <p className={`mt-1.5 text-xs leading-relaxed ${active ? 'text-slate-300' : 'text-slate-600'}`}>
                {dim.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Compact Course Weeks Data Table */}
      <div className="mt-6 overflow-x-auto border border-slate-200 bg-white">
        <table className="w-full min-w-[680px] border-collapse text-left text-xs md:text-[13px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
              <th className="px-4 py-3 w-20">Week</th>
              <th className="px-4 py-3">MP7102 Session Topic</th>
              <th className="px-4 py-3 w-44">Assessment</th>
              <th className="px-4 py-3 w-28">CLOs</th>
              <th className="px-4 py-3 w-24 text-right">Explore</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredWeeks.map((w) => (
              <tr key={w.week} className="hover:bg-slate-50/80 transition-colors">
                <td className="px-4 py-3 font-mono font-semibold text-blue-700 tabular-nums">
                  W{String(w.week).padStart(2, '0')}
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium text-slate-900">{w.topic}</p>
                  {w.note && (
                    <p className="mt-0.5 text-[11px] text-amber-800">
                      Source note: {w.note}
                    </p>
                  )}
                </td>
                <td className="px-4 py-3 text-slate-600">{w.assessment}</td>
                <td className="px-4 py-3 font-mono text-xs text-slate-700">{w.clos}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => onJumpToSection(w.linkedSectionId)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-[#0B1730]"
                  >
                    Go
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PMBOK 8 Principles vs 7 Performance Domains Explorer */}
      <div className="mt-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-lg font-bold text-[#0B1730]">
              PMBOK® Guide Eighth Edition (2025) Architecture
            </h3>
            <p className="text-xs text-slate-600">
              Consolidated from 12 principles in PMBOK 7 to 6 actionable principles across 3 mindsets, paired with 7 domains.
            </p>
          </div>
          <div className="flex border border-slate-300 bg-white">
            <button
              type="button"
              onClick={() => setActiveTab('principles')}
              className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'principles'
                  ? 'bg-[#0B1730] text-white'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              6 Principles (3 Mindsets)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('domains')}
              className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'domains'
                  ? 'bg-[#0B1730] text-white'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              7 Domains (40 Processes)
            </button>
          </div>
        </div>

        {activeTab === 'principles' ? (
          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
            {PMBOK8_PRINCIPLES.map((p) => (
              <div key={p.number} className="border-t border-slate-300 pt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-blue-700 tabular-nums">
                    Principle 0{p.number}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {p.mindset}
                  </span>
                </div>
                <h4 className="mt-2 text-base font-bold text-[#0B1730]">{p.name}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.summary}</p>
                <p className="mt-3 text-xs leading-relaxed text-slate-800">
                  <span className="font-semibold text-blue-700">Healthcare action:</span>{' '}
                  {p.healthcareAction}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-wrap gap-2 lg:col-span-4 lg:flex-col">
              {PMBOK8_DOMAINS.map((d) => {
                const active = d.name === selectedDomain.name;
                return (
                  <button
                    key={d.name}
                    type="button"
                    onClick={() => setSelectedDomainName(d.name)}
                    className={`flex items-center justify-between border px-4 py-3 text-left text-sm transition-colors ${
                      active
                        ? 'border-blue-600 bg-[#0B1730] text-white'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-blue-400'
                    }`}
                  >
                    <span className="font-semibold">{d.name}</span>
                    <span className={`font-mono text-xs tabular-nums ${active ? 'text-sky-300' : 'text-slate-500'}`}>
                      {d.processCount} proc.
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="border border-slate-200 bg-white p-6 lg:col-span-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4">
                <h4 className="text-xl font-bold text-[#0B1730]">
                  {selectedDomain.name} Performance Domain
                </h4>
                <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                  {selectedDomain.processCount} Nonprescriptive Processes
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {selectedDomain.summary}
              </p>
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {selectedDomain.processes.map((proc, idx) => (
                  <div
                    key={proc}
                    className="flex items-start gap-2.5 border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs font-medium text-slate-800"
                  >
                    <span className="font-mono text-blue-700 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{proc}</span>
                  </div>
                ))}
              </div>
              {selectedDomain.name === 'Governance' && (
                <p className="mt-4 text-xs leading-relaxed text-slate-600 border-t border-slate-100 pt-3">
                  <span className="font-semibold text-[#0B1730]">Important PMBOK® 8 Update:</span>{' '}
                  Procurement is no longer a standalone domain. Sourcing strategy sits inside Governance (<em>Plan Sourcing Strategy</em>), while procurement execution and contracts live in <strong>Appendix X4: Procurement</strong>.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
