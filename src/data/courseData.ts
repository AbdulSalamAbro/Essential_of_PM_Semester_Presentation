export interface PresenterMember {
  id: number;
  defaultName: string;
  roleTitle: string;
  responsibility: string;
  sectionIds: number[];
  allocatedMinutes: number;
  focusSummary: string;
}

export interface SectionSpeakerNote {
  sectionId: number;
  presenterId: number;
  durationMinutes: number;
  talkingPoints: string[];
  keyConcepts: string[];
  practicalExample: string;
  transitionLine: string;
}

export interface SectionMeta {
  id: number;
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  dimension: string;
  weeksLabel: string;
  cloIds: string[];
  presenterId: number;
  isDarkHero?: boolean;
}

export interface CourseWeek {
  week: number;
  topic: string;
  assessment: string;
  clos: string;
  dimension: 'Foundations' | 'Risk' | 'Procurement & Resources' | 'Comms & Stakeholders' | 'Integration & Delivery';
  linkedSectionId: number;
  note?: string;
}

export interface CLOItem {
  id: string;
  code: string;
  exactStatement: string;
  linkedSections: number[];
  linkedWeeks: string;
  assessments: string;
  coreEvidence: string;
}

export interface SDGItem {
  number: number;
  title: string;
  courseConnection: string;
  healthcareApplication: string;
  concreteDecision: string;
}

export interface PMBOKPrinciple {
  number: number;
  name: string;
  mindset: 'Proactive' | 'Ownership' | 'Value-Driven';
  summary: string;
  healthcareAction: string;
}

export interface PerformanceDomain {
  name: string;
  processCount: number;
  summary: string;
  processes: string[];
}

export interface QuizCheckItem {
  id: string;
  sourceLabel: string;
  question: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  conceptTag: string;
}

export const COURSE_INFO = {
  university: 'Shaheed Zulfikar Ali Bhutto Institute of Science and Technology (SZABIST)',
  campus: '99 and 100 Clifton, Karachi, Pakistan',
  program: 'MS Project Management (MSPM)',
  classSection: 'MSPM-1 (A)',
  semester: 'Fall 2026',
  courseCode: 'MP7102',
  courseTitle: 'Essentials of Project Management',
  roomAndSchedule: 'Room 208 · Wednesday · 3 Credit Hours',
  instructor: 'Aziz Ahmed Channa, PMP®',
  instructorBio: 'PMO · Project Governance · Project Controls · Risk Management (24+ yrs)',
  instructorEmail: 'aziz.ahmed@szabist.edu.pk',
  outlineStudentRef: 'Abdul Salam — 2667101',
  primaryStandard: 'PMBOK® Guide — Eighth Edition & The Standard for Project Management (Nov 2025)',
  supplementaryStandards: [
    'Agile Practice Guide — 2nd Edition (PMI, 2026)',
    'Scrum Guide (November 2020)',
    'PMI Standard for AI in Portfolio, Program & Project Management (June 2026)',
    'PMI GPM® Practice Guide for Sustainability in PM (April 2026)',
  ],
  officialSDGStatement:
    'The course supports SDGs 4, 8, 9, 11, 12, 13 and 17 through project planning, resource management, innovation, risk management, stakeholder engagement and sustainable project delivery.',
  marksDistribution: [
    { item: 'Quizzes (5 × 2)', marks: 10 },
    { item: 'Case Discussions (3 × 5)', marks: 15 },
    { item: 'Presentation', marks: 10 },
    { item: 'Class Participation', marks: 5 },
    { item: 'Midterm Examination', marks: 20 },
    { item: 'Final Examination', marks: 40 },
  ],
  assets: {
    heroHospital: '/src/assets/images/hero_smart_hospital_1798531236898.jpg',
    medicalTech: '/src/assets/images/procurement_medical_tech_1798531238587.jpg',
    teamCollab: '/src/assets/images/team_pm_collaboration_1798531238541.jpg',
    solarClinic: '/src/assets/images/sustainable_solar_clinic_1798531238521.jpg',
  },
};

export const PRESENTER_MEMBERS: PresenterMember[] = [
  {
    id: 1,
    defaultName: 'Team Member 1',
    roleTitle: 'Project Strategist',
    responsibility: 'Opening, Big Picture & PM Fundamentals',
    sectionIds: [1, 2, 3],
    allocatedMinutes: 5,
    focusSummary: 'Frames the journey from vision to value, PMBOK 8 architecture, Iron Triangle trade-offs, EEFs/OPAs, and scope integrity.',
  },
  {
    id: 2,
    defaultName: 'Team Member 2',
    roleTitle: 'Risk & Uncertainty Manager',
    responsibility: 'Risk Identification, Analysis & Responses',
    sectionIds: [4],
    allocatedMinutes: 5,
    focusSummary: 'Covers known/unknown uncertainty, 5×5 P&I threats and opportunities, qualitative vs quantitative assessment, and risk responses.',
  },
  {
    id: 3,
    defaultName: 'Team Member 3',
    roleTitle: 'Procurement & Resource Manager',
    responsibility: 'Sourcing, Contracts, Teams & RACI',
    sectionIds: [5, 6],
    allocatedMinutes: 5,
    focusSummary: 'Connects Pakistan-contextualized procurement (Appendix X4), contract types, WBS/RBS, RACI accountability, and conflict resolution.',
  },
  {
    id: 4,
    defaultName: 'Team Member 4',
    roleTitle: 'Communication & Stakeholder Manager',
    responsibility: 'Information Flow, Engagement & Knowledge',
    sectionIds: [7, 8],
    allocatedMinutes: 4.5,
    focusSummary: 'Demonstrates cross-cultural communication, PMIS visibility, Power-Interest stakeholder management, and lessons learned.',
  },
  {
    id: 5,
    defaultName: 'Team Member 5',
    roleTitle: 'Integration & Delivery Manager',
    responsibility: 'Integration, Delivery Approaches, Cases, CLOs & Close',
    sectionIds: [9, 10, 11, 12, 13, 14, 15],
    allocatedMinutes: 6.5,
    focusSummary: 'Integrates EVM control, change governance, hybrid tailoring, sustainability/SDGs, live crises, instructor cases, and CLO wrap-up.',
  },
];

