import { ArrowRight, Play, Layers } from 'lucide-react';
import { COURSE_INFO, PRESENTER_MEMBERS } from '../../data/courseData';

interface HeroOpeningProps {
  presenterNames: Record<number, string>;
  onStartPresentation: () => void;
  onJumpToSection: (sectionId: number) => void;
}

export default function HeroOpening({
  presenterNames,
  onStartPresentation,
  onJumpToSection,
}: HeroOpeningProps) {
  const totalMinutes = PRESENTER_MEMBERS.reduce((sum, m) => sum + m.allocatedMinutes, 0);

  return (
    <div className="relative overflow-hidden bg-[#0B1730] text-white">
      {/* Background Architectural Photograph with Navy Scrim */}
      <div className="absolute inset-0">
        <img
          src={COURSE_INFO.assets.heroHospital}
          alt="Modern sustainable smart public healthcare facility at twilight"
          className="h-full w-full object-cover object-center opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#081226]/95 via-[#0B1730]/85 to-[#112244]/90" />
      </div>

      {/* Subtle architectural grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #38BDF8 1px, transparent 1px), linear-gradient(to bottom, #38BDF8 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col justify-between px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        {/* Top Academic Line */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5 text-xs text-slate-300">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-mono font-semibold text-sky-300">MP7102</span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span>{COURSE_INFO.courseTitle}</span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span>{COURSE_INFO.classSection}</span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span>{COURSE_INFO.semester}</span>
          </div>
          <div className="text-xs text-slate-300">
            SZABIST Karachi <span className="mx-1.5 text-white/30">·</span> {COURSE_INFO.instructor}
          </div>
        </div>

        {/* Main Hero Content */}
        <div className="my-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
              Final Synthesis Presentation · 15 Sections · {totalMinutes} Minutes
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              The Project Management Journey
              <span className="mt-2 block text-sky-300">From Vision to Value</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Connecting Project Management Principles, Strategic Decisions, Practical Tools and Real-World Applications — anchored in{' '}
              <span className="font-semibold text-white">PMBOK® Guide Eighth Edition (2025)</span> and illustrated through a{' '}
              <span className="font-semibold text-white">Smart Public Healthcare Facility</span> simulation in Pakistan.
            </p>

            {/* Opening Thought Question */}
            <div className="mt-7 border-t border-white/15 pt-5 max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                Opening Question
              </p>
              <p className="mt-1.5 text-base font-medium italic text-white/95 sm:text-lg">
                “Why do well-funded projects sometimes finish on time and still fail to deliver lasting value?”
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartPresentation}
                className="inline-flex items-center gap-2 bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
              >
                <Play className="h-4 w-4 fill-current" />
                Start Presentation
              </button>
              <button
                type="button"
                onClick={() => onJumpToSection(2)}
                className="inline-flex items-center gap-2 border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-sky-300 hover:bg-white/10 whitespace-nowrap"
              >
                <Layers className="h-4 w-4" />
                Explore Course Roadmap
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Lifecycle Flow SVG Diagram */}
          <div className="lg:col-span-4">
            <div className="border border-white/15 bg-[#081226]/70 p-6 backdrop-blur-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                Simulation Thread · Illustrative Only
              </p>
              <p className="mt-1 text-base font-bold text-white">
                Smart Public Healthcare Facility
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                A learning simulation demonstrating how all 7 PMBOK® 8 performance domains interact across a hospital lifecycle in Pakistan.
              </p>

              {/* Animated SVG Lifecycle Progress Arc */}
              <svg
                viewBox="0 0 300 185"
                className="mt-5 w-full h-auto"
                role="img"
                aria-label="Project management lifecycle from Initiating to Value"
              >
                <defs>
                  <linearGradient id="journeyLine" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>
                </defs>
                {/* Connecting paths */}
                <path
                  d="M 28 38 L 150 38 L 272 38 L 272 104 L 150 104 L 28 104 L 28 158 L 272 158"
                  fill="none"
                  stroke="rgba(148,163,184,0.28)"
                  strokeWidth="2"
                />
                <path
                  d="M 28 38 L 150 38 L 272 38 L 272 104 L 150 104 L 28 104 L 28 158 L 272 158"
                  fill="none"
                  stroke="url(#journeyLine)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                {/* Stage Nodes */}
                {[
                  { x: 28, y: 38, label: '01 Vision', sub: 'Charter' },
                  { x: 150, y: 38, label: '02 Plan', sub: 'Risk & WBS' },
                  { x: 272, y: 38, label: '03 Source', sub: 'Contracts' },
                  { x: 272, y: 104, label: '04 Build', sub: 'Teams' },
                  { x: 150, y: 104, label: '05 Control', sub: 'EVM & ICC' },
                  { x: 28, y: 104, label: '06 Close', sub: 'Handover' },
                ].map((n) => (
                  <g key={n.label}>
                    <circle cx={n.x} cy={n.y} r="6" fill="#0B1730" stroke="#38BDF8" strokeWidth="2" />
                    <text
                      x={n.x}
                      y={n.y - 14}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {n.label}
                    </text>
                    <text
                      x={n.x}
                      y={n.y + 18}
                      textAnchor="middle"
                      fill="#94A3B8"
                      fontSize="9"
                      fontFamily="DM Sans, sans-serif"
                    >
                      {n.sub}
                    </text>
                  </g>
                ))}
                {/* Final Value Outcome Node */}
                <rect x="75" y="143" width="150" height="30" fill="#1D4ED8" stroke="#38BDF8" strokeWidth="1" />
                <text
                  x="150"
                  y="162"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  SUSTAINABLE PUBLIC VALUE
                </text>
              </svg>

              <p className="mt-3 text-[11px] text-slate-400">
                Note: All healthcare simulation figures are labeled illustrative. Case studies use actual course PDF data.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom 5-Member Presentation Roster */}
        <div className="border-t border-white/15 pt-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
            <span className="font-semibold uppercase tracking-wider text-sky-300">
              5-Member Presentation Team · Editable in Presenter Notes
            </span>
            <span className="font-mono tabular-nums text-slate-300">
              Total target: {totalMinutes} min (20–30 min window)
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PRESENTER_MEMBERS.map((member) => (
              <button
                key={member.id}
                type="button"
                onClick={() => onJumpToSection(member.sectionIds[0])}
                className="group border-t border-white/15 pt-3 text-left transition-colors hover:border-sky-300"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-sky-300 tabular-nums">
                  <span>M{member.id}</span>
                  <span>{member.allocatedMinutes} min</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-white group-hover:text-sky-200 truncate">
                  {presenterNames[member.id] || member.defaultName}
                </p>
                <p className="text-xs text-slate-300">{member.roleTitle}</p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Sec. {member.sectionIds.length > 1
                    ? `${member.sectionIds[0]}–${member.sectionIds[member.sectionIds.length - 1]}`
                    : member.sectionIds[0]}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
