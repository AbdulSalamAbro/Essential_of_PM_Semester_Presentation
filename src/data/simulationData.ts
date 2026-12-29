export interface RiskItem {
  id: string;
  title: string;
  type: 'Threat' | 'Opportunity';
  category: string;
  probability: 1 | 2 | 3 | 4 | 5; // 1=0.10, 2=0.30, 3=0.50, 4=0.70, 5=0.90
  impact: 1 | 2 | 3 | 4 | 5;      // 1=0.05, 2=0.10, 3=0.20, 4=0.40, 5=0.80
  probValue: number;
  impactValue: number;
  score: number;
  emvLabel: string;
  strategy: string;
  owner: string;
  trigger: string;
  responsePlan: string;
  residualRisk: string;
  featured?: boolean;
}

export interface ProcurementDecision {
  id: string;
  item: string;
  category: string;
  context: string;
  recommendedModel: 'Make / In-House' | 'Buy — Fixed-Price EPC' | 'Buy — OEM Turnkey + SLA' | 'Hybrid — Capped T&M / Milestones';
  contractType: string;
  bidDoc: string;
  localContextPakistan: string;
  riskAllocation: string;
  options: {
    label: string;
    outcome: string;
    isOptimal: boolean;
  }[];
}

export type RACILetter = 'R' | 'A' | 'C' | 'I';

export interface RACIRow {
  deliverable: string;
  phase: string;
  assignments: Record<string, RACILetter>;
  rationale: string;
}

export interface StakeholderItem {
  id: string;
  name: string;
  group: string;
  power: number;    // 0-100
  interest: number; // 0-100
  quadrant: 'Manage Closely' | 'Keep Satisfied' | 'Keep Informed' | 'Monitor';
  currentLevel: 'Unaware' | 'Resistant' | 'Neutral' | 'Supportive' | 'Leading';
  desiredLevel: 'Supportive' | 'Leading' | 'Neutral';
  primaryInterest: string;
  engagementStrategy: string;
  commChannel: string;
  keyRiskIfIgnored: string;
}

export interface ChangeStep {
  step: number;
  title: string;
  actor: string;
  description: string;
  healthcareExample: string;
}

export interface MethodologyScenario {
  id: string;
  title: string;
  context: string;
  recommended: 'Predictive' | 'Agile' | 'Hybrid';
  reason: string;
  keyPractices: string[];
}

export interface IntegratedChallenge {
  id: string;
  code: string;
  title: string;
  scenario: string;
  urgency: 'High' | 'Critical';
  affectedDomains: string[];
  rippleEffects: { domain: string; impact: string }[];
  weakReaction: string;
  recommendedResponse: string;
  principleLink: string;
}

export const PROB_SCALE = [
  { level: 1, label: 'Very Low', val: 0.1 },
  { level: 2, label: 'Low', val: 0.3 },
  { level: 3, label: 'Moderate', val: 0.5 },
  { level: 4, label: 'High', val: 0.7 },
  { level: 5, label: 'Very High', val: 0.9 },
];

export const IMPACT_SCALE = [
  { level: 1, label: 'Very Low', val: 0.05 },
  { level: 2, label: 'Low', val: 0.1 },
  { level: 3, label: 'Moderate', val: 0.2 },
  { level: 4, label: 'High', val: 0.4 },
  { level: 5, label: 'Very High', val: 0.8 },
];

