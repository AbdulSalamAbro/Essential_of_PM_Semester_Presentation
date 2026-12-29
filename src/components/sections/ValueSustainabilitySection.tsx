import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import { COURSE_INFO, OFFICIAL_SDGS } from '../../data/courseData';

interface ValueSustainabilitySectionProps {
  presenterLabel: string;
  onJumpNext: () => void;
}

const VALUE_CHAIN = [
  { step: '01 · Outputs', title: 'Facility & Systems', text: 'Completed hospital wing, MRI suite, solar canopy, and live EHR portal.' },
  { step: '02 · Outcomes', title: 'Operational Shift', text: 'Faster triage, accurate digital records, lower diesel outage interruptions.' },
  { step: '03 · Benefits', title: 'Measurable Gains', text: 'Shorter patient wait times, fewer duplicate lab tests, lower energy OPEX.' },
  { step: '04 · Value', title: 'Lasting Impact', text: 'Equitable, dignified public healthcare serving communities sustainably.' },
];

const MAJOR_RECALLS = [
  { name: 'Takata Air Bags (2008)', cost: '$40.0B' },
  { name: 'Volkswagen Diesel (2015)', cost: '$18.3B' },
  { name: 'Merck Vioxx (2004)', cost: '$8.9B' },
  { name: 'Samsung Note 7 (2016)', cost: '$5.3B' },
  { name: 'GM Ignition Switch (2014)', cost: '$4.1B' },
  { name: 'Toyota Floor Mat (2010)', cost: '$3.2B' },
];

