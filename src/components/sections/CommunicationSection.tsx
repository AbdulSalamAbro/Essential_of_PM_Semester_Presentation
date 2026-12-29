import { useState } from 'react';
import { AlertTriangle, CheckCircle2, MessageSquare, ArrowRightLeft, Radio } from 'lucide-react';
import SectionHeader from '../SectionHeader';

interface CommunicationSectionProps {
  presenterLabel: string;
  onJumpNext: () => void;
}

const COMM_METHODS = [
  {
    name: 'Interactive Communication',
    icon: MessageSquare,
    direction: 'Multi-directional · Real-time',
    examples: 'Steering committee reviews, clinical EHR workshops, daily stand-ups, conflict mediation.',
    bestFor: 'Ensuring shared understanding, resolving ambiguity, and building trust.',
  },
  {
    name: 'Push Communication',
    icon: Radio,
    direction: 'One-way · Dispatched',
    examples: 'Executive status memos, regulatory compliance filings, site safety alerts, SMS patient notices.',
    bestFor: 'Confirming a message was sent (does not guarantee comprehension or receipt).',
  },
  {
    name: 'Pull Communication',
    icon: ArrowRightLeft,
    direction: 'Self-service · On-demand',
    examples: 'PMIS dashboards, shared WBS & schedule repository, lessons-learned wiki, inspection records.',
    bestFor: 'Large volumes of live information accessed by many stakeholders at their own pace.',
  },
];

const FLOW_NODES = [
  { id: 'sponsor', label: 'Sponsor / Ministry', x: 110, y: 42 },
  { id: 'pm', label: 'Project Manager (PMIS Hub)', x: 350, y: 120, hub: true },
  { id: 'team', label: 'Engineering & IT Team', x: 590, y: 42 },
  { id: 'vendors', label: 'OEM & Civil Vendors', x: 590, y: 198 },
  { id: 'staff', label: 'Doctors & Nurses', x: 110, y: 198 },
  { id: 'community', label: 'Community & Regulators', x: 350, y: 242 },
];