export const HEALTHCARE_RISKS: RiskItem[] = [
  {
    id: 'R-01',
    title: 'Imported MRI & Diagnostic Shipping Delay',
    type: 'Threat',
    category: 'Supply Chain / External',
    probability: 4,
    impact: 5,
    probValue: 0.7,
    impactValue: 0.8,
    score: 0.56,
    emvLabel: '−PKR 22.4M illustrative exposure (70% × PKR 32M)',
    strategy: 'Mitigate & Transfer',
    owner: 'Procurement & Resource Manager',
    trigger: 'OEM factory dispatch slips >14 days or port LC clearance delayed >10 days.',
    responsePlan: 'Pre-qualify a secondary OEM vendor, open Letters of Credit 90 days early, add liquidated damages in contract, and sequence non-MRI wards for phased opening.',
    residualRisk: 'Low-Moderate (0.12 score after mitigation)',
    featured: true,
  },
  {
    id: 'R-02',
    title: 'Currency (FX) Volatility on Imported Hardware',
    type: 'Threat',
    category: 'Financial / Economic',
    probability: 4,
    impact: 4,
    probValue: 0.7,
    impactValue: 0.4,
    score: 0.28,
    emvLabel: '−PKR 16.8M illustrative exposure (70% × PKR 24M)',
    strategy: 'Mitigate',
    owner: 'Finance Lead & Sponsor',
    trigger: 'USD/PKR rate moves >5% above cost baseline assumption.',
    responsePlan: 'Lock FX forward contracts where permitted, source locally assembled HVAC/solar frames, and maintain dedicated contingency reserve inside the cost baseline.',
    residualRisk: 'Moderate (residual 0.10)',
  },
  {
    id: 'R-03',
    title: 'Regulatory Health & Radiation Approval Delay',
    type: 'Threat',
    category: 'Regulatory / Compliance',
    probability: 3,
    impact: 5,
    probValue: 0.5,
    impactValue: 0.8,
    score: 0.4,
    emvLabel: '−6 weeks illustrative critical-path delay',
    strategy: 'Avoid / Mitigate',
    owner: 'Project Strategist / Compliance Lead',
    trigger: 'Missing shielding specification sign-off 60 days before commissioning.',
    responsePlan: 'Engage healthcare and nuclear safety inspectors during design blueprint phase rather than post-construction; run parallel mock inspections.',
    residualRisk: 'Low (0.08)',
  },
  {
    id: 'R-04',
    title: 'Clinician Resistance to New EHR Workflows',
    type: 'Threat',
    category: 'Organizational / People',
    probability: 4,
    impact: 3,
    probValue: 0.7,
    impactValue: 0.2,
    score: 0.14,
    emvLabel: 'Low adoption & prolonged patient wait times',
    strategy: 'Mitigate',
    owner: 'Communication & Stakeholder Manager',
    trigger: 'UAT workshop attendance <70% or repeated manual workaround requests.',
    responsePlan: 'Appoint clinical champions from nursing and OPD doctors to co-design screens, deliver role-based hands-on training, and run 30-day floor coaching.',
    residualRisk: 'Low (0.06)',
  },
  {
    id: 'R-05',
    title: 'Monsoon Site Flooding During Excavation',
    type: 'Threat',
    category: 'Environmental / Climate',
    probability: 2,
    impact: 4,
    probValue: 0.3,
    impactValue: 0.4,
    score: 0.12,
    emvLabel: '−PKR 6.0M illustrative rework & dewatering',
    strategy: 'Mitigate',
    owner: 'Engineering Lead',
    trigger: 'Weather forecast warns >50mm rainfall within 48 hrs during substructure works.',
    responsePlan: 'Complete foundation dewatering drainage before monsoon window and elevate electrical generator rooms above historical flood line.',
    residualRisk: 'Very Low (0.03)',
  },
  {
    id: 'R-06',
    title: 'Cybersecurity Breach on Patient Records',
    type: 'Threat',
    category: 'Technical / Digital',
    probability: 2,
    impact: 5,
    probValue: 0.3,
    impactValue: 0.8,
    score: 0.24,
    emvLabel: 'Severe privacy, legal & reputational impact',
    strategy: 'Avoid / Mitigate',
    owner: 'IT & Cyber Security Lead',
    trigger: 'Penetration test flags critical unresolved vulnerability before go-live.',
    responsePlan: 'Enforce role-based access, encrypted local backups, independent pre-launch pen-test, and zero-defect release gate for security.',
    residualRisk: 'Low (0.05)',
  },
  {
    id: 'O-01',
    title: 'Donor Co-Funding for Rooftop Solar Array',
    type: 'Opportunity',
    category: 'Financial / Sustainability',
    probability: 3,
    impact: 4,
    probValue: 0.5,
    impactValue: 0.4,
    score: 0.2,
    emvLabel: '+PKR 14M illustrative capex offset & lower diesel OPEX',
    strategy: 'Enhance / Share',
    owner: 'Project Strategist & Sponsor',
    trigger: 'Green healthcare grant window opens 4 months before MEP tender.',
    responsePlan: 'Submit verified energy-saving business case early and partner with an accredited renewable-energy NGO to meet donor audit criteria.',
    residualRisk: 'High upside realized',
  },
  {
    id: 'O-02',
    title: 'Local Biomedical Engineering Internship Pipeline',
    type: 'Opportunity',
    category: 'Resources / Social Impact',
    probability: 4,
    impact: 3,
    probValue: 0.7,
    impactValue: 0.2,
    score: 0.14,
    emvLabel: 'Lower long-term maintenance cost & skilled local pool',
    strategy: 'Exploit',
    owner: 'Team & Resource Lead',
    trigger: 'Engineering university MoU signed before commissioning phase.',
    responsePlan: 'Embed trained biomedical interns alongside OEM technicians during installation so knowledge transfers seamlessly to permanent staff.',
    residualRisk: 'Sustained capacity gain',
  },
];

