export interface CaseStudySection {
  id: string;
  label: string;
  sourceDoc: string;
  title: string;
  subtitle: string;
  context: string;
  scaleStats: { label: string; value: string }[];
  problem: string;
  keyChallenges: string[];
  pmConcepts: string[];
  strategicDecisions: string[];
  lessonsLearned: string[];
  healthcareConnection: string;
  closLinked: string[];
}

export interface CPMTask {
  id: string;
  name: string;
  duration: number;
  predecessors: string[];
  es: number;
  ef: number;
  ls: number;
  lf: number;
  float: number;
  critical: boolean;
}

export interface ERPBudgetItem {
  category: string;
  planned: number;
  exposureMonth6?: number;
  note?: string;
}

export const COURSE_CASE_STUDIES: CaseStudySection[] = [
  {
    id: 'smart-citizen',
    label: 'Case Study 1 · Lecture 2',
    sourceDoc: 'Case Study 1.pdf (MSPM — Lecture 2)',
    title: 'Smart Citizen Digital Transformation',
    subtitle: 'Public-sector 3-year digital service ecosystem pivoting to hybrid delivery',
    context:
      'A government organization launched a three-year transformation roadmap to build a unified, citizen-centric ecosystem—spanning Digital Citizen Identity, Mobile App, Online Government Services, Digital Payments, Licensing & Permits, Grievance Management, Healthcare & Education, Utility Services, Data Integration, Cybersecurity, Cloud Modernization, and Digital Service Centers.',
    scaleStats: [
      { label: 'Roadmap Horizon', value: '3 Years' },
      { label: 'Scope Components', value: '12 Areas' },
      { label: 'Stakeholders', value: 'Millions of Citizens' },
      { label: 'Mid-Course Pivot', value: 'End of Year 1' },
    ],
    problem:
      'After Year 1, senior management demanded visible citizen results earlier rather than waiting until full completion—while core infrastructure, cybersecurity, regulations, and major procurements still required rigorous upfront planning.',
    keyChallenges: [
      'Varying requirements across government departments, some clear and others evolving.',
      'Uneven digital literacy and technology access among citizen populations.',
      'Shifting regulatory and data-privacy requirements alongside high cybersecurity risk.',
      'Multiple vendors owning interdependent components with pressure for quick wins.',
    ],
    pmConcepts: [
      'Project vs Program vs Portfolio classification',
      'Outputs → Outcomes → Benefits → Value chain',
      'Multi-group stakeholder mapping (≥5 distinct groups)',
      'Hybrid delivery tailoring (Agile front-end + Predictive backbone)',
    ],
    strategicDecisions: [
      'Treat the initiative as a Program (coordinating interdependent service projects for combined public benefit) within a broader national digital Portfolio.',
      'Deliver citizen-facing apps and online services iteratively in short cycles using user feedback.',
      'Maintain predictive upfront planning, formal gates, and compliance controls for cloud infrastructure, cybersecurity, regulatory privacy, and procurement contracts.',
    ],
    lessonsLearned: [
      'Early value realization sustains political and public sponsorship.',
      'Not every workstream should use the same methodology—hybrid tailoring handles mixed uncertainty.',
      'Digital equity matters: physical service centers remain essential for citizens with low digital literacy.',
    ],
    healthcareConnection:
      'Our Smart Public Healthcare Facility applies the exact same hybrid logic: predictive engineering gates for civil construction and radiation safety, paired with iterative sprints for the patient appointment & triage portal.',
    closLinked: ['CLO 3', 'CLO 5'],
  },
  {
    id: 'school-sms',
    label: 'Case Study 2 · Week 6',
    sourceDoc: 'Week 6 - Group Case Study.pdf',
    title: 'School Digital Transformation (SMS)',
    subtitle: '5-campus private school network navigating scope, quality defects, and adoption resistance',
    context:
      'A private school network operating across 5 campuses approved a 6-month, PKR 15 million initiative to replace paper and spreadsheet records with an integrated School Management System covering admissions, attendance, fee collection, exams/results, parent communications, reporting, and legacy accounting integration.',
    scaleStats: [
      { label: 'Campuses', value: '5 Sites' },
      { label: 'Approved Timeline', value: '6 Months' },
      { label: 'Approved Budget', value: 'PKR 15M' },
      { label: 'Month-2 Crises', value: '8 Issues' },
    ],
    problem:
      'By Month 2, the project faced simultaneous scope expansion, conflicting priorities between Finance and Teachers, overloaded IT staff, harder-than-expected accounting integration, a report-card defect, teacher resistance, budget pressure, and an unplanned Parent Portal opportunity.',
    keyChallenges: [
      '1. Director requests unbudgeted Transport Management Module (scope creep risk).',
      '2. Finance prioritizes fee tracking while teachers prioritize attendance & exams.',
      '3. Shared IT admin overloaded supporting legacy systems.',
      '4. Existing accounting software integration more complex than planned.',
      '5. Defect: report card omits exam marks; vendor suggests “launch & fix later.”',
      '6. Teacher resistance and campus heads defending legacy workflows.',
      '7. Budget pressure threatening the PKR 15M cap.',
      '8. Opportunity: Parent rep proposes a mobile Parent Portal.',
    ],
    pmConcepts: [
      'Integrated Change Control (Transport Module & Parent Portal)',
      'Quality assurance vs “launch & fix later” escaped defects',
      'Resource contention & operational vs project workload balancing',
      'Stakeholder engagement & change-management adoption',
    ],
    strategicDecisions: [
      'Reject launching with missing exam marks—apply formal acceptance criteria and root-cause defect repair before go-live.',
      'Log Transport Management and Parent Portal as formal change requests / Phase 2 backlog items rather than absorbing them into the fixed PKR 15M Phase 1 baseline.',
      'Protect core IT capacity by negotiating dedicated project hours or temporary backfill, and involve teachers early as workflow co-designers.',
    ],
    lessonsLearned: [
      'Fixing a defect after launch destroys stakeholder trust far more deeply than a disciplined quality hold.',
      'Every stakeholder opportunity (like a Parent Portal) deserves evaluation—just through structured governance.',
      'Adoption fails when end users feel software is imposed rather than co-created.',
    ],
    healthcareConnection:
      'Mirrors our hospital EHR launch: clinicians must never go live on a defective diagnostic reporting system, and new ministry requests must follow formal change control or move to Phase 2.',
    closLinked: ['CLO 1', 'CLO 3', 'CLO 5'],
  },
  {
    id: 'university-erp',
    label: 'Case Study 3 · Advanced',
    sourceDoc: 'Advance Group Case Study (1).pdf',
    title: 'University Enterprise ERP Transformation',
    subtitle: '8-campus PKR 460M transformation facing a 23-month critical path vs 20-month target',
    context:
      'A leading university across 8 campuses serving ~45,000 students and 3,500 employees approved a PKR 460 million, 20-month hybrid multi-vendor ERP transformation spanning SIS, Finance, HR, Procurement/SC, LMS integration, Digital Campus/Mobile, Data & Analytics, and Cloud/Cyber/DR. Missing the next academic cycle triggers a 6-month delay.',
    scaleStats: [
      { label: 'Campuses', value: '8 Sites' },
      { label: 'Users Served', value: '45K Students · 3.5K Staff' },
      { label: 'Total Budget', value: 'PKR 460M' },
      { label: 'Target vs CPM', value: '20 mo vs 23 mo' },
    ],
    problem:
      'Two hard numerical constraints collide: the activity network yields a 23-month Critical Path (3 months beyond the 20-month target), and at Month 6, three cost pressures total +PKR 38M—exhausting the entire PKR 38M contingency reserve while Finance refuses to raise the PKR 460M cap.',
    keyChallenges: [
      'Critical Path runs A(1) → B(3) → D(2) → F(5) → H(3) → I(2) → J/K(2) → L(1) → M(1) → N(1) → O(2) = 23 months.',
      'ERP vendor claims +PKR 18M for extra interface integration.',
      'FX fluctuations add +PKR 12M on imported cloud/network infrastructure.',
      'Data cleansing & migration requires +PKR 8M in specialist support.',
      'Finance refuses to increase the PKR 460M overall ceiling.',
    ],
    pmConcepts: [
      'Critical Path Method (CPM) forward/backward pass & float',
      'Schedule compression (Fast Tracking vs Crashing vs Phasing)',
      'Cost Baseline vs Contingency Reserve (known-unknowns) vs Management Reserve (unknown-unknowns)',
      'Multi-vendor governance & FX risk hedging',
    ],
    strategicDecisions: [
      'Compress the 23-month path by 3 months using targeted fast-tracking (e.g., overlapping late configuration with testing readiness), limited crashing on short high-leverage tasks, or carefully moving non-blocking post-cutover hypercare (O) after academic-cycle go-live without cutting testing quality.',
      'Treat the +PKR 38M exposure through root-cause mitigation before draining the entire PKR 38M contingency reserve: negotiate vendor scope boundary on the +18M claim, hedge/localize infra specs for FX exposure, and stage data migration.',
      'Keep the PKR 42M Management Reserve protected strictly for formal governance-approved unknown-unknown risks.',
    ],
    lessonsLearned: [
      'Schedule math reveals hidden gaps early—discovering a 3-month shortfall during planning beats discovering it at cutover.',
      'A 10% contingency reserve can vanish instantly when multiple external and vendor risks fire together.',
      'Reserve governance separates operational risk handling (PM) from executive authority (Sponsor/Board).',
    ],
    healthcareConnection:
      'Directly informs our healthcare simulation’s financial baseline and FX-exposed MRI procurement: keep contingency and management reserves strictly separated and validate critical path duration before promising public opening dates.',
    closLinked: ['CLO 2', 'CLO 3', 'CLO 4'],
  },
];