export default function CommunicationSection({
  presenterLabel,
  onJumpNext,
}: CommunicationSectionProps) {
  const [scenarioMode, setScenarioMode] = useState<'effective' | 'failure'>('effective');

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeader
        code="07"
        dimension="Communication & Information Flow"
        weeksLabel="Week 10 · Stakeholders Domain"
        cloIds={['CLO 5']}
        presenterLabel={presenterLabel}
        title="Communication: Right Information, Right Channel, Right Time"
        lead="In PMBOK® 8th Edition, communications sit within the Stakeholders Performance Domain. Effective projects combine Push, Pull, and Interactive methods around a single PMIS source of truth."
        framework={{
          what: 'Communication planning, Push/Pull/Interactive methods, cross-cultural sender-receiver model, and PMIS information flow.',
          why: 'Most project surprises aren’t hidden failures—they are warnings sent on the wrong channel, too late, or without confirmation.',
          how: 'Compare the Effective PMIS Flow vs Poor Communication Failure scenario below across all six hospital stakeholder nodes.',
          application: 'Linking clinical staff, contractors, regulators, and the ministry through shared live status removes conflicting email spreadsheets.',
          connection: 'Enables Stakeholder Engagement (Sec. 8) and feeds accurate data into Integrated Dashboards (Sec. 9).',
          lesson: 'Sending information is not communicating—always verify decode, acknowledgment, and feedback across cultural contexts.',
        }}
        onJumpNext={onJumpNext}
        nextLabel="Stakeholders"
      />

      {/* 3 Methods Strip */}
      <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {COMM_METHODS.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.name} className="border-t-2 border-[#0B1730] bg-white p-6">
              <div className="flex items-center justify-between">
                <Icon className="h-4 w-4 text-blue-700" />
                <span className="text-[11px] font-medium text-slate-500">{m.direction}</span>
              </div>
              <h3 className="mt-3 text-base font-bold text-[#0B1730]">{m.name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{m.examples}</p>
              <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs text-slate-800">
                <strong>Best for:</strong> {m.bestFor}
              </p>
            </div>
          );
        })}
      </div>

      {/* Interactive Information Flow Diagram + Failure vs PMIS Toggle */}
      <div className="border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              Interactive Comparison · Hospital Information Architecture
            </p>
            <h3 className="mt-1 text-xl font-bold text-[#0B1730]">
              {scenarioMode === 'effective'
                ? 'Effective PMIS-Centered Communication Flow'
                : 'Breakdown Scenario: Fragmented Siloed Messaging'}
            </h3>
          </div>
          <div className="flex border border-slate-300 text-xs">
            <button
              type="button"
              onClick={() => setScenarioMode('effective')}
              className={`px-3.5 py-2 font-semibold transition-colors whitespace-nowrap ${
                scenarioMode === 'effective'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Effective PMIS Flow
            </button>
            <button
              type="button"
              onClick={() => setScenarioMode('failure')}
              className={`px-3.5 py-2 font-semibold transition-colors whitespace-nowrap ${
                scenarioMode === 'failure'
                  ? 'bg-red-700 text-white'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Poor Comm Failure
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* SVG Flow Diagram */}
          <div className="overflow-x-auto lg:col-span-7">
            <svg
              viewBox="0 0 700 280"
              className="w-full min-w-[520px] h-auto"
              role="img"
              aria-label="Project communication flow diagram across 6 stakeholder groups"
            >
              {FLOW_NODES.filter((n) => !n.hub).map((node) => {
                const isFailure = scenarioMode === 'failure';
                const brokenLink = isFailure && (node.id === 'vendors' || node.id === 'staff' || node.id === 'community');
                return (
                  <line
                    key={node.id}
                    x1="350"
                    y1="120"
                    x2={node.x}
                    y2={node.y}
                    stroke={brokenLink ? '#DC2626' : '#1D4ED8'}
                    strokeWidth={brokenLink ? '2' : '2.2'}
                    strokeDasharray={brokenLink ? '5 6' : 'none'}
                    opacity={brokenLink ? 0.75 : 0.6}
                  />
                );
              })}

              {FLOW_NODES.map((node) => {
                const isHub = Boolean(node.hub);
                const isBroken =
                  scenarioMode === 'failure' &&
                  (node.id === 'vendors' || node.id === 'staff' || node.id === 'community');
                return (
                  <g key={node.id}>
                    <rect
                      x={node.x - (isHub ? 105 : 88)}
                      y={node.y - 22}
                      width={isHub ? 210 : 176}
                      height="44"
                      fill={isHub ? '#0B1730' : isBroken ? '#FEF2F2' : '#FFFFFF'}
                      stroke={isHub ? '#38BDF8' : isBroken ? '#DC2626' : '#CBD5E1'}
                      strokeWidth={isHub ? '2' : '1.5'}
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      fill={isHub ? '#FFFFFF' : isBroken ? '#991B1B' : '#0F172A'}
                      fontSize={isHub ? '11.5' : '11'}
                      fontWeight={isHub ? '700' : '600'}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}

              {/* Small Noise Indicator in Failure Mode */}
              {scenarioMode === 'failure' && (
                <>
                  <text x="485" y="162" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">
                    ✗ Delay Hidden
                  </text>
                  <text x="210" y="165" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">
                    ✗ Old Specs
                  </text>
                  <text x="350" y="198" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">
                    ✗ Rumors / Silence
                  </text>
                </>
              )}
            </svg>
          </div>

          {/* Explanation Panel */}
          <div className="space-y-4 lg:col-span-5">
            {scenarioMode === 'effective' ? (
              <div className="border border-emerald-200 bg-emerald-50/60 p-5 text-xs leading-relaxed text-emerald-950">
                <div className="flex items-center gap-2 font-bold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Single Source of Truth Active</span>
                </div>
                <ul className="mt-3 space-y-2 text-slate-800">
                  <li>· <strong>PMIS Portal (Pull):</strong> Every blueprint revision, inspection log, and schedule baseline carries one verified version.</li>
                  <li>· <strong>Weekly Site Sync (Interactive):</strong> Vendors flag MRI dispatch risks early while alternatives still exist.</li>
                  <li>· <strong>Clinical Huddles:</strong> Nurses and doctors co-validate EHR screens before code freeze.</li>
                  <li>· <strong>Local-Language Briefs (Push):</strong> Community hears accurate construction access schedules first.</li>
                </ul>
              </div>
            ) : (
              <div className="border border-red-200 bg-red-50/70 p-5 text-xs leading-relaxed text-red-950">
                <div className="flex items-center gap-2 font-bold text-red-800">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>Costly Consequences of Siloed Channels</span>
                </div>
                <ul className="mt-3 space-y-2 text-slate-800">
                  <li>· <strong>Vendor Email Buried:</strong> A 6-week MRI delay stays inside one inbox for 18 days—destroying recovery float.</li>
                  <li>· <strong>Version Confusion:</strong> Contractors build from Rev-2 radiation shielding PDF instead of approved Rev-4 → rework.</li>
                  <li>· <strong>Cross-Cultural Noise:</strong> Technical jargon alienates community leaders → rumors trigger protests over ambulance lanes.</li>
                  <li>· <strong>No Feedback Loop:</strong> Staff receive push memos without being heard → low EHR adoption post-launch.</li>
                </ul>
              </div>
            )}

            {/* Cross-Cultural Sender-Receiver Strip */}
            <div className="border-t border-slate-200 pt-4 text-xs">
              <p className="font-semibold uppercase tracking-wider text-slate-500 text-[10px]">
                PMBOK® 8 Cross-Cultural Model (p. 152)
              </p>
              <p className="mt-1.5 font-mono text-[11px] text-[#0B1730]">
                Encode → Transmit → Decode → Acknowledge → Feedback
              </p>
              <p className="mt-1 text-slate-600">
                Watch for <strong>noise</strong> at every step: language barriers (Urdu/English), hierarchy hesitation, time-zone lag with foreign OEMs, and digital-literacy gaps.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