export const SECTIONS: SectionMeta[] = [
  { id: 1, slug: 'opening', code: '01', title: 'Vision to Value: Opening', shortTitle: 'Opening', dimension: 'Orientation', weeksLabel: 'Course Overview', cloIds: ['CLO 3'], presenterId: 1, isDarkHero: true },
  { id: 2, slug: 'big-picture', code: '02', title: 'The Big Picture Roadmap', shortTitle: 'Roadmap', dimension: 'Course Architecture', weeksLabel: 'Weeks 1–15', cloIds: ['CLO 1', 'CLO 2', 'CLO 3', 'CLO 4', 'CLO 5', 'CLO 6'], presenterId: 1 },
  { id: 3, slug: 'fundamentals', code: '03', title: 'Foundations & Context', shortTitle: 'Foundations', dimension: 'PM Fundamentals', weeksLabel: 'Weeks 1–2 · L1–L5', cloIds: ['CLO 3', 'CLO 5'], presenterId: 1 },
  { id: 4, slug: 'risk', code: '04', title: 'Risk & Uncertainty Management', shortTitle: 'Risk', dimension: 'Uncertainty', weeksLabel: 'Weeks 3–4 · L8–L9', cloIds: ['CLO 1'], presenterId: 2 },
  { id: 5, slug: 'procurement', code: '05', title: 'Procurement & External Resources', shortTitle: 'Procurement', dimension: 'Sourcing & Contracts', weeksLabel: 'Weeks 5–6 · App. X4', cloIds: ['CLO 2'], presenterId: 3 },
  { id: 6, slug: 'resources-team', code: '06', title: 'Resources, Team & Leadership', shortTitle: 'Team & RACI', dimension: 'People & Execution', weeksLabel: 'Week 9 · Resources', cloIds: ['CLO 3'], presenterId: 3 },
  { id: 7, slug: 'communication', code: '07', title: 'Communication & Information Flow', shortTitle: 'Communication', dimension: 'Information', weeksLabel: 'Week 10 · Stakeholders', cloIds: ['CLO 5'], presenterId: 4 },
  { id: 8, slug: 'stakeholders', code: '08', title: 'Stakeholders, Issues & Knowledge', shortTitle: 'Stakeholders', dimension: 'Alignment & Learning', weeksLabel: 'Weeks 11–12', cloIds: ['CLO 5', 'CLO 6'], presenterId: 4 },
  { id: 9, slug: 'integration', code: '09', title: 'Integration, Controls & Change', shortTitle: 'Integration', dimension: 'Governance & EVM', weeksLabel: 'Week 13 · L6–L7', cloIds: ['CLO 3', 'CLO 4', 'CLO 6'], presenterId: 5 },
  { id: 10, slug: 'methodology', code: '10', title: 'Predictive, Agile & Hybrid', shortTitle: 'Approaches', dimension: 'Tailoring & Delivery', weeksLabel: 'Week 14 · L1–L5', cloIds: ['CLO 3', 'CLO 4', 'CLO 5'], presenterId: 5 },
  { id: 11, slug: 'value-sustainability', code: '11', title: 'Value, Quality & Sustainability', shortTitle: 'Value & SDGs', dimension: 'Outcomes & Impact', weeksLabel: 'SDGs 4–17 · L4–L5', cloIds: ['CLO 1', 'CLO 5'], presenterId: 5 },
  { id: 12, slug: 'challenge', code: '12', title: 'Integrated PM Challenge', shortTitle: 'Live Crisis', dimension: 'Synthesis Simulation', weeksLabel: 'Week 14 Capstone', cloIds: ['CLO 1', 'CLO 2', 'CLO 3', 'CLO 4', 'CLO 5'], presenterId: 5 },
  { id: 13, slug: 'case-studies', code: '13', title: 'Applied Course Case Studies', shortTitle: 'Case Studies', dimension: 'Real-World Evidence', weeksLabel: 'Case Disc. 1–3', cloIds: ['CLO 1', 'CLO 2', 'CLO 3', 'CLO 4', 'CLO 5'], presenterId: 5 },
  { id: 14, slug: 'clo-mapping', code: '14', title: 'Course Learning Outcomes Map', shortTitle: 'CLO Map', dimension: 'Academic Alignment', weeksLabel: 'MP7102 Outline', cloIds: ['CLO 1', 'CLO 2', 'CLO 3', 'CLO 4', 'CLO 5', 'CLO 6'], presenterId: 5 },
  { id: 15, slug: 'conclusion', code: '15', title: 'Conclusion & Q&A', shortTitle: 'Conclusion', dimension: 'Closing & Discussion', weeksLabel: 'Week 15 · Final', cloIds: ['CLO 6'], presenterId: 5, isDarkHero: true },
];