export const PROCUREMENT_DECISIONS: ProcurementDecision[] = [
  {
    id: 'proc-med',
    item: 'Diagnostic Imaging Suite (MRI / CT / Digital X-Ray)',
    category: 'Specialized Medical Equipment',
    context: 'High-precision imported equipment requiring radiation shielding coordination, customs clearance, calibration, and 5-year maintenance support.',
    recommendedModel: 'Buy — OEM Turnkey + SLA',
    contractType: 'Fixed-Price with Incentive Fee (Turnkey + Multi-Year Maintenance SLA)',
    bidDoc: 'RFP (evaluated on Quality-and-Cost-Based Selection — QCBS, not lowest price alone)',
    localContextPakistan: 'Requires DRAP/regulatory compliance, Letter of Credit planning against FX swings, Karachi port clearing lead time, and guaranteed spare-parts uptime in Pakistan.',
    riskAllocation: 'OEM bears installation, calibration, and uptime SLA risk; buyer manages site readiness and FX hedging.',
    options: [
      {
        label: 'Lowest-bid brokered import (equipment only)',
        outcome: 'Weak choice — risks missing warranty support, slow spare parts, and failed calibration without OEM accountability.',
        isOptimal: false,
      },
      {
        label: 'OEM Turnkey Contract + 5-Year Uptime SLA (QCBS RFP)',
        outcome: 'Optimal — bundles shipping, shielding check, calibration, staff training, and guaranteed spare-parts response.',
        isOptimal: true,
      },
      {
        label: 'Build diagnostic machines internally',
        outcome: 'Not feasible — specialized R&D and clinical certification sit far outside a public hospital project’s core capability.',
        isOptimal: false,
      },
    ],
  },
  {
    id: 'proc-civil',
    item: 'Civil Construction & Solar-Ready Structure',
    category: 'Core Infrastructure',
    context: 'Architectural and structural drawings are finalized before tendering. Clear bill of quantities (BoQ), safety codes, and fixed completion milestone.',
    recommendedModel: 'Buy — Fixed-Price EPC',
    contractType: 'Firm Fixed-Price (with milestone payments & performance bond)',
    bidDoc: 'Detailed SOW + BoQ + Technical Specifications (Public Tender)',
    localContextPakistan: 'Aligns with PPRA-style transparent bidding, requires PEC-registered contractors, seismic code compliance, and performance guarantees.',
    riskAllocation: 'Contractor assumes labor productivity and material-quantity risk within defined scope; buyer controls formal change orders.',
    options: [
      {
        label: 'Open-ended Time & Materials (T&M)',
        outcome: 'High cost-overrun risk — buyer absorbs every productivity slip on a well-defined construction scope.',
        isOptimal: false,
      },
      {
        label: 'Firm Fixed-Price EPC with milestone inspections & bond',
        outcome: 'Optimal — locks cost certainty for stable drawings while tying payments to verified quality milestones.',
        isOptimal: true,
      },
      {
        label: 'Award without BoQ or acceptance criteria',
        outcome: 'Invites severe claims, disputes, and rework during execution.',
        isOptimal: false,
      },
    ],
  },
  {
    id: 'proc-ehr',
    item: 'Patient EHR & Appointment Portal Software',
    category: 'Digital Systems',
    context: 'Workflow requirements evolve as clinicians test screens and mobile patient UX needs iteration, while core security and data-privacy standards remain mandatory.',
    recommendedModel: 'Hybrid — Capped T&M / Milestones',
    contractType: 'Target-Cost / Capped T&M for Agile Sprints + Fixed Milestone for Core Security',
    bidDoc: 'Outcome-based RFP + Product Backlog Vision + Non-Functional Security Spec',
    localContextPakistan: 'Strong domestic software engineering ecosystem in Karachi/Lahore/Islamabad enables co-creation, Urdu/English localization, and ongoing local support.',
    riskAllocation: 'Shared risk — caps budget exposure while keeping flexibility to refine clinical UX across 2-week sprints.',
    options: [
      {
        label: 'Rigid Fixed-Price on unvalidated mobile UX specs',
        outcome: 'Causes endless change orders and forces clinicians to accept awkward, outdated workflows.',
        isOptimal: false,
      },
      {
        label: 'Capped T&M / Outcome-based Agile contract + fixed security gates',
        outcome: 'Optimal — adapts screens from real clinician feedback while protecting public budget and cybersecurity compliance.',
        isOptimal: true,
      },
      {
        label: 'Hire permanent internal software product team from scratch',
        outcome: 'Too slow for the project timeline; better suited for long-term post-launch operations & Tier-1 support.',
        isOptimal: false,
      },
    ],
  },
];