export default function ValueSustainabilitySection({
  presenterLabel,
  onJumpNext,
}: ValueSustainabilitySectionProps) {
  const [selectedSDG, setSelectedSDG] = useState<number>(OFFICIAL_SDGS[5].number); // SDG 13 default
  const activeSDG =
    OFFICIAL_SDGS.find((s) => s.number === selectedSDG) ?? OFFICIAL_SDGS[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeader
        code="11"
        dimension="Outcomes, Quality & Sustainability"
        weeksLabel="SDGs 4–17 · Lectures 4–5"
        cloIds={['CLO 1', 'CLO 5']}
        presenterLabel={presenterLabel}
        title="From Outputs to Sustainable Value & Quality"
        lead="Delivering a building is an output; improving community health cleanly for the next twenty years is value. MP7102 explicitly links quality prevention and resource choices to seven UN Sustainable Development Goals."
        framework={{
          what: 'Outputs → Outcomes → Benefits → Value chain, Cost of Quality, Sustainability Pyramid, and official MP7102 SDGs (4, 8, 9, 11, 12, 13, 17).',
          why: 'Skipping preventive quality or lifecycle sustainability looks cheaper today—but causes massive failure and operating costs later.',
          how: 'Trace the value chain, examine Cost of Quality recalls from Lectures 4–5, and click any SDG below for a concrete hospital decision.',
          application: 'Solar roofing, elevated monsoon-proof generators, and protected staff training convert capex into decades of resilient value.',
          connection: 'Reinforces PMBOK® 8 Principles 2 (Embed Quality), 5 (Focus on Value), and 6 (Integrate Sustainability).',
          lesson: 'Prevention costs pennies compared to external failure—in healthcare, escaped defects endanger lives.',
        }}
        onJumpNext={onJumpNext}
        nextLabel="Live Crisis Challenge"
      />

      {/* Top Feature Photo + Value Chain */}
      <div className="mb-10 overflow-hidden border border-slate-200 bg-white">
        <div className="relative h-64 w-full sm:h-72 lg:h-80">
          <img
            src={COURSE_INFO.assets.solarClinic}
            alt="Sunlit sustainable public hospital courtyard with rooftop solar panels"
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081226]/90 via-[#081226]/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
              PMBOK® 8 Principle 5 & 6 · Vision to Value
            </p>
            <h3 className="mt-1 text-2xl font-bold">
              Value Chain: Every Output Must Enable Real Community Benefit
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {VALUE_CHAIN.map((v, idx) => (
            <div key={v.step} className="p-5">
              <div className="flex items-center justify-between text-[11px] font-mono font-semibold text-blue-700">
                <span>{v.step}</span>
                {idx < VALUE_CHAIN.length - 1 && (
                  <ArrowRight className="hidden h-3.5 w-3.5 text-slate-300 lg:inline" />
                )}
              </div>
              <p className="mt-1.5 text-base font-bold text-[#0B1730]">{v.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{v.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Cost of Quality (Lectures 4–5) + Sustainability Pyramid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="border-b border-slate-100 pb-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              Lectures 4 & 5 · Quality Economics
            </p>
            <h3 className="text-base font-bold text-[#0B1730]">
              Cost of Quality & Real-World External Failure Recalls
            </h3>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
            <div className="bg-emerald-50/70 border border-emerald-200 p-4">
              <p className="font-bold text-emerald-900">Cost of Conformance (Proactive)</p>
              <p className="mt-1.5 text-slate-700">
                <strong>Prevention:</strong> Training, SOPs, design reviews, right equipment.<br />
                <strong>Appraisal:</strong> Testing, calibration, QA inspections.
              </p>
            </div>
            <div className="bg-red-50/70 border border-red-200 p-4">
              <p className="font-bold text-red-900">Cost of Nonconformance (Failure)</p>
              <p className="mt-1.5 text-slate-700">
                <strong>Internal:</strong> Rework, scrap, missed milestones.<br />
                <strong>External:</strong> Recalls, liabilities, patient harm, lost trust.
              </p>
            </div>
          </div>

          <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Six Biggest Recalls Cited in Course Slides (Lectures 4–5)
          </p>
          <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:grid-cols-3">
            {MAJOR_RECALLS.map((r) => (
              <div key={r.name} className="flex items-baseline justify-between border-b border-slate-100 py-1">
                <span className="text-slate-700 truncate pr-2">{r.name}</span>
                <span className="font-mono font-semibold text-red-700 tabular-nums shrink-0">{r.cost}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-slate-200 bg-white p-6 lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
            PMBOK® 8 Sustainability Pyramid
          </p>
          <h3 className="mt-1 text-base font-bold text-[#0B1730]">
            Prioritize Avoidance Over Offset
          </h3>
          <div className="mt-5 space-y-2.5 text-xs">
            {[
              { tier: '1. Avoid (Strongest)', w: '100%', cls: 'bg-[#0B1730] text-white', note: 'Design out diesel reliance & toxic waste' },
              { tier: '2. Minimize', w: '82%', cls: 'bg-[#1D4ED8] text-white', note: 'LED daylighting, low-water fixtures' },
              { tier: '3. Restore', w: '64%', cls: 'bg-sky-600 text-white', note: 'Native courtyard shade & rainwater recharge' },
              { tier: '4. Compensate / Offset', w: '48%', cls: 'bg-slate-200 text-slate-800', note: 'Last resort when impact cannot be removed' },
            ].map((item) => (
              <div key={item.tier}>
                <div
                  className={`px-3 py-2 font-semibold ${item.cls}`}
                  style={{ width: item.w }}
                >
                  {item.tier}
                </div>
                <p className="mt-0.5 text-[11px] text-slate-500">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Official Course SDGs Interactive Matrix (4, 8, 9, 11, 12, 13, 17) */}
      <div className="mt-10 border border-slate-200 bg-white p-6 md:p-8">
        <div className="border-b border-slate-100 pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
            Official MP7102 Outline Alignment
          </p>
          <h3 className="mt-1 text-xl font-bold text-[#0B1730]">
            Seven Course-Aligned UN SDGs
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 max-w-3xl">
            “{COURSE_INFO.officialSDGStatement}”
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {OFFICIAL_SDGS.map((sdg) => {
            const active = sdg.number === activeSDG.number;
            return (
              <button
                key={sdg.number}
                type="button"
                onClick={() => setSelectedSDG(sdg.number)}
                className={`border px-3.5 py-2 font-mono text-xs font-bold transition-colors whitespace-nowrap ${
                  active
                    ? 'border-[#0B1730] bg-[#0B1730] text-white'
                    : 'border-slate-300 bg-slate-50 text-slate-800 hover:border-blue-600'
                }`}
              >
                SDG {sdg.number}
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 border-t border-slate-100 pt-5 md:grid-cols-3 text-xs leading-relaxed">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-700">
              SDG {activeSDG.number} · {activeSDG.title}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#0B1730]">{activeSDG.courseConnection}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Healthcare Facility Application
            </p>
            <p className="mt-1.5 text-slate-700">{activeSDG.healthcareApplication}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
              Concrete PM Decision
            </p>
            <p className="mt-1.5 font-medium text-slate-900">{activeSDG.concreteDecision}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