export const SPEAKER_NOTES: Record<number, SectionSpeakerNote> = {
  1: {
    sectionId: 1,
    presenterId: 1,
    durationMinutes: 1.5,
    talkingPoints: [
      'Open with the question on screen: why do well-funded projects still fail to deliver real value?',
      'Introduce the connecting thread: a hypothetical Smart Public Healthcare Facility in Pakistan—clearly stating all invented numbers are illustrative learning data.',
      'Introduce the 5 team roles and our 26-minute structured journey from vision to value.',
    ],
    keyConcepts: ['PMBOK 8th Ed. value definition', 'Course synthesis narrative', 'Team role ownership'],
    practicalExample: 'A hospital wing opened on time with no trained staff or working diagnostic network delivers outputs, not healthcare value.',
    transitionLine: 'Before diving into individual tools, let us step back and see how the entire 15-week semester connects.',
  },
  2: {
    sectionId: 2,
    presenterId: 1,
    durationMinutes: 1.5,
    talkingPoints: [
      'Walk across the 5 Learning Dimensions showing how MP7102 moves logically from Foundations → Risk → Procurement/Resources → Communication/Stakeholders → Integration/Delivery.',
      'Highlight the PMBOK 8th Edition update: 6 Principles (consolidated from 12) grouped under Proactive, Ownership, and Value-Driven mindsets.',
      'Note accurately that PMBOK 8 has 7 Performance Domains and 40 processes—Procurement sits in Governance (Plan Sourcing Strategy) and Appendix X4.',
    ],
    keyConcepts: ['6 Principles', '5 Focus Areas', '7 Performance Domains', '40 Processes'],
    practicalExample: 'Every healthcare decision—such as adding solar power—touches Finance, Risk, Procurement, Sustainability, and Stakeholders simultaneously.',
    transitionLine: 'Let us examine those foundational concepts up close, starting with what makes a project succeed.',
  },
  3: {
    sectionId: 3,
    presenterId: 1,
    durationMinutes: 2.0,
    talkingPoints: [
      'Contrast Project Success (outcome effectiveness) with Project Management Success (process efficiency) using Sydney Opera House vs Montreal Hwy 15 overpass.',
      'Demonstrate the live Iron Triangle slider: show how expanding scope forces trade-offs in schedule, budget, or quality.',
      'Briefly distinguish EEFs (environment you adapt to) vs OPAs (assets you use/update), organizational authority spectrum, and scope creep vs gold plating.',
    ],
    keyConcepts: ['Iron Triangle trade-offs', 'Outcome vs Process success', 'EEFs vs OPAs', 'Scope creep vs Gold plating', 'Change control'],
    practicalExample: 'If a ministry requests an unbudgeted CT scanner wing without extending the deadline, the PM runs an impact analysis before approving.',
    transitionLine: 'Foundations give us a baseline plan—but real projects never stay calm. I will hand over to Member 2 to tackle uncertainty and risk.',
  },
  4: {
    sectionId: 4,
    presenterId: 2,
    durationMinutes: 5.0,
    talkingPoints: [
      'Define risk in PMBOK 8 terms: both threats and opportunities affect objectives.',
      'Walk through the Known/Unknown grid (Known-Known facts vs Known-Unknown risks vs Unknown-Unknown black swans).',
      'Click the high-impact Medical Equipment Shipping Delay inside the 5×5 P&I matrix to show its quantitative impact, trigger, owner, and response plan.',
      'Contrast Qualitative prioritization with Quantitative exposure (EMV illustrative table) and run one quick audience Quiz Check.',
    ],
    keyConcepts: ['5×5 P&I Matrix', 'Individual vs Overall Risk', 'Threat responses (Escalate/Avoid/Transfer/Mitigate/Accept)', 'Opportunity responses (Exploit/Share/Enhance)', 'Contingency vs Management Reserve'],
    practicalExample: 'Importing MRI scanners to Karachi port faces FX swings and customs clearance delays—using dual sourcing and LC hedging mitigates both schedule and cost exposure.',
    transitionLine: 'Notice how managing that import risk leads straight into contracts and sourcing—so Member 3 will cover Procurement and Team Leadership.',
  },
  5: {
    sectionId: 5,
    presenterId: 3,
    durationMinutes: 3.0,
    talkingPoints: [
      'Clarify PMBOK 8 accuracy: Procurement is covered under Plan Sourcing Strategy (Governance) and Appendix X4, not as a separate performance domain.',
      'Show the Make-or-Buy simulator for Pakistan public healthcare: Medical Equipment (import/OEM turnkey), Civil Construction (local EPC Fixed-Price), and EHR Software (hybrid agile T&M/milestone).',
      'Compare Fixed-Price, Cost-Reimbursable, and Time & Materials risk allocation between buyer and seller.',
    ],
    keyConcepts: ['Make-or-Buy', 'SOW / RFI / RFP / RFQ', 'Contract risk sharing', 'WBS vs RBS', 'ADR options'],
    practicalExample: 'Fixed-price civil contracts protect the public budget when drawings are stable, whereas agile EHR customization needs capped T&M or outcome-based milestones.',
    transitionLine: 'Contracts secure external capabilities, yet projects are delivered by people. Let us look at team roles, RACI, and conflict resolution.',
  },
  6: {
    sectionId: 6,
    presenterId: 3,
    durationMinutes: 2.0,
    talkingPoints: [
      'Filter the interactive RACI matrix across all 7 roles (Sponsor, PM, Risk Manager, Procurement Lead, Engineering Team, Quality Lead, Vendors).',
      'Point out the golden RACI rule: exactly one Accountable (A) per deliverable to prevent diffusion of responsibility.',
      'Walk through the conflict resolution scenario using PMBOK 8’s 5 techniques—highlighting when Collaborate/Problem-Solve beats Force or Smooth.',
    ],
    keyConcepts: ['RAM / RACI', 'Tuckman stages', 'Resource leveling vs smoothing', '5 Conflict resolution techniques'],
    practicalExample: 'When civil engineers and IT leads clash over conduit routing during commissioning, joint problem-solving prevents costly rework later.',
    transitionLine: 'Great teams still stumble when information stalls. Member 4 will show how communication and stakeholder engagement keep everyone aligned.',
  },
  7: {
    sectionId: 7,
    presenterId: 4,
    durationMinutes: 2.0,
    talkingPoints: [
      'Contrast Push, Pull, and Interactive communication methods across the 6-node healthcare information flow diagram.',
      'Emphasize cross-cultural noise and feedback loops in the sender-receiver model.',
      'Toggle between Poor Communication Failure vs Effective PMIS Flow to illustrate cost of delayed escalation.',
    ],
    keyConcepts: ['Push / Pull / Interactive', 'Sender-receiver feedback & noise', 'PMIS single source of truth'],
    practicalExample: 'Publishing inspection results only inside email attachments creates version confusion; a shared PMIS portal gives live status to clinicians and finance alike.',
    transitionLine: 'Communication is the channel; Stakeholder Engagement is the strategy behind it.',
  },
  8: {
    sectionId: 8,
    presenterId: 4,
    durationMinutes: 2.5,
    talkingPoints: [
      'Explore the interactive Power-Interest Matrix plotting all 7 required stakeholder groups.',
      'Highlight the Current vs Desired engagement assessment matrix—closing gaps with community leaders and medical staff before go-live.',
      'Close with lessons learned and explicit vs tacit knowledge capture across phases.',
    ],
    keyConcepts: ['Power-Interest Matrix', 'Current vs Desired engagement', 'Issue log vs Risk register', 'Tacit vs Explicit knowledge'],
    practicalExample: 'Early community consultations around emergency ambulance access turned vocal neighborhood resistance into public advocacy.',
    transitionLine: 'Now Member 5 will pull every domain together into integrated controls, hybrid delivery, real-world case studies, and lasting value.',
  },
  9: {
    sectionId: 9,
    presenterId: 5,
    durationMinutes: 1.5,
    talkingPoints: [
      'Show the Integrated Project Dashboard (clearly labeled illustrative data) tying scope, schedule, budget, risk, and procurement into one governance view.',
      'Reference the actual Week 7 Lecture EVM exercise (EV=90, PV=130, AC=170, BAC=150 → CPI=0.53, SPI=0.69, EAC=283.3) to prove how variance guides corrective action.',
      'Step through the 8-step Integrated Change Control workflow and closure acceptance checklist.',
    ],
    keyConcepts: ['Charter & PMP', 'EVM (CV, SV, CPI, SPI, EAC)', 'Integrated Change Control', 'Formal Closure'],
    practicalExample: 'When CPI falls to 0.53, simply working harder fails; the PM must diagnose root causes, re-baseline scope/cost, or trigger governance escalation.',
    transitionLine: 'Control mechanisms differ depending on how we deliver—predictive, agile, or hybrid.',
  },
  10: {
    sectionId: 10,
    presenterId: 5,
    durationMinutes: 1.0,
    talkingPoints: [
      'Use the spectrum and comparison matrix to show there is no single best methodology—only fit-for-context tailoring.',
      'Run the 3-scenario Decision Simulator: hospital construction (Predictive), digital patient app (Agile), and combined smart facility rollout (Hybrid).',
    ],
    keyConcepts: ['Inverted Triangle', 'Tailoring variables', '4 Hybrid patterns (PMBOK 8)'],
    practicalExample: 'Just like the Smart Citizen case study, regulated infrastructure uses predictive gates while patient-facing apps evolve via 2-week sprints.',
    transitionLine: 'Why does methodology tailoring matter? Because delivery only counts when it creates sustainable value.',
  },
  11: {
    sectionId: 11,
    presenterId: 5,
    durationMinutes: 1.0,
    talkingPoints: [
      'Trace the value chain: Outputs (hospital building) → Outcomes (faster diagnostics) → Benefits (reduced patient wait times) → Value (improved community health outcomes).',
      'Show the PMBOK 8 Sustainability Pyramid (Avoid → Minimize → Restore → Compensate) and highlight the 7 official course SDGs (4, 8, 9, 11, 12, 13, 17).',
      'Connect Quality Cost of Conformance vs Nonconformance (Takata $40B, VW $18.3B recalls from Lecture 4/5).',
    ],
    keyConcepts: ['Outputs → Value chain', 'Cost of Quality', 'Sustainability Pyramid', 'SDGs 4, 8, 9, 11, 12, 13, 17'],
    practicalExample: 'Rooftop solar arrays raise upfront capex slightly but lower operating diesel costs and carbon emissions over 20 years.',
    transitionLine: 'Let us test this holistic mindset against five simultaneous project crises.',
  },
  12: {
    sectionId: 12,
    presenterId: 5,
    durationMinutes: 1.0,
    talkingPoints: [
      'Click 1–2 live crises (e.g., Sponsor demands extra facility with fixed deadline, or Supplier delays imported MRI) to show the cross-domain ripple effect.',
      'Stress the quiz-tested lesson: never jump to a single-domain fix without evaluating cost, schedule, quality, risk, and stakeholder impacts together.',
    ],
    keyConcepts: ['Systems thinking', 'Cross-domain trade-offs', 'Holistic response'],
    practicalExample: 'Cutting staff training to save money near launch risks low adoption and clinical errors—destroying the project’s intended value.',
    transitionLine: 'Finally, let us ground everything in the three actual course case studies assigned this semester.',
  },
  13: {
    sectionId: 13,
    presenterId: 5,
    durationMinutes: 1.0,
    talkingPoints: [
      'Quickly compare Smart Citizen (hybrid pivot after Year 1), School SMS (PKR 15M, 5 campuses, 8 Month-2 challenges), and University ERP (PKR 460M, 8 campuses).',
      'Point out the exact CPM finding in University ERP: the network path sums to 23 months vs a 20-month target—and Month-6 exposure of +PKR 38M exhausts the entire PKR 38M contingency reserve!',
    ],
    keyConcepts: ['Program vs Portfolio', 'Quality gate under pressure', 'CPM 23 vs 20 mo', 'Contingency vs Management Reserve'],
    practicalExample: 'Across all three Pakistan-context cases, the decisive issue is rarely technical coding alone—it is governance, change control, and stakeholder adoption.',
    transitionLine: 'Let us verify how our entire journey maps back to MP7102’s six official Course Learning Outcomes.',
  },
  14: {
    sectionId: 14,
    presenterId: 5,
    durationMinutes: 0.5,
    talkingPoints: [
      'Confirm complete coverage of all 6 official CLOs directly from the Fall 2026 course outline.',
      'Highlight how lectures, quizzes, case discussions, and our simulation connect into one cohesive framework.',
    ],
    keyConcepts: ['CLO 1–6 traceability', 'Assessment alignment'],
    practicalExample: 'CLO 6 (closure) appears both in formal acceptance criteria and in our lessons-learned repository.',
    transitionLine: 'To close, here are the six takeaways that define modern project management.',
  },
  15: {
    sectionId: 15,
    presenterId: 5,
    durationMinutes: 0.5,
    talkingPoints: [
      'Read the 6 key learnings and closing quote clearly.',
      'Thank Sir Aziz Ahmed Channa and classmates, then open the floor for questions and discussion.',
    ],
    keyConcepts: ['Vision to Value', 'Integrated leadership', 'Q&A facilitation'],
    practicalExample: 'Invite the audience to challenge one decision from the Healthcare simulation or University ERP case.',
    transitionLine: 'Thank you—we welcome your questions and discussion.',
  },
};

