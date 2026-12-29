import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import { COURSE_INFO } from '../../data/courseData';
import { PROCUREMENT_DECISIONS } from '../../data/simulationData';

interface ProcurementSectionProps {
  presenterLabel: string;
  onJumpNext: () => void;
}

const CONTRACT_TYPES = [
  { name: 'Firm Fixed-Price (FFP)', buyerRisk: 20, sellerRisk: 80, bestFor: 'Stable, clearly specified scope (e.g., Civil Construction EPC with finalized BoQ).' },
  { name: 'Target-Cost / Fixed-Price Incentive', buyerRisk: 45, sellerRisk: 55, bestFor: 'Shared savings & risk alignment on complex multi-vendor integrations.' },
  { name: 'Time & Materials (T&M — Capped)', buyerRisk: 65, sellerRisk: 35, bestFor: 'Iterative Agile EHR UX sprints or specialist advisory with clear ceiling.' },
  { name: 'Cost-Reimbursable (CPFF / CPIF)', buyerRisk: 85, sellerRisk: 15, bestFor: 'High technical uncertainty where scope cannot be fully defined upfront.' },
];

const WBS_SAMPLE = [
  { code: '1.0', name: 'Smart Public Healthcare Facility', level: 0 },
  { code: '1.1', name: 'Civil Structure & Solar-Ready Roof', level: 1 },
  { code: '1.2', name: 'Diagnostic Imaging Suite (MRI/CT/X-Ray)', level: 1 },
  { code: '1.3', name: 'EHR, Cloud & Patient Appointment Portal', level: 1 },
  { code: '1.4', name: 'Regulatory Licensing & Clinical Training', level: 1 },
];

const RBS_SAMPLE = [
  { code: 'R1', name: 'Human Resources', detail: 'Doctors, Nurses, IT Engineers, PM, Compliance Officers' },
  { code: 'R2', name: 'Medical Equipment', detail: 'MRI/CT Scanners, Lab Analyzers, Backup Generators' },
  { code: 'R3', name: 'Materials & Infra', detail: 'Seismic Concrete, Solar PV Panels, Lead Shielding' },
  { code: 'R4', name: 'External Services', detail: 'EPC Contractor, OEM Maintenance, Cyber Audit Firm' },
];

