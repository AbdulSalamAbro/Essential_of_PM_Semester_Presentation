import { useState } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, ChevronRight, Square, CheckSquare } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import {
  CHANGE_CONTROL_STEPS,
  HEALTHCARE_DASHBOARD_ILLUSTRATIVE,
  LECTURE7_EVM_EXERCISE,
} from '../../data/simulationData';

interface IntegrationSectionProps {
  presenterLabel: string;
  onJumpNext: () => void;
}

const CLOSURE_ITEMS = [
  'Formal written acceptance of completed hospital wings, MRI calibration, and EHR modules.',
  'Transfer of warranties, OEM maintenance SLAs, and operating manuals to facility ops team.',
  'Final contract closure, retention releases, and reconciliation of all invoices and claims.',
  'Update OPAs with final EVM variance benchmarks, risk register history, and lessons learned.',
  'Release internal matrix team members and conduct formal stakeholder close-out review.',
];

function StatusBadge({ status }: { status: string }) {
  if (status === 'Nominal') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Nominal
      </span>
    );
  }
  if (status === 'Watch') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
        <AlertTriangle className="h-3.5 w-3.5" />
        Watch
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700">
      <XCircle className="h-3.5 w-3.5" />
      Critical
    </span>
  );
}

export default function IntegrationSection({
  presenterLabel,
  onJumpNext,
}: IntegrationSectionProps) {
  const [evmDataset, setEvmDataset] = useState<'healthcare' | 'lecture7'>('lecture7');
  const [ev, setEv] = useState<number>(LECTURE7_EVM_EXERCISE.ev);
  const [pv, setPv] = useState<number>(LECTURE7_EVM_EXERCISE.pv);
  const [ac, setAc] = useState<number>(LECTURE7_EVM_EXERCISE.ac);
  const [bac, setBac] = useState<number>(LECTURE7_EVM_EXERCISE.bac);

  const [activeStep, setActiveStep] = useState<number>(3);
  const [checkedClosure, setCheckedClosure] = useState<number[]>([0, 1]);

  const switchDataset = (mode: 'healthcare' | 'lecture7') => {
    setEvmDataset(mode);
    if (mode === 'lecture7') {
      setEv(LECTURE7_EVM_EXERCISE.ev);
      setPv(LECTURE7_EVM_EXERCISE.pv);
      setAc(LECTURE7_EVM_EXERCISE.ac);
      setBac(LECTURE7_EVM_EXERCISE.bac);
    } else {
      setEv(HEALTHCARE_DASHBOARD_ILLUSTRATIVE.ev);
      setPv(HEALTHCARE_DASHBOARD_ILLUSTRATIVE.pv);
      setAc(HEALTHCARE_DASHBOARD_ILLUSTRATIVE.ac);
      setBac(HEALTHCARE_DASHBOARD_ILLUSTRATIVE.costBaselinePKR);
    }
  };

  const cv = ev - ac;
  const sv = ev - pv;
  const cpi = ac > 0 ? ev / ac : 0;
  const spi = pv > 0 ? ev / pv : 0;
  const eac = cpi > 0 ? bac / cpi : 0;
  const etc = eac - ac;
  const vac = bac - eac;

  const currentChangeStep =
    CHANGE_CONTROL_STEPS.find((s) => s.step === activeStep) ?? CHANGE_CONTROL_STEPS[0];

  const toggleClosure = (idx: number) => {
    setCheckedClosure((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeader
        code="09"
        dimension="Integration, Controls & Change"
        weeksLabel="Week 13 · Lectures 6–7"
        cloIds={['CLO 3', 'CLO 4', 'CLO 6']}
        presenterLabel={presenterLabel}
        title="Integration, Earned Value Controls & Change Governance"
        lead="Integration connects the Charter, Project Management Plan, and all subsidiary baselines into one governed whole. When reality diverges from plan, Earned Value Management (EVM) and Integrated Change Control drive disciplined corrective action."
        framework={{
          what: 'Integrated dashboard monitoring, Earned Value Management (Table 5-1, PMBOK® 8), 8-step Integrated Change Control, and formal closure.',
          why: 'Measuring only money spent without tracking work actually earned hides schedule delays and true final cost.',
          how: 'Inspect the illustrative hospital dashboard, switch to the exact Lecture 7 EVM exercise below, and walk through the 8-step change workflow.',
          application: 'At Month 11, our hospital simulation shows SPI 0.93 and CPI 0.94—warning signs that trigger proactive MRI expediting and FX hedging.',
          connection: 'Pulls together Scope, Schedule, Finance, Risk, Quality, Procurement, and Stakeholders into one governance view.',
          lesson: 'A CPI of 0.53 (Lecture 7 exercise) cannot be wished away—diagnose root causes and forecast EAC transparently.',
        }}
        onJumpNext={onJumpNext}
        nextLabel="Delivery Approaches"
      />

      {/* Integration Architecture Strip */}
      <div className="mb-10 flex flex-wrap items-center gap-3 border-y border-slate-200 bg-white px-5 py-4 text-xs">
        {['Business Case', 'Project Charter', 'Integrated PMP', 'Subsidiary Baselines', 'Direct & Manage Work', 'M&C + EVM', 'Integrated Change Control', 'Formal Closure'].map(
          (stage, idx, arr) => (
            <div key={stage} className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] font-semibold text-blue-700">0{idx + 1}</span>
              <span className="font-semibold text-[#0B1730]">{stage}</span>
              {idx < arr.length - 1 && <ChevronRight className="h-3.5 w-3.5 text-slate-300" />}
            </div>
          )
        )}
      </div>

      {/* Integrated Dashboard (Illustrative Data Table) */}
      <div className="border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              Illustrative Simulation Snapshot · {HEALTHCARE_DASHBOARD_ILLUSTRATIVE.phaseLabel}
            </p>
            <h3 className="text-lg font-bold text-[#0B1730]">
              Integrated Project Governance Dashboard
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
            Overall Health: <StatusBadge status={HEALTHCARE_DASHBOARD_ILLUSTRATIVE.overallStatus} />
          </div>
        </div>

        <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 border-b border-slate-200 md:grid-cols-4 md:divide-y-0">
          <div className="p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Total Cap (Illustrative)</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#0B1730] tabular-nums">
              PKR {HEALTHCARE_DASHBOARD_ILLUSTRATIVE.budgetCapPKR}M
            </p>
            <p className="text-[11px] text-slate-500">Includes PKR 60M Mgmt Reserve</p>
          </div>
          <div className="p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Cost Baseline</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#0B1730] tabular-nums">
              PKR {HEALTHCARE_DASHBOARD_ILLUSTRATIVE.costBaselinePKR}M
            </p>
            <p className="text-[11px] text-slate-500">Includes PKR 50M Contingency</p>
          </div>
          <div className="p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">CPI (EV / AC)</p>
            <p className="mt-1 font-mono text-2xl font-bold text-amber-700 tabular-nums">
              {(HEALTHCARE_DASHBOARD_ILLUSTRATIVE.ev / HEALTHCARE_DASHBOARD_ILLUSTRATIVE.ac).toFixed(2)}
            </p>
            <p className="text-[11px] text-slate-500">Slightly over planned burn</p>
          </div>
          <div className="p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">SPI (EV / PV)</p>
            <p className="mt-1 font-mono text-2xl font-bold text-amber-700 tabular-nums">
              {(HEALTHCARE_DASHBOARD_ILLUSTRATIVE.ev / HEALTHCARE_DASHBOARD_ILLUSTRATIVE.pv).toFixed(2)}
            </p>
            <p className="text-[11px] text-slate-500">MRI shipment watch active</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                <th className="px-6 py-3 w-40">Domain Area</th>
                <th className="px-4 py-3 w-28">Status</th>
                <th className="px-4 py-3">Current Indicator & Governance Signal</th>
                <th className="px-6 py-3 w-24 text-right">CLO</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {HEALTHCARE_DASHBOARD_ILLUSTRATIVE.metrics.map((m) => (
                <tr key={m.area} className="hover:bg-slate-50/80">
                  <td className="px-6 py-2.5 font-semibold text-[#0B1730]">{m.area}</td>
                  <td className="px-4 py-2.5">
                    <StatusBadge status={m.status} />
                  </td>
                  <td className="px-4 py-2.5 text-slate-700">{m.indicator}</td>
                  <td className="px-6 py-2.5 text-right font-mono text-slate-600">{m.clo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive EVM Calculator (Exact Lecture 7 Exercise + Healthcare) */}
      <div className="mt-10 border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              Interactive EVM Workbench · PMBOK® 8 Table 5-1
            </p>
            <h3 className="mt-1 text-xl font-bold text-[#0B1730]">
              Earned Value Forecasting Lab
            </h3>
          </div>
          <div className="flex border border-slate-300 text-xs">
            <button
              type="button"
              onClick={() => switchDataset('lecture7')}
              className={`px-3.5 py-2 font-semibold whitespace-nowrap ${
                evmDataset === 'lecture7' ? 'bg-[#0B1730] text-white' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Lecture 7 Exercise
            </button>
            <button
              type="button"
              onClick={() => switchDataset('healthcare')}
              className={`px-3.5 py-2 font-semibold whitespace-nowrap ${
                evmDataset === 'healthcare' ? 'bg-[#0B1730] text-white' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Healthcare Sim
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {[
              { label: 'BAC (Budget at Completion)', val: bac, set: setBac, id: 'evm-bac' },
              { label: 'PV (Planned Value)', val: pv, set: setPv, id: 'evm-pv' },
              { label: 'EV (Earned Value)', val: ev, set: setEv, id: 'evm-ev' },
              { label: 'AC (Actual Cost)', val: ac, set: setAc, id: 'evm-ac' },
            ].map((field) => (
              <div key={field.id}>
                <label htmlFor={field.id} className="block text-[11px] font-semibold text-slate-600">
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type="number"
                  min={1}
                  value={field.val}
                  onChange={(e) => field.set(Math.max(1, Number(e.target.value)))}
                  className="mt-1.5 w-full border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm font-semibold text-[#0B1730] tabular-nums"
                />
              </div>
            ))}
            <p className="col-span-2 text-[11px] text-slate-500 leading-relaxed">
              {evmDataset === 'lecture7'
                ? 'Source: Exact MP7102 Lecture 7 class exercise values (EV=90, PV=130, AC=170, BAC=150).'
                : 'Source: Illustrative Month-11 snapshot values (PKR Millions) for the Smart Public Healthcare simulation.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
            {[
              { label: 'CV = EV − AC', value: cv.toFixed(0), good: cv >= 0, note: cv >= 0 ? 'Under budget' : 'Over budget' },
              { label: 'SV = EV − PV', value: sv.toFixed(0), good: sv >= 0, note: sv >= 0 ? 'Ahead of plan' : 'Behind schedule' },
              { label: 'CPI = EV / AC', value: cpi.toFixed(2), good: cpi >= 1, note: cpi >= 1 ? 'Efficient spend' : 'Cost overrun' },
              { label: 'SPI = EV / PV', value: spi.toFixed(2), good: spi >= 1, note: spi >= 1 ? 'Fast progress' : 'Slow progress' },
              { label: 'EAC = BAC / CPI', value: eac.toFixed(1), good: eac <= bac, note: 'Forecast total' },
              { label: 'ETC = EAC − AC', value: etc.toFixed(1), good: vac >= 0, note: `VAC: ${vac.toFixed(1)}` },
            ].map((out) => (
              <div key={out.label} className="border border-slate-200 bg-slate-50/70 p-4">
                <p className="font-mono text-[10px] font-semibold text-slate-500">{out.label}</p>
                <p
                  className={`mt-1 font-mono text-xl font-bold tabular-nums ${
                    out.good ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {out.value}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-600">{out.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 8-Step Integrated Change Control Interactive Flow + Closure Checklist */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="border-b border-slate-100 pb-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              8-Step Governance Process
            </p>
            <h3 className="text-base font-bold text-[#0B1730]">
              Integrated Change Control (Click Any Step)
            </h3>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8">
            {CHANGE_CONTROL_STEPS.map((st) => {
              const active = st.step === activeStep;
              return (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setActiveStep(st.step)}
                  className={`border py-2.5 text-center font-mono text-xs font-bold transition-colors ${
                    active
                      ? 'border-[#0B1730] bg-[#0B1730] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-500'
                  }`}
                >
                  {String(st.step).padStart(2, '0')}
                </button>
              );
            })}
          </div>
          <div className="mt-4 border border-slate-200 bg-slate-50/70 p-4 text-xs leading-relaxed">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-[#0B1730]">
                Step {currentChangeStep.step}: {currentChangeStep.title}
              </p>
              <span className="text-[11px] font-semibold text-blue-700">
                Actor: {currentChangeStep.actor}
              </span>
            </div>
            <p className="mt-2 text-slate-700">{currentChangeStep.description}</p>
            <p className="mt-2.5 border-t border-slate-200 pt-2.5 text-slate-800">
              <strong>Healthcare Example:</strong> {currentChangeStep.healthcareExample}
            </p>
          </div>
        </div>

        <div className="border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                CLO 6 · Formal Handover
              </p>
              <h3 className="text-base font-bold text-[#0B1730]">Project Closure Checklist</h3>
            </div>
            <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
              {checkedClosure.length}/{CLOSURE_ITEMS.length}
            </span>
          </div>
          <div className="mt-4 space-y-2.5">
            {CLOSURE_ITEMS.map((item, idx) => {
              const checked = checkedClosure.includes(idx);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleClosure(idx)}
                  className="flex w-full items-start gap-2.5 text-left text-xs leading-relaxed text-slate-700 hover:text-[#0B1730]"
                >
                  {checked ? (
                    <CheckSquare className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <span className={checked ? 'line-through text-slate-400' : ''}>{item}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