export const COURSE_WEEKS: CourseWeek[] = [
  { week: 1, topic: 'Course Intro & Important PM Concepts (Iron Triangle, Success Views, SMEs)', assessment: 'Class Participation', clos: 'CLO 3', dimension: 'Foundations', linkedSectionId: 3 },
  { week: 2, topic: 'Project Context, Change, Ethics, Org Culture & Stakeholders', assessment: 'Quiz 1', clos: 'CLO 3, 5', dimension: 'Foundations', linkedSectionId: 3 },
  { week: 3, topic: 'Project Risk & Uncertainty Mgmt (Identification, Register, P&I)', assessment: 'Case Discussion 1', clos: 'CLO 1', dimension: 'Risk', linkedSectionId: 4 },
  { week: 4, topic: 'Risk Analysis & Responses (Qualitative, Quantitative, Matrix, Monitoring)', assessment: 'Quiz 2', clos: 'CLO 1', dimension: 'Risk', linkedSectionId: 4 },
  { week: 5, topic: 'Procurement Planning, SOW, Bid Docs, Conduct Procurement & RBS', assessment: 'Class Participation', clos: 'CLO 2', dimension: 'Procurement & Resources', linkedSectionId: 5 },
  { week: 6, topic: 'Procurement & Contract Mgmt (Monitoring, Audits, Payments, Claims, Closure)', assessment: 'Case Discussion 2', clos: 'CLO 2', dimension: 'Procurement & Resources', linkedSectionId: 5, note: 'Uploaded Lecture 6 body covers Project Schedule Management (CPM, PDM, Crashing/Fast Tracking).' },
  { week: 7, topic: 'Revision & Applied Case Discussion (incl. Finance & EVM Exercise)', assessment: 'Quiz 3', clos: 'CLO 1–5', dimension: 'Integration & Delivery', linkedSectionId: 9 },
  { week: 8, topic: 'Midterm Examination', assessment: 'Midterm Paper (20%)', clos: 'CLO 1–4', dimension: 'Foundations', linkedSectionId: 14 },
  { week: 9, topic: 'Resource & Team Mgmt (RAM/RACI, Development, Conflict, Leadership)', assessment: 'Quiz 4', clos: 'CLO 3', dimension: 'Procurement & Resources', linkedSectionId: 6 },
  { week: 10, topic: 'Communication & Info Mgmt (Push/Pull/Interactive, PMIS, Monitoring)', assessment: 'Class Participation', clos: 'CLO 5', dimension: 'Comms & Stakeholders', linkedSectionId: 7 },
  { week: 11, topic: 'Stakeholder Engagement Mgmt (Classification, Assessment, Strategies)', assessment: 'Case Discussion 3', clos: 'CLO 5', dimension: 'Comms & Stakeholders', linkedSectionId: 8 },
  { week: 12, topic: 'Stakeholders, Issue Logs, Trust, Lessons Learned & Knowledge Sharing', assessment: 'Quiz 5', clos: 'CLO 5, 6', dimension: 'Comms & Stakeholders', linkedSectionId: 8 },
  { week: 13, topic: 'Integration & Integrated Change Control (Charter, PMP, ICC, Closure)', assessment: 'Class Participation', clos: 'CLO 3, 4', dimension: 'Integration & Delivery', linkedSectionId: 9 },
  { week: 14, topic: 'Predictive, Agile & Hybrid PM + Course Integration', assessment: 'Class Participation', clos: 'CLO 3, 4, 5', dimension: 'Integration & Delivery', linkedSectionId: 10 },
  { week: 15, topic: 'Final Presentations', assessment: 'Presentation (10%)', clos: 'CLO 6', dimension: 'Integration & Delivery', linkedSectionId: 15 },
];