export const RACI_ROLES = [
  'Sponsor',
  'PM',
  'Risk Mgr',
  'Procurement',
  'Engineering',
  'Quality Lead',
  'Vendors',
] as const;

export const RACI_MATRIX: RACIRow[] = [
  {
    deliverable: 'Project Charter & Business Case',
    phase: 'Initiating',
    assignments: { Sponsor: 'A', PM: 'R', 'Risk Mgr': 'C', Procurement: 'I', Engineering: 'C', 'Quality Lead': 'I', Vendors: 'I' },
    rationale: 'Sponsor owns strategic authorization and funding; PM drafts the integrated charter with technical input.',
  },
  {
    deliverable: 'Integrated Risk Register & Reserves',
    phase: 'Planning',
    assignments: { Sponsor: 'I', PM: 'A', 'Risk Mgr': 'R', Procurement: 'C', Engineering: 'C', 'Quality Lead': 'C', Vendors: 'I' },
    rationale: 'Risk Manager builds and updates exposure tracking; PM stays accountable for baseline integration.',
  },
  {
    deliverable: 'RFP, Source Selection & Vendor Contracts',
    phase: 'Planning / Exec',
    assignments: { Sponsor: 'I', PM: 'A', 'Risk Mgr': 'C', Procurement: 'R', Engineering: 'C', 'Quality Lead': 'C', Vendors: 'I' },
    rationale: 'Procurement executes compliant sourcing and contract terms; PM remains accountable for delivery alignment.',
  },
  {
    deliverable: 'Diagnostic Wing Civil & MEP Build',
    phase: 'Executing',
    assignments: { Sponsor: 'I', PM: 'A', 'Risk Mgr': 'I', Procurement: 'I', Engineering: 'C', 'Quality Lead': 'C', Vendors: 'R' },
    rationale: 'Contracted EPC vendor executes the build; Engineering and Quality inspect; PM holds overall accountability.',
  },
  {
    deliverable: 'QA Audits & Clinical Acceptance Testing',
    phase: 'M&C',
    assignments: { Sponsor: 'I', PM: 'A', 'Risk Mgr': 'I', Procurement: 'I', Engineering: 'C', 'Quality Lead': 'R', Vendors: 'C' },
    rationale: 'Independent Quality Lead runs verification/validation checks so defects never hide behind delivery pressure.',
  },
  {
    deliverable: 'Formal Baseline Change Approval',
    phase: 'M&C',
    assignments: { Sponsor: 'A', PM: 'R', 'Risk Mgr': 'C', Procurement: 'C', Engineering: 'C', 'Quality Lead': 'C', Vendors: 'I' },
    rationale: 'Major scope, budget, or deadline shifts require Sponsor/CCB accountability after PM’s impact analysis.',
  },
  {
    deliverable: 'Handover, Lessons Learned & Closure',
    phase: 'Closing',
    assignments: { Sponsor: 'A', PM: 'R', 'Risk Mgr': 'C', Procurement: 'C', Engineering: 'C', 'Quality Lead': 'C', Vendors: 'I' },
    rationale: 'PM compiles transition package and lessons learned; Sponsor formally signs off project closure.',
  },
];