// Exact schedule network from Advance Group Case Study (1).pdf
// A(1,-), B(3,A), C(3,A), D(2,B), E(4,C/D), F(5,D), G(4,B), H(3,E/F/G), I(2,H), J(2,I), K(2,I), L(1,J/K), M(1,L), N(1,M), O(2,N)
export const ERP_CPM_TASKS: CPMTask[] = [
  { id: 'A', name: 'Project Initiation & Charter', duration: 1, predecessors: [], es: 0, ef: 1, ls: 0, lf: 1, float: 0, critical: true },
  { id: 'B', name: 'Requirements & Blueprinting', duration: 3, predecessors: ['A'], es: 1, ef: 4, ls: 1, lf: 4, float: 0, critical: true },
  { id: 'C', name: 'Procurement & Vendor Selection', duration: 3, predecessors: ['A'], es: 1, ef: 4, ls: 3, lf: 6, float: 2, critical: false },
  { id: 'D', name: 'Solution Architecture Design', duration: 2, predecessors: ['B'], es: 4, ef: 6, ls: 4, lf: 6, float: 0, critical: true },
  { id: 'E', name: 'Infra, Cloud & Cyber Setup', duration: 4, predecessors: ['C', 'D'], es: 6, ef: 10, ls: 7, lf: 11, float: 1, critical: false },
  { id: 'F', name: 'Core ERP Configuration', duration: 5, predecessors: ['D'], es: 6, ef: 11, ls: 6, lf: 11, float: 0, critical: true },
  { id: 'G', name: 'Legacy Data Cleansing Prep', duration: 4, predecessors: ['B'], es: 4, ef: 8, ls: 7, lf: 11, float: 3, critical: false },
  { id: 'H', name: 'System Integration & APIs', duration: 3, predecessors: ['E', 'F', 'G'], es: 11, ef: 14, ls: 11, lf: 14, float: 0, critical: true },
  { id: 'I', name: 'SIT & QA Validation', duration: 2, predecessors: ['H'], es: 14, ef: 16, ls: 14, lf: 16, float: 0, critical: true },
  { id: 'J', name: 'UAT & Pilot Campus Check', duration: 2, predecessors: ['I'], es: 16, ef: 18, ls: 16, lf: 18, float: 0, critical: true },
  { id: 'K', name: 'Training & Change Readiness', duration: 2, predecessors: ['I'], es: 16, ef: 18, ls: 16, lf: 18, float: 0, critical: true },
  { id: 'L', name: 'Final Data Migration', duration: 1, predecessors: ['J', 'K'], es: 18, ef: 19, ls: 18, lf: 19, float: 0, critical: true },
  { id: 'M', name: 'Cutover & Go-Live Readiness', duration: 1, predecessors: ['L'], es: 19, ef: 20, ls: 19, lf: 20, float: 0, critical: true },
  { id: 'N', name: 'Multi-Campus Go-Live', duration: 1, predecessors: ['M'], es: 20, ef: 21, ls: 20, lf: 21, float: 0, critical: true },
  { id: 'O', name: 'Stabilization & Closure', duration: 2, predecessors: ['N'], es: 21, ef: 23, ls: 21, lf: 23, float: 0, critical: true },
];

// Exact financial breakdown from Advance Group Case Study (1).pdf (in PKR Millions)
export const ERP_BUDGET_ITEMS: ERPBudgetItem[] = [
  { category: 'ERP Licenses & Implementation', planned: 235 },
  { category: 'Infrastructure, Cloud & Network', planned: 48, exposureMonth6: 12, note: 'FX fluctuation on imported infra' },
  { category: 'Interfaces & API Integration', planned: 28, exposureMonth6: 18, note: 'Vendor extra integration claim' },
  { category: 'Data Cleansing & Migration', planned: 18, exposureMonth6: 8, note: 'Additional migration specialists' },
  { category: 'Cybersecurity & Disaster Recovery', planned: 16 },
  { category: 'Testing & QA', planned: 10 },
  { category: 'Training & Change Management', planned: 8 },
  { category: 'PMO & Project Controls', planned: 7 },
  { category: 'Deployment & Logistics', planned: 10 },
];

export const ERP_BUDGET_SUMMARY = {
  directWork: 380,
  contingencyReserve: 38,
  costBaseline: 418,
  managementReserve: 42,
  totalBudget: 460,
  month6ExposureTotal: 38,
};