export const OFFICIAL_CLOS: CLOItem[] = [
  {
    id: 'CLO 1',
    code: 'CLO 1',
    exactStatement: 'Define and apply project quality standards and processes, and identify and assess project risks and uncertainties.',
    linkedSections: [4, 11, 12, 13],
    linkedWeeks: 'Weeks 3, 4, 7 · L4–L5, L8–L9',
    assessments: 'Case Discussion 1, Quiz 2, Quiz 3, Midterm',
    coreEvidence: '5×5 P&I Matrix, Threat/Opportunity responses, Cost of Quality, 7 QC Tools, Defect gate reviews.',
  },
  {
    id: 'CLO 2',
    code: 'CLO 2',
    exactStatement: 'Evaluate when, how and under what circumstances project-related products, services or responsibilities should be outsourced and managed through external resources.',
    linkedSections: [5, 12, 13],
    linkedWeeks: 'Weeks 5, 6, 7 · PMBOK 8 App. X4',
    assessments: 'Class Participation, Case Discussion 2, Quiz 3, Midterm',
    coreEvidence: 'Make-or-Buy simulator, SOW/RFP evaluation, Fixed-Price vs Cost-Reimbursable vs T&M contracts, RBS.',
  },
  {
    id: 'CLO 3',
    code: 'CLO 3',
    exactStatement: 'Apply appropriate project management practices to plan, execute, monitor and control projects throughout the project life cycle.',
    linkedSections: [1, 2, 3, 6, 9, 10, 12, 13],
    linkedWeeks: 'Weeks 1, 2, 7, 9, 13, 14',
    assessments: 'Participation, Quizzes 1/3/4, Midterm, Final',
    coreEvidence: '5 Focus Areas, Iron Triangle simulator, RACI matrix, CPM network, Integrated PM Challenge, Hybrid tailoring.',
  },
  {
    id: 'CLO 4',
    code: 'CLO 4',
    exactStatement: 'Measure and evaluate project performance against approved scope, schedule and budget, and identify appropriate corrective actions when required.',
    linkedSections: [9, 10, 12, 13],
    linkedWeeks: 'Weeks 7, 13, 14 · L6–L7',
    assessments: 'Quiz 3, Midterm, Final, Case Studies',
    coreEvidence: 'Integrated RAG Dashboard, Lecture 7 EVM exercise (CPI/SPI/EAC), University ERP PKR 460M Month-6 variance analysis.',
  },
  {
    id: 'CLO 5',
    code: 'CLO 5',
    exactStatement: 'Apply quality management practices to support the delivery of project outcomes that meet defined requirements and stakeholder expectations.',
    linkedSections: [3, 7, 8, 10, 11, 12, 13],
    linkedWeeks: 'Weeks 2, 7, 10, 11, 12, 14',
    assessments: 'Quizzes 1/3/5, Case Discussion 3, Final',
    coreEvidence: 'Power-Interest stakeholder matrix, PMIS flow, Verification vs Validation, Value chain, School SMS defect case.',
  },
  {
    id: 'CLO 6',
    code: 'CLO 6',
    exactStatement: 'Perform project closure activities, including acceptance of deliverables, transition of outputs, documentation of lessons learned and formal closure.',
    linkedSections: [8, 9, 14, 15],
    linkedWeeks: 'Weeks 12, 13, 15',
    assessments: 'Quiz 5, Presentation (10%)',
    coreEvidence: 'Scope validation/acceptance gates, tacit vs explicit lessons learned, formal handover and closure checklist.',
  },
];

