import { ArrowRight } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import { COURSE_INFO, OFFICIAL_CLOS } from '../../data/courseData';

interface CLOMappingSectionProps {
  presenterLabel: string;
  onJumpToSection: (sectionId: number) => void;
}

export default function CLOMappingSection({
  presenterLabel,
  onJumpToSection,
}: CLOMappingSectionProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeader
        code="14"
        dimension="Academic Alignment"
        weeksLabel="MP7102 Official Outline"
        cloIds={['CLO 1', 'CLO 2', 'CLO 3', 'CLO 4', 'CLO 5', 'CLO 6']}
        presenterLabel={presenterLabel}
        title="Course Learning Outcomes (CLO) Traceability Map"
        lead="Every section, simulation, lecture formula, and case study in this presentation maps directly to the six official Course Learning Outcomes in SZABIST’s MP7102 Fall 2026 syllabus."
        onJumpNext={() => onJumpToSection(15)}
        nextLabel="Conclusion & Q&A"
      />

      {/* Exact Official CLOs Table */}
      <div className="overflow-x-auto border border-slate-200 bg-white">
        <table className="w-full min-w-[780px] border-collapse text-left text-xs md:text-[13px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
              <th className="px-4 py-3 w-24">CLO</th>
              <th className="px-4 py-3">Official Syllabus Statement (Exact Wording)</th>
              <th className="px-4 py-3 w-52">Evidence & Interactive Tools</th>
              <th className="px-4 py-3 w-44">Weeks / Assessments</th>
              <th className="px-4 py-3 w-36 text-right">Sections</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {OFFICIAL_CLOS.map((clo) => (
              <tr key={clo.id} className="hover:bg-slate-50/70 align-top">
                <td className="px-4 py-4 font-mono font-bold text-blue-700 whitespace-nowrap">
                  {clo.code}
                </td>
                <td className="px-4 py-4 leading-relaxed text-[#0B1730] font-medium">
                  “{clo.exactStatement}”
                </td>
                <td className="px-4 py-4 text-xs leading-relaxed text-slate-600">
                  {clo.coreEvidence}
                </td>
                <td className="px-4 py-4 text-xs text-slate-600">
                  <p className="font-mono text-[11px] text-slate-800">{clo.linkedWeeks}</p>
                  <p className="mt-1 text-[11px]">{clo.assessments}</p>
                </td>
                <td className="px-4 py-4 text-right">
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {clo.linkedSections.map((secId) => (
                      <button
                        key={secId}
                        type="button"
                        onClick={() => onJumpToSection(secId)}
                        className="inline-flex items-center gap-0.5 border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-blue-700 hover:border-blue-600 hover:bg-blue-50"
                      >
                        {String(secId).padStart(2, '0')}
                        <ArrowRight className="h-2.5 w-2.5" />
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Assessment Weighting & Course Credentials */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border border-slate-200 bg-white p-6 lg:col-span-6">
          <h3 className="text-base font-bold text-[#0B1730] border-b border-slate-100 pb-3">
            Official Marks Distribution (MP7102 Outline)
          </h3>
          <div className="mt-4 space-y-2.5 text-xs">
            {COURSE_INFO.marksDistribution.map((m) => (
              <div key={m.item} className="grid grid-cols-12 items-center gap-3">
                <span className="col-span-5 text-slate-700">{m.item}</span>
                <div className="col-span-5 h-2 bg-slate-100">
                  <div
                    className="h-full bg-[#1D4ED8]"
                    style={{ width: `${(m.marks / 40) * 100}%` }}
                  />
                </div>
                <span className="col-span-2 text-right font-mono font-bold text-[#0B1730] tabular-nums">
                  {m.marks}%
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between border-t border-slate-200 pt-3 text-xs font-bold text-[#0B1730]">
            <span>Total Course Marks</span>
            <span className="font-mono tabular-nums">100%</span>
          </div>
        </div>

        <div className="border border-slate-200 bg-white p-6 lg:col-span-6 text-xs leading-relaxed">
          <h3 className="text-base font-bold text-[#0B1730] border-b border-slate-100 pb-3">
            Primary Standards & Course References
          </h3>
          <div className="mt-4 space-y-3 text-slate-700">
            <p>
              <strong className="text-[#0B1730]">Primary Textbook:</strong><br />
              {COURSE_INFO.primaryStandard}
            </p>
            <div>
              <strong className="text-[#0B1730]">Supplementary Guides Referenced in Lectures:</strong>
              <ul className="mt-1.5 space-y-1">
                {COURSE_INFO.supplementaryStandards.map((ref) => (
                  <li key={ref}>· {ref}</li>
                ))}
              </ul>
            </div>
            <p className="border-t border-slate-100 pt-3 text-slate-600">
              <strong className="text-[#0B1730]">Instructor & Indigenous Cases:</strong><br />
              Pakistan-Based Project Management Case Studies developed by {COURSE_INFO.instructor} · Outline reference: {COURSE_INFO.outlineStudentRef}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