export const HEALTHCARE_STAKEHOLDERS: StakeholderItem[] = [
  {
    id: 'stk-sponsor',
    name: 'Ministry / Project Sponsor',
    group: 'Executive Authority',
    power: 92,
    interest: 86,
    quadrant: 'Manage Closely',
    currentLevel: 'Supportive',
    desiredLevel: 'Leading',
    primaryInterest: 'Visible public healthcare access, on-budget transparency, and policy alignment.',
    engagementStrategy: 'Bi-weekly executive governance briefings using live RAG dashboards and clear decision options.',
    commChannel: 'Interactive Steering Committee + Executive Summary',
    keyRiskIfIgnored: 'Funding freezes or abrupt mid-project scope directives.',
  },
  {
    id: 'stk-regulator',
    name: 'Government & Health Regulators',
    group: 'Compliance & Licensing',
    power: 88,
    interest: 42,
    quadrant: 'Keep Satisfied',
    currentLevel: 'Neutral',
    desiredLevel: 'Supportive',
    primaryInterest: 'Radiation shielding, infection control, biomedical waste, and data-privacy compliance.',
    engagementStrategy: 'Early design-stage regulatory reviews and formal compliance checklists before construction gates.',
    commChannel: 'Formal Push Filings + Scheduled Site Inspections',
    keyRiskIfIgnored: 'Delayed operating license blocking the entire facility opening.',
  },
  {
    id: 'stk-staff',
    name: 'Doctors, Nurses & Clinical Staff',
    group: 'Internal End Users',
    power: 68,
    interest: 90,
    quadrant: 'Manage Closely',
    currentLevel: 'Resistant',
    desiredLevel: 'Supportive',
    primaryInterest: 'Safe patient workflows, reliable diagnostics, manageable EHR screens, and training time.',
    engagementStrategy: 'Co-design workshops, clinical champions, phased sandbox pilots, and protected training shifts.',
    commChannel: 'Interactive Workshops + Floor Coaching',
    keyRiskIfIgnored: 'Workarounds, low EHR adoption, burnout, and patient safety risks.',
  },
  {
    id: 'stk-vendors',
    name: 'Medical OEMs & Civil Contractors',
    group: 'External Delivery Partners',
    power: 64,
    interest: 78,
    quadrant: 'Manage Closely',
    currentLevel: 'Supportive',
    desiredLevel: 'Supportive',
    primaryInterest: 'Clear specs, timely milestone payments, site access, and fair change-order process.',
    engagementStrategy: 'Joint weekly progress reviews, transparent SLA tracking, and early dispute negotiation.',
    commChannel: 'PMIS Portal (Pull) + Weekly Site Sync (Interactive)',
    keyRiskIfIgnored: 'Contract claims, delivery delays, and hidden quality compromises.',
  },
  {
    id: 'stk-community',
    name: 'Local Community Representatives',
    group: 'Neighborhood & Public',
    power: 35,
    interest: 82,
    quadrant: 'Keep Informed',
    currentLevel: 'Resistant',
    desiredLevel: 'Supportive',
    primaryInterest: 'Construction dust/noise, ambulance traffic flow, affordable services, and local jobs.',
    engagementStrategy: 'Town halls in local language, visible feedback desk, and published safety/construction schedules.',
    commChannel: 'Community Notices + Quarterly Town Halls',
    keyRiskIfIgnored: 'Public protests, reputational harm, and municipal access disruptions.',
  },
  {
    id: 'stk-patients',
    name: 'Patients & Families (End Users)',
    group: 'Primary Beneficiaries',
    power: 28,
    interest: 92,
    quadrant: 'Keep Informed',
    currentLevel: 'Unaware',
    desiredLevel: 'Supportive',
    primaryInterest: 'Short wait times, clean accessible rooms, simple booking, and affordable dignified care.',
    engagementStrategy: 'Usability testing with diverse age/literacy groups, clear wayfinding signage, and SMS alerts.',
    commChannel: 'Public Portal (Pull) + Assisted Help Desk',
    keyRiskIfIgnored: 'Empty digital tools and continued overcrowding at manual counters.',
  },
  {
    id: 'stk-media',
    name: 'Public Media & Audit Watchdogs',
    group: 'External Observers',
    power: 44,
    interest: 32,
    quadrant: 'Monitor',
    currentLevel: 'Neutral',
    desiredLevel: 'Neutral',
    primaryInterest: 'Use of public funds, opening timeline honesty, and equitable community impact.',
    engagementStrategy: 'Routine milestone fact-sheets through authorized communications; proactive transparency.',
    commChannel: 'Official Press Releases & Public Progress Page',
    keyRiskIfIgnored: 'Rumors escalating into public scrutiny over delayed openings.',
  },
];