export const PMBOK8_PRINCIPLES: PMBOKPrinciple[] = [
  {
    number: 1,
    name: 'Adopt a Holistic View',
    mindset: 'Proactive',
    summary: 'View the project as an interconnected system where changing one domain ripples across all others.',
    healthcareAction: 'Evaluate scope, cost, safety, compliance, and adoption together before approving new clinical wings.',
  },
  {
    number: 2,
    name: 'Embed Quality Into Processes and Deliverables',
    mindset: 'Proactive',
    summary: 'Build prevention and fitness-for-use into execution instead of relying solely on end-stage inspection.',
    healthcareAction: 'Run continuous diagnostic calibration, clinical QA audits, and DoD checklists before patient handover.',
  },
  {
    number: 3,
    name: 'Be an Accountable Leader',
    mindset: 'Ownership',
    summary: 'Lead with integrity, clarity, trust, and responsibility for decisions and outcomes—not mere authority.',
    healthcareAction: 'Escalate imported MRI delays transparently with recovery options rather than hiding variance.',
  },
  {
    number: 4,
    name: 'Build an Empowered Culture',
    mindset: 'Ownership',
    summary: 'Create psychological safety, shared accountability, and delegated authority within clear boundaries.',
    healthcareAction: 'Let biomedical engineers resolve routine calibration issues swiftly while escalating safety breaches.',
  },
  {
    number: 5,
    name: 'Focus on Value',
    mindset: 'Value-Driven',
    summary: 'Prioritize measurable benefits and stakeholder outcomes over merely checking off task lists.',
    healthcareAction: 'Measure reduced emergency triage wait times and equitable patient access, not just concrete poured.',
  },
  {
    number: 6,
    name: 'Integrate Sustainability Within All Project Areas',
    mindset: 'Value-Driven',
    summary: 'Balance environmental, social, and economic impacts across delivery and long-term operations.',
    healthcareAction: 'Incorporate rooftop solar power, rainwater harvesting, and biomedical waste treatment into facility design.',
  },
];