export default function ProcurementSection({
  presenterLabel,
  onJumpNext,
}: ProcurementSectionProps) {
  const [selectedPkgId, setSelectedPkgId] = useState(PROCUREMENT_DECISIONS[0].id);
  const [chosenOptIdx, setChosenOptIdx] = useState<number | null>(null);
  const [breakdownTab, setBreakdownTab] = useState<'wbs' | 'rbs'>('wbs');

  const pkg =
    PROCUREMENT_DECISIONS.find((p) => p.id === selectedPkgId) ?? PROCUREMENT_DECISIONS[0];

  const handleSelectPkg = (id: string) => {
    setSelectedPkgId(id);
    setChosenOptIdx(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeader
        code="05"
        dimension="Procurement & External Resources"
        weeksLabel="Weeks 5–6 · PMBOK® 8 App. X4"
        cloIds={['CLO 2']}
        presenterLabel={presenterLabel}
        title="Procurement, Make-or-Buy & Contract Strategy"
        lead="In PMBOK® 8th Edition, sourcing strategy sits inside Governance (Plan Sourcing Strategy) and contract execution lives in Appendix X4. Outsourcing transfers work—never accountability."
        framework={{
          what: 'Make-or-Buy analysis, SOW/RFI/RFP/RFQ selection, contract risk allocation, WBS/RBS breakdown, and dispute resolution.',
          why: 'Choosing the wrong contract type turns vendor relationships into adversarial claims and runaway public budgets.',
          how: 'Test sourcing decisions for three real hospital workstreams below and inspect buyer vs seller risk distribution.',
          application: 'Medical MRI imports demand OEM Turnkey + 5-yr SLA in Pakistan due to DRAP compliance, LC lead time, and spare-parts uptime.',
          connection: 'Directly mitigates Risk R-01/R-02 (Sec. 4) and defines external Vendors in the RACI matrix (Sec. 6).',
          lesson: 'Match contract flexibility to scope certainty—never award complex medical equipment solely on lowest upfront price.',
        }}
        onJumpNext={onJumpNext}
        nextLabel="Team & RACI"
      />

      {/* Top Split: Editorial Medical Equipment Image + Lifecycle Steps */}
      <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="relative overflow-hidden border border-slate-200 bg-slate-100 lg:col-span-5">
          <img
            src={COURSE_INFO.assets.medicalTech}
            alt="Modern hospital diagnostic MRI imaging suite"
            className="h-64 w-full object-cover lg:h-full"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081226]/85 via-[#081226]/45 to-transparent p-4 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
              High-Value Import Package
            </p>
            <p className="text-sm font-bold">Diagnostic Imaging Suite · OEM Turnkey + SLA</p>
          </div>
        </div>

        <div className="flex flex-col justify-between border border-slate-200 bg-white p-6 lg:col-span-7">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              Procurement & Contract Lifecycle (Weeks 5–6)
            </p>
            <h3 className="mt-1 text-xl font-bold text-[#0B1730]">
              From Sourcing Strategy to Formal Contract Closure
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 text-xs">
              {[
                { step: '01', name: 'Make-or-Buy', text: 'Assess internal capacity vs external expertise & TCO.' },
                { step: '02', name: 'SOW & Bid Docs', text: 'Issue RFI (explore), RFQ (price), or RFP (solution).' },
                { step: '03', name: 'Source Selection', text: 'Evaluate via QCBS, fixed budget, or qualifications.' },
                { step: '04', name: 'Contract Execution', text: 'Clear SLAs, bonds, milestones, and payment triggers.' },
                { step: '05', name: 'Control & Audits', text: 'Inspect deliverables, manage claims & formal changes.' },
                { step: '06', name: 'ADR & Closure', text: 'Negotiation → Mediation → Arbitration → Sign-off.' },
              ].map((s) => (
                <div key={s.step} className="border-t border-slate-200 pt-2.5">
                  <span className="font-mono text-[11px] font-semibold text-blue-700">{s.step}</span>
                  <p className="mt-0.5 font-bold text-[#0B1730]">{s.name}</p>
                  <p className="mt-1 leading-relaxed text-slate-600">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-5 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
            Delivery options referenced in PMBOK® 8 App. X4: Design-Build (DB), Design-Bid-Build (DBB), DBO, BOOT, Turnkey, and Integrated Project Delivery (IPD).
          </p>
        </div>
      </div>

      {/* Interactive Make-or-Buy & Pakistan Procurement Decision Simulator */}
      <div className="border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              Interactive Procurement Decision Simulator
            </p>
            <h3 className="mt-1 text-xl font-bold text-[#0B1730]">
              Choose the Right Sourcing & Contract Model (Pakistan Context)
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {PROCUREMENT_DECISIONS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => handleSelectPkg(d.id)}
                className={`border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  d.id === pkg.id
                    ? 'border-[#0B1730] bg-[#0B1730] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-blue-600'
                }`}
              >
                {d.category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div>
              <h4 className="text-lg font-bold text-[#0B1730]">{pkg.item}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{pkg.context}</p>
            </div>

            <div className="space-y-2.5 border-t border-slate-100 pt-4 text-xs leading-relaxed">
              <p>
                <strong className="text-[#0B1730]">Bid Document:</strong>{' '}
                <span className="text-slate-700">{pkg.bidDoc}</span>
              </p>
              <p>
                <strong className="text-[#0B1730]">Recommended Contract:</strong>{' '}
                <span className="text-blue-700 font-semibold">{pkg.contractType}</span>
              </p>
              <p>
                <strong className="text-[#0B1730]">Pakistan Context:</strong>{' '}
                <span className="text-slate-700">{pkg.localContextPakistan}</span>
              </p>
              <p>
                <strong className="text-[#0B1730]">Risk Allocation:</strong>{' '}
                <span className="text-slate-700">{pkg.riskAllocation}</span>
              </p>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Select a Sourcing Option to Evaluate:
            </p>
            {pkg.options.map((opt, idx) => {
              const isSelected = chosenOptIdx === idx;
              const reveal = chosenOptIdx !== null;
              let tone = 'border-slate-200 bg-slate-50/70 hover:border-blue-500';
              if (reveal && isSelected && opt.isOptimal) tone = 'border-emerald-600 bg-emerald-50';
              else if (reveal && isSelected && !opt.isOptimal) tone = 'border-red-500 bg-red-50';
              else if (reveal && opt.isOptimal) tone = 'border-emerald-400 bg-emerald-50/50';

              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setChosenOptIdx(idx)}
                  className={`w-full border p-4 text-left transition-colors ${tone}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold text-[#0B1730]">{opt.label}</span>
                    {reveal && opt.isOptimal && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                    )}
                    {reveal && isSelected && !opt.isOptimal && (
                      <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                    )}
                  </div>
                  {(isSelected || (reveal && opt.isOptimal)) && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-700">{opt.outcome}</p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Split: Contract Risk Allocation Bars + WBS/RBS Toggle */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border border-slate-200 bg-white p-6 lg:col-span-7">
          <h3 className="text-base font-bold text-[#0B1730] border-b border-slate-100 pb-3">
            Contract Types: Buyer vs Seller Cost Risk
          </h3>
          <div className="mt-5 space-y-5">
            {CONTRACT_TYPES.map((ct) => (
              <div key={ct.name}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <span className="font-bold text-[#0B1730]">{ct.name}</span>
                  <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                    Buyer {ct.buyerRisk}% · Seller {ct.sellerRisk}%
                  </span>
                </div>
                <div className="mt-1.5 flex h-2.5 w-full overflow-hidden bg-slate-100">
                  <div className="bg-[#1D4ED8]" style={{ width: `${ct.buyerRisk}%` }} />
                  <div className="bg-[#0B1730]" style={{ width: `${ct.sellerRisk}%` }} />
                </div>
                <p className="mt-1.5 text-[11px] text-slate-600">{ct.bestFor}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-5 border-t border-slate-100 pt-3 text-[11px] text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 bg-[#1D4ED8]" /> Buyer Risk
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 bg-[#0B1730]" /> Seller Risk
            </span>
          </div>
        </div>

        <div className="border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-[#0B1730]">Structure Breakdown</h3>
            <div className="flex border border-slate-200 text-xs">
              <button
                type="button"
                onClick={() => setBreakdownTab('wbs')}
                className={`px-3 py-1 font-semibold ${breakdownTab === 'wbs' ? 'bg-[#0B1730] text-white' : 'text-slate-600'}`}
              >
                WBS
              </button>
              <button
                type="button"
                onClick={() => setBreakdownTab('rbs')}
                className={`px-3 py-1 font-semibold ${breakdownTab === 'rbs' ? 'bg-[#0B1730] text-white' : 'text-slate-600'}`}
              >
                RBS
              </button>
            </div>
          </div>

          {breakdownTab === 'wbs' ? (
            <div className="mt-4 space-y-2 text-xs">
              <p className="text-[11px] text-slate-500 mb-3">
                Deliverable-oriented scope decomposition (Healthcare simulation):
              </p>
              {WBS_SAMPLE.map((node) => (
                <div
                  key={node.code}
                  className={`flex items-center gap-2.5 border px-3 py-2 ${
                    node.level === 0
                      ? 'border-[#0B1730] bg-[#0B1730] text-white font-semibold'
                      : 'ml-4 border-slate-200 bg-slate-50 text-slate-800'
                  }`}
                >
                  <span className={`font-mono ${node.level === 0 ? 'text-sky-300' : 'text-blue-700'}`}>
                    {node.code}
                  </span>
                  <span>{node.name}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-4 space-y-3 text-xs">
              <p className="text-[11px] text-slate-500">
                Hierarchical categorization of required resources (Resource Breakdown Structure):
              </p>
              {RBS_SAMPLE.map((r) => (
                <div key={r.code} className="border-t border-slate-200 pt-2.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-blue-700">{r.code}</span>
                    <span className="font-bold text-[#0B1730]">{r.name}</span>
                  </div>
                  <p className="mt-0.5 text-slate-600">{r.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