export const CHANGE_CONTROL_STEPS: ChangeStep[] = [
  { step: 1, title: 'Identify & Capture Request', actor: 'Any Stakeholder', description: 'Log proposed change formally in the Change Request register—never accept verbal scope additions.', healthcareExample: 'Sponsor requests adding a 20-bed Telemedicine & Isolation extension.' },
  { step: 2, title: 'Document Scope & Justification', actor: 'PM / Requestor', description: 'Clarify exact requirement, business benefit, and link to project objectives.', healthcareExample: 'Define rooms, IT links, staffing needs, and public health benefit.' },
  { step: 3, title: 'Assess Cross-Domain Impact', actor: 'Core PM Team', description: 'Evaluate ripple effects on Scope, Schedule, Cost, Quality, Risk, Resources, Procurement, and Stakeholders.', healthcareExample: 'Illustrative check: +PKR 28M, +10 weeks, extra radiation/HVAC permits.' },
  { step: 4, title: 'Develop Options & Trade-Offs', actor: 'PM', description: 'Prepare clear alternatives: Approve full, Approve Phase 2, Descoped swap, or Reject.', healthcareExample: 'Recommend Phase 2 modular wing to preserve Phase 1 opening date.' },
  { step: 5, title: 'Submit to CCB / Authority', actor: 'Governance Board', description: 'Present evidence-based recommendation to Change Control Board / Sponsor.', healthcareExample: 'Steering Committee reviews Phase 1 vs Phase 2 funding trade-off.' },
  { step: 6, title: 'Record Formal Decision', actor: 'CCB / Sponsor', description: 'Document Approved, Deferred, or Rejected status with rationale and signatures.', healthcareExample: 'Deferred to Phase 2; funding earmarked in next fiscal cycle.' },
  { step: 7, title: 'Update Plans & Baselines', actor: 'PM', description: 'If approved, update WBS, schedule, budget, contracts, risk register, and PMIS.', healthcareExample: 'Log Phase 2 backlog item and preserve Phase 1 baseline integrity.' },
  { step: 8, title: 'Communicate & Execute', actor: 'PM & Team', description: 'Inform all impacted teams and stakeholders; track execution through QA and closure.', healthcareExample: 'Brief ministry, hospital staff, and contractors on updated roadmap.' },
];

export const METHODOLOGY_SCENARIOS: MethodologyScenario[] = [
  {
    id: 'scen-wing',
    title: 'Hospital Structural Construction & Radiation Shielding',
    context: 'Strict building codes, fixed physical engineering drawings, regulated inspections, and high cost of late rework.',
    recommended: 'Predictive',
    reason: 'Requirements are stable and rework costs are extreme. Front-loaded planning, WBS baselines, and formal phase-gate inspections protect safety and budget.',
    keyPractices: ['Fixed WBS & BoQ', 'Critical Path Schedule', 'Firm Fixed-Price EPC Contract', 'Formal Inspection Gates'],
  },
  {
    id: 'scen-app',
    title: 'Patient Appointment & Triage Mobile App',
    context: 'Rapidly evolving patient habits, mixed digital literacy, and uncertain UX preferences requiring frequent user feedback.',
    recommended: 'Agile',
    reason: 'User feedback uncovers better workflows faster than upfront guesses. Short 2-week sprints validate usability early and lower adoption risk.',
    keyPractices: ['Prioritized Product Backlog', '2-Week Sprint Increments', 'Sprint Review with Patients', 'Continuous DoD Testing'],
  },
  {
    id: 'scen-smart',
    title: 'Complete Smart Public Healthcare Facility',
    context: 'Combines physical hospital construction & MRI installation with custom EHR workflows and citizen-facing digital services.',
    recommended: 'Hybrid',
    reason: 'No single approach fits every workstream. Pair predictive gates for infrastructure, procurement, and compliance with iterative sprints for digital experience.',
    keyPractices: ['Master Milestone Roadmap', 'Predictive Civil/Safety Track', 'Agile Software Track', 'Unified Governance Dashboard'],
  },
];