export const PMBOK8_DOMAINS: PerformanceDomain[] = [
  {
    name: 'Governance',
    processCount: 9,
    summary: 'Direction, oversight, sourcing strategy, quality assurance, knowledge, change control, and closure.',
    processes: [
      'Initiate Project or Phase',
      'Integrate and Align Project Plans',
      'Plan Sourcing Strategy',
      'Manage Project Execution',
      'Manage Quality Assurance',
      'Manage Project Knowledge',
      'Monitor & Control Project Performance',
      'Assess and Implement Changes',
      'Close Project or Phase',
    ],
  },
  {
    name: 'Scope',
    processCount: 6,
    summary: 'Defining, structuring (WBS/Backlog), controlling, and formally validating required work and deliverables.',
    processes: [
      'Plan Scope Management',
      'Elicit and Analyze Requirements',
      'Define Scope',
      'Develop Scope Structure',
      'Monitor and Control Scope',
      'Validate Scope',
    ],
  },
  {
    name: 'Schedule',
    processCount: 3,
    summary: 'Sequencing dependencies, estimating durations, building baselines, and monitoring timeline variance.',
    processes: [
      'Plan Schedule Management',
      'Develop Schedule',
      'Monitor and Control Schedule',
    ],
  },
  {
    name: 'Finance',
    processCount: 4,
    summary: 'Estimating costs, developing cost baselines and reserves, funding, and financial monitoring.',
    processes: [
      'Plan Financial Management',
      'Estimate Costs',
      'Develop Budget',
      'Monitor and Control Finances',
    ],
  },
  {
    name: 'Stakeholders',
    processCount: 7,
    summary: 'Encompasses both stakeholder engagement and project communications across the full lifecycle.',
    processes: [
      'Identify Stakeholders',
      'Plan Stakeholder Engagement',
      'Plan Communications Management',
      'Manage Stakeholder Engagement',
      'Manage Communications',
      'Monitor Stakeholder Engagement',
      'Monitor Communications',
    ],
  },
  {
    name: 'Resources',
    processCount: 5,
    summary: 'Acquiring, leading, and optimizing people, equipment, materials, and physical facilities.',
    processes: [
      'Plan Resource Management',
      'Estimate Resources',
      'Acquire Resources',
      'Lead the Team',
      'Monitor and Control Resourcing',
    ],
  },
  {
    name: 'Risk',
    processCount: 6,
    summary: 'Proactively identifying, analyzing, responding to, and monitoring threats and opportunities.',
    processes: [
      'Plan Risk Management',
      'Identify Risks',
      'Perform Risk Analysis',
      'Plan Risk Responses',
      'Implement Risk Responses',
      'Monitor Risks',
    ],
  },
];

export const OFFICIAL_SDGS: SDGItem[] = [
  {
    number: 4,
    title: 'Quality Education',
    courseConnection: 'Builds project management capability, knowledge sharing, and staff upskilling.',
    healthcareApplication: 'Clinical staff training and digital literacy programs for EHR adoption.',
    concreteDecision: 'Protect training budgets before launch rather than cutting them to hit cost targets.',
  },
  {
    number: 8,
    title: 'Decent Work & Economic Growth',
    courseConnection: 'Responsible resource management, ethical procurement, and productive employment.',
    healthcareApplication: 'Safe working conditions for construction crews and local SME subcontractor participation.',
    concreteDecision: 'Enforce OHS site audits and fair payment milestones across local vendors.',
  },
  {
    number: 9,
    title: 'Industry, Innovation & Infrastructure',
    courseConnection: 'Resilient infrastructure planning, digital systems, and tailored delivery innovation.',
    healthcareApplication: 'Smart hospital EHR, cloud telemetry, and reliable diagnostic imaging infrastructure.',
    concreteDecision: 'Build modular IT architecture capable of integrating regional public clinics later.',
  },
  {
    number: 11,
    title: 'Sustainable Cities & Communities',
    courseConnection: 'Stakeholder-aligned public infrastructure improving urban resilience and access.',
    healthcareApplication: 'Accessible emergency entrance, public transit links, and community outpatient clinics.',
    concreteDecision: 'Co-design patient access routes with surrounding neighborhood representatives.',
  },
  {
    number: 12,
    title: 'Responsible Consumption & Production',
    courseConnection: 'Minimizing waste, lifecycle cost evaluation, and sustainable procurement criteria.',
    healthcareApplication: 'Segregated biomedical waste management and energy-efficient diagnostic equipment.',
    concreteDecision: 'Score vendor RFPs on lifecycle energy cost and recyclability, not lowest bid alone.',
  },
  {
    number: 13,
    title: 'Climate Action',
    courseConnection: 'Risk planning for climate shocks and emissions-reduction design choices.',
    healthcareApplication: 'Rooftop solar power, passive cooling shading, and flood-resilient backup generators.',
    concreteDecision: 'Elevate backup power vaults above historical monsoon flood levels.',
  },
  {
    number: 17,
    title: 'Partnerships for the Goals',
    courseConnection: 'Cross-sector alignment among government, vendors, donors, and community groups.',
    healthcareApplication: 'Public-private partnerships across OEM medical vendors, NGOs, and health ministries.',
    concreteDecision: 'Establish joint steering governance with clear SLAs and shared health outcome KPIs.',
  },
];

export const QUIZ_CHECKS: QuizCheckItem[] = [
  {
    id: 'q1',
    sourceLabel: 'Course Quiz Check · Q1 & Q2',
    question: 'Which statement best reflects whether a new Smart Healthcare mobile portal delivered its intended value?',
    options: [
      { key: 'A', text: 'All planned software screens were coded and deployed on schedule.' },
      { key: 'B', text: 'The development team stayed under the initial PKR budget cap.' },
      { key: 'C', text: 'Patients book appointments more easily and unnecessary physical clinic visits dropped.' },
      { key: 'D', text: 'The vendor delivered an extra unrequested chatbot feature at no charge.' },
    ],
    correctKey: 'C',
    explanation: 'In PMBOK 8th Ed. and MP7102, value measures real-world outcomes and benefits—not merely completed outputs or schedule compliance.',
    conceptTag: 'Value vs Output',
  },
  {
    id: 'q3',
    sourceLabel: 'Course Quiz Check · Q3 & Q6',
    question: 'A sponsor asks to add an unassessed security module right before launch without changing the deadline. What should the PM do first?',
    options: [
      { key: 'A', text: 'Approve it immediately to keep the sponsor satisfied.' },
      { key: 'B', text: 'Skip final testing so the extra module fits before go-live.' },
      { key: 'C', text: 'Assess impacts across scope, schedule, cost, risk, and quality, then submit through formal change control.' },
      { key: 'D', text: 'Ask developers to add it quietly without documenting it.' },
    ],
    correctKey: 'C',
    explanation: 'Adopting a Holistic View means evaluating cross-domain ripple effects and routing scope changes through formal change governance—never permitting silent scope creep.',
    conceptTag: 'Holistic View & Change Control',
  },
  {
    id: 'q8',
    sourceLabel: 'Course Quiz Check · Q8',
    question: 'While building the Risk Register for imported diagnostic equipment, what should the team document?',
    options: [
      { key: 'A', text: 'Only negative threats that could delay delivery or raise cost.' },
      { key: 'B', text: 'Both negative threats and positive opportunities that could affect objectives.' },
      { key: 'C', text: 'Only issues that have already happened on site.' },
      { key: 'D', text: 'Only regulatory facts that are 100% certain.' },
    ],
    correctKey: 'B',
    explanation: 'Risk encompasses uncertainty with positive or negative effects. Known facts belong in assumptions/requirements, past events belong in the Issue Log, and both threats and opportunities go in the Risk Register.',
    conceptTag: 'Risk Register Scope',
  },
  {
    id: 'q13',
    sourceLabel: 'Course Quiz Check · Q13',
    question: 'An engineer adds an unrequested premium dashboard feature, while a sponsor informally adds two extra clinic reports. How are these classified?',
    options: [
      { key: 'A', text: 'Both are approved progressive elaboration.' },
      { key: 'B', text: 'Unrequested developer feature = Gold Plating; unapproved sponsor addition = Scope Creep.' },
      { key: 'C', text: 'Unrequested developer feature = Scope Creep; unapproved sponsor addition = Gold Plating.' },
      { key: 'D', text: 'Both are valid corrective actions.' },
    ],
    correctKey: 'B',
    explanation: 'Gold plating comes from the team adding extra unrequested features beyond requirements; scope creep is uncontrolled expansion from external/sponsor requests without adjusting baselines.',
    conceptTag: 'Scope Creep vs Gold Plating',
  },
  {
    id: 'q15',
    sourceLabel: 'Course Quiz Check · Q15',
    question: 'Your project is behind schedule, over budget, and facing staff resistance. The sponsor suggests cutting user training to save money. What is the best PM response?',
    options: [
      { key: 'A', text: 'Cut training immediately since budget variance is urgent.' },
      { key: 'B', text: 'Evaluate the combined effect across cost, schedule, quality, risks, resources, and adoption before deciding.' },
      { key: 'C', text: 'Launch without telling staff until go-live day.' },
      { key: 'D', text: 'Delegate the budget cut solely to the software vendor.' },
    ],
    correctKey: 'B',
    explanation: 'Cutting training may save short-term budget while triggering massive adoption failure, clinical errors, and rework—undermining the entire business case.',
    conceptTag: 'Systems Thinking',
  },
];

export const KEY_LEARNINGS = [
  {
    number: '01',
    title: 'Value Outweighs Checklists',
    text: 'Success is defined by sustainable outcomes and stakeholder benefits—not merely shipping outputs on a baseline date.',
  },
  {
    number: '02',
    title: 'Every Domain Is Interconnected',
    text: 'Changing scope ripples into schedule, cost, risk, quality, procurement, and team capacity. Holistic thinking prevents blind spots.',
  },
  {
    number: '03',
    title: 'Uncertainty Includes Opportunity',
    text: 'Disciplined risk registers capture both threats and opportunities early, pairing reserves with clear triggers and owners.',
  },
  {
    number: '04',
    title: 'Contracts Share Risk, Not Accountability',
    text: 'Outsourcing shifts execution work—not governance responsibility. Match contract types to scope clarity and local context.',
  },
  {
    number: '05',
    title: 'People & Trust Drive Delivery',
    text: 'Transparent PMIS communication, clear RACI accountability, and empathetic stakeholder engagement turn resistance into adoption.',
  },
  {
    number: '06',
    title: 'Tailoring Beats Dogma',
    text: 'Combine predictive rigor for regulated infrastructure with agile feedback loops for evolving digital services.',
  },
];