export const INTEGRATED_CHALLENGES: IntegratedChallenge[] = [
  {
    id: 'ch-1',
    code: 'Crisis 01',
    title: 'Supplier Delays Imported MRI Unit by 6 Weeks',
    scenario: 'At Month 11, the European OEM notifies Procurement that customs bottlenecks and component shortages will delay MRI scanner delivery to Karachi port by six weeks—threatening the planned public launch.',
    urgency: 'Critical',
    affectedDomains: ['Schedule', 'Risk', 'Procurement', 'Stakeholders', 'Finance'],
    rippleEffects: [
      { domain: 'Schedule', impact: 'Critical-path diagnostic commissioning shifts by 6 weeks.' },
      { domain: 'Procurement', impact: 'Triggers OEM contract SLA review and liquidated-damages clause.' },
      { domain: 'Stakeholders', impact: 'Public opening expectations and ministry commitments face scrutiny.' },
      { domain: 'Risk', impact: 'Escalates residual clinical-service delay risk to Red status.' },
    ],
    weakReaction: 'Hide the delay and push civil crews to rush unrelated finishing works.',
    recommendedResponse: 'Activate contingency plan (Risk R-01): enforce contract expediting, inspect customs bottlenecks, propose phased opening of outpatient/lab wings while MRI completes, and brief the Sponsor transparently with verified recovery dates.',
    principleLink: 'Be an Accountable Leader · Adopt a Holistic View',
  },
  {
    id: 'ch-2',
    code: 'Crisis 02',
    title: 'New Government Data-Privacy Regulation Takes Effect',
    scenario: 'Midway through EHR development, a new provincial healthcare data-protection directive mandates local encryption standards, patient consent logs, and independent security clearance before any digital records go live.',
    urgency: 'High',
    affectedDomains: ['Scope', 'Governance', 'Risk', 'Quality', 'Finance'],
    rippleEffects: [
      { domain: 'Governance', impact: 'External EEF change requires mandatory legal compliance before launch.' },
      { domain: 'Scope', impact: 'Adds encryption, consent logging, and local data-residency requirements.' },
      { domain: 'Quality', impact: 'Updates acceptance criteria and pre-launch security audit checklist.' },
      { domain: 'Finance', impact: 'Requires cloud architecture adjustments funded via formal change control.' },
    ],
    weakReaction: 'Launch the EHR portal anyway and plan to patch compliance next quarter.',
    recommendedResponse: 'Perform formal compliance gap analysis, submit an expedited Change Request covering cost/schedule impact, embed privacy-by-design into sprint Definition of Done, and hold go-live until mandatory audit passes.',
    principleLink: 'Embed Quality · Adopt a Holistic View',
  },
  {
    id: 'ch-3',
    code: 'Crisis 03',
    title: 'Local Community Raises Traffic & Ambulance Noise Concerns',
    scenario: 'Residents living adjacent to the hospital site organize a petition complaining about construction dust, night deliveries, and projected ambulance congestion along their primary residential street.',
    urgency: 'High',
    affectedDomains: ['Stakeholders', 'Communication', 'Schedule', 'Sustainability'],
    rippleEffects: [
      { domain: 'Stakeholders', impact: 'Resident resistance risks municipal complaints and construction interruptions.' },
      { domain: 'Communication', impact: 'Lack of early dialogue fuels rumors about site expansion and safety.' },
      { domain: 'Sustainability', impact: 'Directly affects urban mobility and community well-being (SDG 11).' },
    ],
    weakReaction: 'Dismiss feedback as outside scope because construction permits are already signed.',
    recommendedResponse: 'Convene an interactive neighborhood town hall, map acoustic barriers and dedicated ambulance entry lanes with traffic authorities, establish a local grievance desk, and publish weekly site-activity schedules.',
    principleLink: 'Focus on Value · Build an Empowered Culture',
  },
  {
    id: 'ch-4',
    code: 'Crisis 04',
    title: 'Sponsor Requests Extra Pediatric Wing Without Extending Deadline',
    scenario: 'Following a high-profile ministry visit, the project sponsor asks the team to add a 20-bed pediatric outpatient wing to the active build—insisting the opening date and PKR 600M illustrative cap remain unchanged.',
    urgency: 'Critical',
    affectedDomains: ['Scope', 'Schedule', 'Finance', 'Resources', 'Quality'],
    rippleEffects: [
      { domain: 'Scope', impact: 'Major baseline expansion impacting civil, HVAC, and clinical staffing.' },
      { domain: 'Schedule', impact: 'Compressing unchanged deadline invites rushed work and safety defects.' },
      { domain: 'Finance', impact: 'Unfunded addition violates approved public budget cap.' },
      { domain: 'Resources', impact: 'Overloads architects, engineers, and commissioning inspectors.' },
    ],
    weakReaction: 'Say yes verbally to please the sponsor and figure out funding later.',
    recommendedResponse: 'Use evidence-based Integrated Change Control: present exact cost, schedule, and quality impact across options—strongly recommending a funded Phase 2 Pediatric Wing so Phase 1 opens safely and on time.',
    principleLink: 'Be an Accountable Leader · Focus on Value',
  },
  {
    id: 'ch-5',
    code: 'Crisis 05',
    title: 'Shared Biomedical & IT Specialists Pulled Back to Hospital Operations',
    scenario: 'During peak EHR-to-lab integration testing, two critical matrix specialists are pulled back to support emergency outages at an existing public hospital—leaving key testing tasks unassigned.',
    urgency: 'High',
    affectedDomains: ['Resources', 'Schedule', 'Quality', 'Stakeholders'],
    rippleEffects: [
      { domain: 'Resources', impact: 'Matrix resource conflict reduces project availability during peak integration.' },
      { domain: 'Schedule', impact: 'Delayed EHR-to-lab integration erodes remaining float.' },
      { domain: 'Quality', impact: 'Fatigued staff increase testing oversights and integration errors.' },
    ],
    weakReaction: 'Force overtime silently or blame functional managers in public status meetings.',
    recommendedResponse: 'Map exact workload conflicts against milestones, collaborate with department heads to time-share priority slots or bring short-term contract backfill, escalate unresolved priorities to the Sponsor, and protect team well-being.',
    principleLink: 'Build an Empowered Culture · Adopt a Holistic View',
  },
];

// Actual Week 7 Lecture EVM exercise values (Lecture 7, Slide 8–9)
export const LECTURE7_EVM_EXERCISE = {
  ev: 90,
  pv: 130,
  ac: 170,
  bac: 150,
};

// Illustrative Healthcare Simulation Dashboard metrics (clearly labeled illustrative)
export const HEALTHCARE_DASHBOARD_ILLUSTRATIVE = {
  overallStatus: 'Watch',
  phaseLabel: 'Month 11 of 18 · Executing / M&C',
  budgetCapPKR: 600,
  costBaselinePKR: 540,
  contingencyPKR: 50,
  managementReservePKR: 60,
  pv: 320,
  ev: 298,
  ac: 316,
  metrics: [
    { area: 'Scope', status: 'Nominal', indicator: '94% WBS packages baselined · 2 deferred Phase-2 CRs', clo: 'CLO 3' },
    { area: 'Schedule', status: 'Watch', indicator: 'SPI 0.93 · MRI shipment watch (−2 wks buffer)', clo: 'CLO 4' },
    { area: 'Finance', status: 'Watch', indicator: 'CPI 0.94 · FX exposure tracked inside PKR 50M contingency', clo: 'CLO 4' },
    { area: 'Risk', status: 'Critical', indicator: 'R-01 Import delay active · mitigation triggered', clo: 'CLO 1' },
    { area: 'Quality', status: 'Nominal', indicator: 'Zero critical escaped defects · 98% inspection pass rate', clo: 'CLO 5' },
    { area: 'Procurement', status: 'Nominal', indicator: '4 of 4 major packages contracted · SLA active', clo: 'CLO 2' },
    { area: 'Stakeholders', status: 'Watch', indicator: 'Clinical EHR resistance trending down after pilots', clo: 'CLO 5' },
  ],
};
