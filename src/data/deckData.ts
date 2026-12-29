export type DomainId =
  | 'governance'
  | 'scope'
  | 'schedule'
  | 'finance'
  | 'stakeholders'
  | 'resources'
  | 'risk';

export interface ActInfo {
  id: number; // 0 = Title, 1..5 = Speaker Acts
  shortLabel: string;
  title: string;
  speakerLabel: string;
  defaultName: string;
  targetMinutes: string;
  lecturesCovered: string;
  accentHex: string;
  caseOrQuiz: string;
  firstSlideIndex: number;
}

export interface SlideMeta {
  index: number; // 0..17 (18 slides total)
  code: string; // '00', '1.1', ... '5.5'
  actId: number;
  title: string;
  shortTitle: string;
  headline: string;
  sourceTag: string;
  guidelineTag?: string;
  estMinutes: number;
  accentHex: string;
  speakerNotes: string[];
  transitionHook?: string;
}

export const DECK_META = {
  title: 'Project Management Performance Domains Essentials',
  subtitle: 'From Mindset to Resilient Delivery',
  courseLine: 'MP7102 Essentials of Project Management · Section MSPM-1(A) · Fall 2026',
  institution: 'SZABIST University, Karachi · Instructor: Aziz Ahmed Channa',
  standard: 'PMBOK® Guide – 8th Edition (Nov 2025)',
  reviewLabel: 'Review of Learning · Last 14 Sessions (Exact L1–L9 Sequence)',
  targetTotalLabel: '28:00',
};

export const ACTS: ActInfo[] = [
  {
    id: 0,
    shortLabel: 'Title',
    title: 'Opening & 5-Act Roadmap',
    speakerLabel: 'Group Intro',
    defaultName: 'All Speakers',
    targetMinutes: '0.5 min',
    lecturesCovered: 'Lectures 1–9 Overview',
    accentHex: '#38BDF8',
    caseOrQuiz: 'Course Outline & CLOs',
    firstSlideIndex: 0,
  },
  {
    id: 1,
    shortLabel: 'Act 1',
    title: 'Foundations, Value Delivery & Mindset',
    speakerLabel: 'Speaker 1',
    defaultName: 'Speaker 1',
    targetMinutes: '~5 min',
    lecturesCovered: 'Lectures 1–2',
    accentHex: '#60A5FA',
    caseOrQuiz: 'Case Study 1 · Quiz 1',
    firstSlideIndex: 1,
  },
  {
    id: 2,
    shortLabel: 'Act 2',
    title: '7 Performance Domains & Governance Engine',
    speakerLabel: 'Speaker 2',
    defaultName: 'Speaker 2',
    targetMinutes: '~5 min',
    lecturesCovered: 'Lecture 3',
    accentHex: '#38BDF8',
    caseOrQuiz: 'Case Study 1 · Course Outline',
    firstSlideIndex: 4,
  },
  {
    id: 3,
    shortLabel: 'Act 3',
    title: 'Scope, Quality & Competing Constraints',
    speakerLabel: 'Speaker 3',
    defaultName: 'Speaker 3',
    targetMinutes: '~5.5 min',
    lecturesCovered: 'Lectures 4–5',
    accentHex: '#34D399',
    caseOrQuiz: 'Week 6 Case · Week 6 Quiz',
    firstSlideIndex: 7,
  },
  {
    id: 4,
    shortLabel: 'Act 4',
    title: 'Schedule & Finance Management in Action',
    speakerLabel: 'Speaker 4',
    defaultName: 'Speaker 4',
    targetMinutes: '~5.5 min',
    lecturesCovered: 'Lectures 6–7',
    accentHex: '#FBBF24',
    caseOrQuiz: 'Advance Group Case (ERP)',
    firstSlideIndex: 10,
  },
  {
    id: 5,
    shortLabel: 'Act 5',
    title: 'Risk, Power Skills, Lessons & Future Practice',
    speakerLabel: 'Speaker 5',
    defaultName: 'Speaker 5',
    targetMinutes: '~6.5 min',
    lecturesCovered: 'Lectures 8–9 · Team Reflection',
    accentHex: '#FB7185',
    caseOrQuiz: 'Risks · Power Skills · 3/Member · Q&A',
    firstSlideIndex: 13,
  },
];

export const SLIDES: SlideMeta[] = [
  {
    index: 0,
    code: '00',
    actId: 0,
    title: 'Title & Roadmap',
    shortTitle: 'Roadmap',
    headline: 'Project Management Performance Domains Essentials: From Mindset to Resilient Delivery',
    sourceTag: 'MP7102 Course Outline · Lectures 1–9 · PMBOK® 8th Ed. (Nov 2025)',
    guidelineTag: 'Review of Last 14 Sessions',
    estMinutes: 0.5,
    accentHex: '#38BDF8',
    speakerNotes: [
      'Welcome Sir Aziz Ahmed Channa and classmates to our 5-member Review of Learning across the course.',
      'Explain how our roadmap fulfills all 5 guideline pillars: Key Learning, Evidence (Cases & Quizzes), Practical Application, Challenges & Lessons, and 3 Future Practices per member — while spotlighting Power Skills.',
      'Note we follow the exact Lecture 1–9 delivery sequence so every concept builds cleanly from mindset to resilient delivery.',
    ],
    transitionHook: 'Let us begin Act 1 with Foundations, Value Delivery, and the 6 PM Principles.',
  },
  {
    index: 1,
    code: '1.1',
    actId: 1,
    title: 'What Makes Work a Project?',
    shortTitle: 'Project & Value',
    headline: 'Projects exist to deliver value—not just finish tasks on a checklist.',
    sourceTag: 'Lecture 1 · PMBOK® 8th Ed. (Sec. 1–2) · Case Study 1 · Quiz 1',
    guidelineTag: 'Key Learning · Evidence',
    estMinutes: 1.6,
    accentHex: '#60A5FA',
    speakerNotes: [
      'Walk through the 3 pillars: Temporary, Unique, Deliverable-Driven (echoing Quiz 1 Q1).',
      'Click through the Project vs Program vs Portfolio vs Operations comparison table.',
      'Spotlight Case Study 1 (Smart Citizen Digital Transformation): why a 3-year multi-department ecosystem is a Program/Portfolio, delivering Outputs → Outcomes → Benefits → Value.',
    ],
  },
  {
    index: 2,
    code: '1.2',
    actId: 1,
    title: 'Delivery Approaches & Tailoring',
    shortTitle: 'Delivery Spectrum',
    headline: 'Tailor your delivery approach to uncertainty—not habit.',
    sourceTag: 'Lecture 1 · PMBOK® 8th Ed. (Sec. 4) · Case Study 1',
    guidelineTag: 'Practical Application',
    estMinutes: 1.6,
    accentHex: '#60A5FA',
    speakerNotes: [
      'Slide across Predictive, Iterative/Incremental, Adaptive (Agile), and Hybrid to show how planning shifts with requirement certainty.',
      'Connect directly to Case Study 1’s Year-1 pivot: management needed earlier visible citizen results.',
      'Real-world parallel: banks and telecoms run mobile UX in Agile sprints while core compliance & data centers stay Predictive.',
    ],
  },
  {
    index: 3,
    code: '1.3',
    actId: 1,
    title: 'The 6 PM Principles & Environment',
    shortTitle: '6 Principles & EEFs',
    headline: 'Principles anchor judgment when processes alone cannot.',
    sourceTag: 'Lecture 2 · PMBOK® 8th Ed. (Sec. 3) · Course Outline SDGs',
    guidelineTag: 'Key Learning · Power Skills',
    estMinutes: 1.6,
    accentHex: '#60A5FA',
    speakerNotes: [
      'Click through the 6 PMBOK 8th Ed. Principles grouped by Proactive, Ownership, and Value-Driven mindsets.',
      'Note Principle 5 (Integrate Sustainability) aligns with the official Course Outline SDGs: 4, 8, 9, 11, 12, 13, and 17.',
      'Connect Accountable Leadership & Empowered Culture to real workplace EQ and team autonomy.',
    ],
    transitionHook: 'Principles set our mindset—now Speaker 2 shows the 7 Performance Domains where we put them into action.',
  },
  {
    index: 4,
    code: '2.1',
    actId: 2,
    title: 'PMBOK 8th Edition Architecture',
    shortTitle: 'PMBOK 8 Bridge',
    headline: 'Five Focus Areas meet Seven Performance Domains across 40 processes.',
    sourceTag: 'Lecture 3 · PMBOK® 8th Ed. (Sec. 2) · Course Outline',
    guidelineTag: 'Key Learning',
    estMinutes: 1.5,
    accentHex: '#38BDF8',
    speakerNotes: [
      'Explain the structural bridge in PMBOK 8th Edition (Nov 2025): 5 Focus Areas (Initiating, Planning, Executing, M&C, Closing) intersect 7 Performance Domains.',
      'Emphasize that the 40 processes are non-prescriptive—tailored to project context rather than applied blindly.',
      'Point out accurately that Procurement sits under Governance (Plan Sourcing Strategy) and Appendix X4 rather than as a standalone domain.',
    ],
  },
  {
    index: 5,
    code: '2.2',
    actId: 2,
    title: '7 Interconnected Performance Domains',
    shortTitle: '7 Domains Hub',
    headline: 'Every domain decision sends a ripple across the entire project.',
    sourceTag: 'Lecture 3 · PMBOK® 8th Ed. (Sec. 2)',
    guidelineTag: 'Key Learning · Critical Thinking',
    estMinutes: 1.7,
    accentHex: '#38BDF8',
    speakerNotes: [
      'Click 2–3 nodes on the radial hub (e.g., Scope, Schedule, Finance) to show exact key areas and process counts.',
      'Demonstrate the Lecture 3 ripple example: adding a new feature immediately impacts Scope → Schedule → Finance → Resources → Risk.',
      'Reinforce why cross-domain integration is core to CLO 3.',
    ],
  },
  {
    index: 6,
    code: '2.3',
    actId: 2,
    title: 'Governance & Stakeholder Alignment',
    shortTitle: 'Governance & Stakeholders',
    headline: 'Clear authority and aligned stakeholders turn strategy into action.',
    sourceTag: 'Lecture 3 · Case Study 1 (Smart Citizen)',
    guidelineTag: 'Evidence · Practical Application',
    estMinutes: 1.7,
    accentHex: '#38BDF8',
    speakerNotes: [
      'Highlight the 6 Governance pillars from Lecture 3: Decision Authority, Accountability, Oversight, Escalation, Change Approval, and Strategic Alignment.',
      'Walk through the Case Study 1 Stakeholder Matrix showing 5 distinct groups—Citizens, Government Departments, Tech Vendors, Regulators, and Internal Staff—with competing expectations.',
    ],
    transitionHook: 'With governance in place, Speaker 3 dives into the first two execution domains: Scope and Quality.',
  },
  {
    index: 7,
    code: '3.1',
    actId: 3,
    title: 'Scope Management & Scope Creep',
    shortTitle: 'Scope Control',
    headline: 'Deliver the right work—and protect baselines from silent expansion.',
    sourceTag: 'Lectures 4–5 · PMBOK® 8th Ed. (Scope Domain)',
    guidelineTag: 'Key Learning',
    estMinutes: 1.6,
    accentHex: '#34D399',
    speakerNotes: [
      'Trace the 6 Scope processes: Plan Scope → Elicit Requirements → Define Scope → Develop Scope Structure → Monitor & Control → Validate Scope.',
      'Contrast Predictive (WBS + Scope Baseline + Formal Change Control) vs Agile (Dynamic Backlog + Definition of Done).',
      'Clarify Scope Creep (uncontrolled external expansion) vs Gold Plating (unrequested team additions)—tested in Week 6 Quiz Q13.',
    ],
  },
  {
    index: 8,
    code: '3.2',
    actId: 3,
    title: 'Quality Management & Cost of Quality',
    shortTitle: 'Quality & 7 Tools',
    headline: 'Prevention costs far less than escaped defects.',
    sourceTag: 'Lecture 5 · Cost of Quality & 7 Basic QC Tools',
    guidelineTag: 'Key Learning · Practical Application',
    estMinutes: 1.7,
    accentHex: '#34D399',
    speakerNotes: [
      'Compare Cost of Conformance (Prevention + Appraisal) vs Cost of Nonconformance (Internal + External Failure).',
      'Cite the real recall figures from Lecture 5 slides: Takata $40B, VW $18.3B, Merck Vioxx $8.9B, Samsung Note 7 $5.3B, GM $4.1B, Toyota $3.2B.',
      'Click through the 7 Basic Quality Control Tools grid to show how teams diagnose defects objectively in real operations.',
    ],
  },
  {
    index: 9,
    code: '3.3',
    actId: 3,
    title: 'Week 6 Case & Quiz Application',
    shortTitle: 'School SMS Case',
    headline: 'Never trade quality or governance away under deadline pressure.',
    sourceTag: 'Week 6 Group Case Study · Week 6 Quiz (Q5, Q6, Q13–Q15)',
    guidelineTag: 'Evidence of Learning',
    estMinutes: 1.8,
    accentHex: '#34D399',
    speakerNotes: [
      'Frame the 5-campus private school network rollout: 6-month timeline, PKR 15M budget, Month-2 simultaneous pressures.',
      'Explain our reasoning behind rejecting “launch & fix later” on the report-card defect and logging the Transport Module via formal Change Control.',
      'Connect directly to Week 6 Quiz Q5, Q6, Q13–Q15—and highlight the real-world parallel: never cut QA or user training to hit an executive launch date.',
    ],
    transitionHook: 'Controlling scope and quality protects what we build—Speaker 4 shows how we schedule and finance it.',
  },
  {
    index: 10,
    code: '4.1',
    actId: 4,
    title: 'Project Schedule Management',
    shortTitle: 'Schedule & CPM',
    headline: 'Schedules balance dependencies, resource reality, and compression risk.',
    sourceTag: 'Lecture 6 · PMBOK® 8th Ed. (Schedule Domain)',
    guidelineTag: 'Key Learning · Practical Application',
    estMinutes: 1.7,
    accentHex: '#FBBF24',
    speakerNotes: [
      'Note Lecture 6 covers Project Schedule Management (Plan → Define & Sequence → Estimate Durations → Develop Schedule → Monitor & Control).',
      'Toggle through the interactive Schedule Tools: Critical Path Method (CPM), Resource Leveling vs Smoothing, and Compression (Crashing = adds cost vs Fast Tracking = adds rework risk).',
    ],
  },
  {
    index: 11,
    code: '4.2',
    actId: 4,
    title: 'Finance Management & Estimating',
    shortTitle: 'Finance & EVM',
    headline: 'Estimate ranges tighten as knowledge grows—EVM shows truth mid-flight.',
    sourceTag: 'Lecture 7 · PMBOK® 8th Ed. (Finance Domain · Table 5-1)',
    guidelineTag: 'Evidence of Learning (EVM Exercise)',
    estMinutes: 1.7,
    accentHex: '#FBBF24',
    speakerNotes: [
      'Walk the 4 Finance processes: Plan Financial Mgmt → Estimate Costs → Develop Budget → Monitor & Control Finances.',
      'Point out the accuracy funnel: ROM (−25% to +75%) → Budget (−10% to +25%) → Definitive (−5% to +10%), plus Analogous, Parametric, and Bottom-Up methods.',
      'Walk through the exact Lecture 7 EVM exercise: EV=90, PV=130, AC=170, BAC=150 → CV=−80, SV=−40, CPI=0.53, SPI=0.69, EAC=283.3.',
    ],
  },
  {
    index: 12,
    code: '4.3',
    actId: 4,
    title: 'Advance Case: 8-Campus University ERP',
    shortTitle: 'University ERP Case',
    headline: 'PKR 38M Month-6 exposure wipes out the entire contingency reserve.',
    sourceTag: 'Advance Group Case Study (1).pdf · Exact Case Numbers',
    guidelineTag: 'Evidence · Practical Application',
    estMinutes: 1.8,
    accentHex: '#FBBF24',
    speakerNotes: [
      'Present exact case constraints: 8 campuses, ~45,000 students, 3,500 employees, 20-month target deadline (missing triggers +6-month delay), PKR 460M ceiling.',
      'Explain our reasoning behind NOT spending 100% of Contingency (PKR 38M) at Month 6 and protecting Management Reserve (PKR 42M) via Governance.',
      'Connect to real-world IT/ERP rollouts where FX volatility, legacy migration, and scope claims hit mid-project.',
    ],
    transitionHook: 'Those financial and schedule pressures—like currency swings and vendor delays—lead directly into Speaker 5’s domain: Risk, Lessons Learned, and Power Skills.',
  },
  {
    index: 13,
    code: '5.1',
    actId: 5,
    title: 'Risk Classification & Risk vs. Issue',
    shortTitle: 'Risk vs Issue',
    headline: 'Risks are future uncertainties; issues are today’s realities.',
    sourceTag: 'Lectures 8–9 · PMBOK® 8th Ed. (Risk Domain · Fig. 2-46)',
    guidelineTag: 'Key Learning',
    estMinutes: 1.3,
    accentHex: '#FB7185',
    speakerNotes: [
      'Click each quadrant of the 2×2 Risk Classification matrix: Known-Known (Facts), Known-Unknown (Classic Risk), Unknown-Known (Hidden Fact), Unknown-Unknown (Emergent/Black Swan).',
      'Highlight the core distinction: Risk Register tracks future uncertainty (threats + opportunities); Issue Log tracks events that have already happened.',
      'Explain Risk Appetite vs Risk Threshold briefly.',
    ],
  },
  {
    index: 14,
    code: '5.2',
    actId: 5,
    title: 'Risk Processes & Response Playbook',
    shortTitle: 'Responses & Resilience',
    headline: 'Proactive responses and resilience protect outcomes when shocks hit.',
    sourceTag: 'Lectures 8–9 · Advance Group Case Risks',
    guidelineTag: 'Evidence · Practical Application',
    estMinutes: 1.3,
    accentHex: '#FB7185',
    speakerNotes: [
      'Trace the 6 Risk processes: Plan → Identify → Analyze (Qualitative & Quantitative) → Plan Responses → Implement → Monitor.',
      'Compare Threat responses (Escalate, Avoid, Transfer, Mitigate, Accept) side-by-side with Opportunity responses (Escalate, Exploit, Share, Enhance, Accept).',
      'Connect resilience directly to Advance Case risks: legacy data quality, vendor integration delays, cybersecurity, and campus-head resistance.',
    ],
  },
  {
    index: 15,
    code: '5.3',
    actId: 5,
    title: 'Challenges, Lessons & Power Skills',
    shortTitle: 'Challenges & Power Skills',
    headline: 'Technical tools deliver outputs; reflection and power skills align people.',
    sourceTag: 'Group Reflection · Course Guidelines Sec. 2.4 & Sec. 3',
    guidelineTag: 'Challenges · Power Skills',
    estMinutes: 1.5,
    accentHex: '#FB7185',
    speakerNotes: [
      'Walk through 4 honest challenges our group faced across the term (Program vs Portfolio debate, ERP PKR 38M trade-offs, SMS “launch & fix later” tension, and syncing L1–L9 vs outline sequence).',
      'Highlight how we practiced the 6 observed Power Skills: Communication, Teamwork, Emotional Intelligence (EQ), Leadership, Critical Thinking, and Adaptability/Conflict Management.',
      'Emphasize the professor’s closing reminder: PM is equally about managing people, building relationships, and making value-driven decisions.',
    ],
  },
  {
    index: 16,
    code: '5.4',
    actId: 5,
    title: 'Future Application: 3 Practices Each',
    shortTitle: 'Future Commitments',
    headline: 'Five teammates, fifteen habits we are taking into real-world delivery.',
    sourceTag: 'Individual Action Commitments · Course Guidelines Sec. 2.5',
    guidelineTag: 'Future Application (3/Member)',
    estMinutes: 1.3,
    accentHex: '#FB7185',
    speakerNotes: [
      'Have each speaker briefly voice one standout habit from their own 3 commitments—proving collective ownership and individual readiness.',
      'Tip: Click any card’s edit button before presenting to personalize each teammate’s exact 3 practices (saved locally in the browser).',
    ],
  },
  {
    index: 17,
    code: '5.5',
    actId: 5,
    title: 'Course Integration, CLOs/SDGs & Q&A',
    shortTitle: 'CLOs, SDGs & Q&A',
    headline: 'Nine lectures, one integrated system—every member ready for Q&A.',
    sourceTag: 'MP7102 Course Outline · CLOs 1–6 · SDGs 4–17',
    guidelineTag: 'Integration · Q&A Readiness',
    estMinutes: 1.4,
    accentHex: '#FB7185',
    speakerNotes: [
      'Summarize how Lectures 1–9 fulfill CLOs 1, 3, 4, and 5 and support UN SDGs 4, 8, 9, 11, 12, 13, and 17.',
      'Explicitly note that Procurement (CLO 2), Resource/Team deep dives, Communication, Stakeholder Execution, and Closure (CLO 6) continue in Part 2 of the course.',
      'Invite questions from Sir Aziz Ahmed Channa and classmates—each of the 5 Q&A cards corresponds to a distinct team member’s area.',
    ],
  },
];

export interface DomainHubItem {
  id: DomainId;
  name: string;
  processCount: number;
  lectureRef: string;
  accent: string;
  tagline: string;
  keyAreas: string[];
  rippleText: string;
  linkedDomains: DomainId[];
}

export const PERFORMANCE_DOMAINS: DomainHubItem[] = [
  {
    id: 'governance',
    name: 'Governance',
    processCount: 9,
    lectureRef: 'Lecture 3 · +App. X4 Sourcing',
    accent: '#38BDF8',
    tagline: 'Direction, oversight, sourcing strategy, QA & change control',
    keyAreas: ['Decision Authority', 'Plan Sourcing Strategy', 'Manage Quality Assurance', 'Integrated Change Control', 'Close Project or Phase'],
    rippleText: 'Governance gates every change request—balancing Scope, Schedule, Finance, Risk & Stakeholder value before approving baseline shifts.',
    linkedDomains: ['scope', 'finance', 'risk', 'stakeholders'],
  },
  {
    id: 'scope',
    name: 'Scope',
    processCount: 6,
    lectureRef: 'Lectures 4–5',
    accent: '#60A5FA',
    tagline: 'Defining, structuring, controlling & validating deliverables',
    keyAreas: ['Elicit Requirements', 'Define Scope & Exclusions', 'WBS / Product Backlog', 'Prevent Scope Creep', 'Validate Scope'],
    rippleText: 'Adding a new feature immediately expands Scope → extends Schedule → raises Finance cost → needs Resources → adds Risk.',
    linkedDomains: ['schedule', 'finance', 'resources', 'risk', 'governance'],
  },
  {
    id: 'schedule',
    name: 'Schedule',
    processCount: 3,
    lectureRef: 'Lecture 6',
    accent: '#2DD4BF',
    tagline: 'Sequencing, estimating, critical path & timeline control',
    keyAreas: ['Activity Sequencing (PDM)', 'Critical Path Method (CPM)', 'Duration Estimating', 'Crashing vs Fast Tracking', 'Schedule Variance'],
    rippleText: 'Compressing Schedule via Crashing increases Finance cost; Fast Tracking overlaps work and increases Risk & rework.',
    linkedDomains: ['finance', 'risk', 'resources', 'scope'],
  },
  {
    id: 'finance',
    name: 'Finance',
    processCount: 4,
    lectureRef: 'Lecture 7',
    accent: '#FBBF24',
    tagline: 'Estimating costs, baselines, reserves & EVM forecasting',
    keyAreas: ['ROM / Budget / Definitive', 'Contingency vs Mgmt Reserve', 'Cost Baseline Integrity', 'EVM (CPI, SPI, EAC)', 'Funding Ceilings'],
    rippleText: 'When FX swings or vendor claims exhaust Contingency, Finance forces Scope trade-offs, Schedule phasing, or Governance escalation.',
    linkedDomains: ['governance', 'scope', 'schedule', 'risk'],
  },
  {
    id: 'stakeholders',
    name: 'Stakeholders',
    processCount: 7,
    lectureRef: 'Lecture 3 · Case Study 1',
    accent: '#A78BFA',
    tagline: 'Engagement, expectations & communications across groups',
    keyAreas: ['Identify Stakeholders', 'Engagement Assessment', 'Communications Planning', 'Expectation Alignment', 'Feedback Loops'],
    rippleText: 'Misaligned Stakeholders trigger late Scope requests, adoption resistance, and Schedule delays during UAT and rollout.',
    linkedDomains: ['scope', 'governance', 'risk', 'schedule'],
  },
  {
    id: 'resources',
    name: 'Resources',
    processCount: 5,
    lectureRef: 'Lecture 3 · Part 2 Deep Dive',
    accent: '#34D399',
    tagline: 'People, equipment, materials & shared capacity balancing',
    keyAreas: ['Resource Estimation', 'Team Acquisition', 'Shared Specialist Conflicts', 'Leveling vs Smoothing', 'Utilization Monitoring'],
    rippleText: 'Overloaded shared IT or campus specialists stall Schedule progress, erode Quality, and require Governance prioritization.',
    linkedDomains: ['schedule', 'scope', 'risk', 'finance'],
  },
  {
    id: 'risk',
    name: 'Risk',
    processCount: 6,
    lectureRef: 'Lectures 8–9',
    accent: '#FB7185',
    tagline: 'Uncertainty, threats, opportunities & resilient buffers',
    keyAreas: ['Known vs Unknown Matrix', 'Risk Register vs Issue Log', 'Qualitative & Quantitative', 'Threat & Opp. Responses', 'Project Resilience'],
    rippleText: 'Unmitigated Risks turn into Issues—draining Finance reserves, pushing Schedule past milestones, and harming Stakeholder trust.',
    linkedDomains: ['finance', 'schedule', 'scope', 'governance', 'stakeholders'],
  },
];

export const VALUE_DELIVERY_TABLE = [
  {
    dimension: 'Focus',
    project: 'Temporary, unique output or result',
    program: 'Related projects managed together for benefits',
    portfolio: 'Projects/programs aligned to strategic objectives',
    operations: 'Ongoing, repetitive business activities',
  },
  {
    dimension: 'Timeframe',
    project: 'Definite start and end',
    program: 'Multi-year; spans interdependent projects',
    portfolio: 'Continuous strategic cycle',
    operations: 'Indefinite / permanent',
  },
  {
    dimension: 'Change Posture',
    project: 'Expects change; controlled via governance',
    program: 'Adapts benefits realization across components',
    portfolio: 'Continuously reprioritizes investments',
    operations: 'Minimizes variance; optimizes efficiency',
  },
  {
    dimension: 'Smart Citizen Ex.',
    project: 'Single Citizen Mobile App release',
    program: '3-Year Smart Citizen Ecosystem (12 components)',
    portfolio: 'National Digital Transformation investments',
    operations: 'Daily IT helpdesk & server maintenance',
  },
];

export const PRINCIPLES_LIST = [
  { num: 1, name: 'Adopt a Holistic View', group: 'Proactive', desc: 'See the project as an interconnected system—every decision ripples across domains.', accent: '#60A5FA' },
  { num: 2, name: 'Focus on Value', group: 'Value-Driven', desc: 'Measure outcomes and benefits achieved, not just tasks checked off.', accent: '#38BDF8' },
  { num: 3, name: 'Embed Quality', group: 'Proactive', desc: 'Build quality into processes & deliverables from the start—don’t rely on late inspection.', accent: '#34D399' },
  { num: 4, name: 'Be an Accountable Leader', group: 'Ownership', desc: 'Lead with integrity, clarity, trust, and ownership of decisions and outcomes.', accent: '#A78BFA' },
  { num: 5, name: 'Integrate Sustainability', group: 'Value-Driven', desc: 'Consider environmental, social & economic impact (SDGs 4, 8, 9, 11, 12, 13, 17).', accent: '#2DD4BF' },
  { num: 6, name: 'Build an Empowered Culture', group: 'Ownership', desc: 'Foster psychological safety, delegated authority, and shared responsibility.', accent: '#FBBF24' },
];

export const QC_TOOLS = [
  { name: 'Check Sheet', role: 'Data Collection', desc: 'Structured tally form tracking defect types & frequency (e.g., 99 weekly defects in Lecture 5).' },
  { name: 'Pareto Chart', role: '80/20 Priority', desc: 'Ranks defects from highest to lowest frequency to target the vital few causes first.' },
  { name: 'Cause-Effect (Fishbone)', role: 'Root Cause', desc: 'Maps branches (Methods, Materials, Machinery, Manpower, Measurement, Mother Nature).' },
  { name: 'Histogram', role: 'Distribution', desc: 'Displays how frequently defect ranges occur across a process.' },
  { name: 'Scatter Diagram', role: 'Correlation', desc: 'Plots two variables (e.g., shift hours vs accidents) to spot relationships.' },
  { name: 'Flowchart', role: 'Process Map', desc: 'Visualizes sequence, decision gates, and rework loops to find bottlenecks.' },
  { name: 'Control Chart', role: 'Stability (±3σ)', desc: 'Tracks common vs special cause variance over time; flags Rule of 7 runs.' },
];

export const ERP_CASE_BUDGET = [
  { label: 'Direct Costs', value: 380, pct: 82.6, color: '#38BDF8', note: 'ERP 235M · Infra 48M · APIs 28M · Migration 18M · Cyber 16M · QA 10M · Training 8M · PMO 7M · Logistics 10M' },
  { label: 'Contingency Reserve (10%)', value: 38, pct: 8.3, color: '#FBBF24', note: 'Inside Cost Baseline · Covers known-unknown risks' },
  { label: 'Management Reserve', value: 42, pct: 9.1, color: '#FB7185', note: 'Outside Cost Baseline · Executive approval for unknown-unknowns' },
];

export const ERP_MONTH6_EXPOSURE = [
  { item: 'Vendor Extra Integration', amount: 18 },
  { item: 'FX Swing (Imported Infra)', amount: 12 },
  { item: 'Data Migration Specialists', amount: 8 },
];

export const PROFESSOR_QA_CARDS = [
  {
    q: 'Why isn’t Procurement shown as one of the 7 Performance Domains in your deck?',
    a: 'Under PMBOK® Guide 8th Edition (Nov 2025), Procurement was consolidated—sourcing strategy sits inside Governance ("Plan Sourcing Strategy"), while procurement execution and contracts live in Appendix X4. In the MP7102 outline, Procurement is also covered as a dedicated deep dive in Weeks 5–6 (Part 2).',
    ref: 'PMBOK® 8th Ed. (Sec. 2 & App. X4) · Lecture 3',
    owner: 'Act 2 Lead',
  },
  {
    q: 'In the University ERP case, Month-6 pressures total PKR 38M—why not just spend the entire PKR 38M Contingency Reserve immediately?',
    a: 'Spending 100% of Contingency at Month 6 leaves zero known-risk buffer for the remaining 14 months—including testing, UAT, and cutover. The PM must first challenge/negotiate the +18M vendor scope claim, mitigate FX exposure, stage data migration, and only request Management Reserve (PKR 42M) through formal Governance escalation for true unknown-unknowns.',
    ref: 'Lecture 7 (Reserves) · Advance Group Case Study',
    owner: 'Act 4 Lead',
  },
  {
    q: 'Why did the School SMS case vendor say “launch & fix later,” and why must the PM reject that?',
    a: 'A report card omitting exam marks fails agreed acceptance criteria and creates an External Failure cost (lost trust, complaints, rework). Under Lecture 5 Cost of Quality and Week 6 Quiz Q5/Q14, defects affecting core requirements must be transparently reported, assessed, and repaired before go-live—not hidden behind launch pressure.',
    ref: 'Lecture 5 · Week 6 Case Study & Quiz Q5/Q14',
    owner: 'Act 3 Lead',
  },
  {
    q: 'How does the 23-month Critical Path in the University ERP case affect the 20-month target deadline?',
    a: 'Missing the next academic cycle triggers a 6-month delay. Rather than silently cutting QA/testing, the PM evaluates controlled compression: targeted Fast Tracking (overlapping compatible prep work, accepting higher rework risk), selective Crashing on short high-leverage tasks, or careful phasing of post-cutover stabilization (Task O) outside the core go-live gate.',
    ref: 'Lecture 6 (CPM & Compression) · Advance Group Case Study',
    owner: 'Act 4 Lead',
  },
  {
    q: 'How do Power Skills and Emotional Intelligence matter alongside technical tools like CPM and EVM?',
    a: 'CPM and EVM expose schedule or cost trouble, but they cannot resolve teacher resistance in the School SMS case or campus-head skepticism in the University ERP rollout. Communication, EQ, active listening, and accountable leadership turn data into aligned action—preventing conflict from stalling value delivery.',
    ref: 'Course Guidelines Sec. 3 & 5 · Lecture 2 (Principles 4 & 6)',
    owner: 'Act 1 & Act 5',
  },
];

export const OFFICIAL_SDGS_SHORT = [
  { num: 4, title: 'Quality Education', note: 'PM capability & training' },
  { num: 8, title: 'Decent Work & Growth', note: 'Productive teams & resources' },
  { num: 9, title: 'Industry & Innovation', note: 'Resilient digital systems' },
  { num: 11, title: 'Sustainable Cities', note: 'Citizen & campus ecosystems' },
  { num: 12, title: 'Responsible Consumption', note: 'Waste & lifecycle efficiency' },
  { num: 13, title: 'Climate Action', note: 'Risk & environmental shocks' },
  { num: 17, title: 'Partnerships', note: 'Multi-stakeholder alignment' },
];

export const CLO_ALIGNMENT = [
  { code: 'CLO 1', status: 'Covered (L4–L5, L8–L9)', summary: 'Define & apply quality standards/processes, and identify & assess project risks and uncertainties.' },
  { code: 'CLO 2', status: 'Part 2 (Outline W5–W6)', summary: 'Evaluate outsourcing & external resource procurement (Governance sourcing strategy introduced in L3).' },
  { code: 'CLO 3', status: 'Covered (L1–L9)', summary: 'Apply PM practices to plan, execute, monitor & control projects across the full life cycle.' },
  { code: 'CLO 4', status: 'Covered (L6–L7, ERP Case)', summary: 'Measure & evaluate performance against scope, schedule & budget (EVM, CPM) with corrective action.' },
  { code: 'CLO 5', status: 'Covered (L3–L5, SMS Case)', summary: 'Apply quality practices supporting outcomes that meet requirements and stakeholder expectations.' },
  { code: 'CLO 6', status: 'Part 2 (Outline W12–W15)', summary: 'Formal project closure, deliverable acceptance, transition of outputs & lessons learned.' },
];

export interface ChallengeLesson {
  id: string;
  challenge: string;
  lesson: string;
  differently: string;
  accent: string;
}

export const CHALLENGES_LESSONS: ChallengeLesson[] = [
  {
    id: 'framing',
    challenge: 'Debating whether Smart Citizen was a Project, Program, or Portfolio',
    lesson: 'Labeling matters less than structuring multi-year interdependencies and value chains.',
    differently: 'Map Outputs → Outcomes → Benefits → Value first before picking governance layers.',
    accent: '#60A5FA',
  },
  {
    id: 'constraints',
    challenge: 'Resolving the ERP PKR 38M crisis without violating the PKR 460M cap',
    lesson: 'Burning 100% of Contingency at Month 6 leaves zero buffer for testing and cutover.',
    differently: 'Run FX hedging, challenge scope claims, and gate Management Reserve early.',
    accent: '#FBBF24',
  },
  {
    id: 'quality',
    challenge: 'Pressure to accept “launch & fix later” in the 5-Campus School SMS case',
    lesson: 'Escaped defects destroy stakeholder trust and cost far more than prevention.',
    differently: 'Define non-negotiable acceptance criteria and protect UAT/training upfront.',
    accent: '#34D399',
  },
  {
    id: 'sequence',
    challenge: 'Reconciling outline order vs actual Lectures 1–9 (incl. L6 cover typo)',
    lesson: 'Real projects contain ambiguous documentation; teams must verify primary content.',
    differently: 'Audit source artifacts early and build a single shared team glossary.',
    accent: '#FB7185',
  },
];

export interface PowerSkillItem {
  name: string;
  evidence: string;
  accent: string;
}

export const POWER_SKILLS: PowerSkillItem[] = [
  {
    name: 'Communication',
    evidence: 'Clear 5-Act narrative, scannable visuals, smooth speaker handoffs, and Q&A readiness.',
    accent: '#38BDF8',
  },
  {
    name: 'Teamwork & Collaboration',
    evidence: 'Every member owns an Act, contributes case reasoning, and shares deck preparation.',
    accent: '#60A5FA',
  },
  {
    name: 'Emotional Intelligence (EQ)',
    evidence: 'Active listening during case debates, respect for competing views, and empathy for end users.',
    accent: '#A78BFA',
  },
  {
    name: 'Leadership & Initiative',
    evidence: 'Accountable ownership of deliverables, peer support, and proactive problem escalation.',
    accent: '#34D399',
  },
  {
    name: 'Critical Thinking & Problem-Solving',
    evidence: 'Backed every case decision with evidence (EVM, CPM, Cost of Quality, Reserve rules).',
    accent: '#FBBF24',
  },
  {
    name: 'Adaptability & Conflict Management',
    evidence: 'Resolved Program vs Portfolio & compression disagreements constructively with feedback.',
    accent: '#FB7185',
  },
];

export const DEFAULT_MEMBER_PRACTICES: Record<number, [string, string, string]> = {
  1: [
    'Frame work via Outcomes & Value—not just task checklists (Case Study 1).',
    'Tailor Hybrid vs Agile vs Predictive cycles to requirement uncertainty.',
    'Anchor tough judgment calls in the 6 PM Principles & SDG sustainability lens.',
  ],
  2: [
    'Map cross-domain ripple effects before approving any change request.',
    'Clarify decision authority, accountability, and escalation paths on Day 1.',
    'Engage competing stakeholder groups early with tailored communication.',
  ],
  3: [
    'Protect Scope Baselines from silent creep and gold plating using DoD/CCB.',
    'Invest in Cost of Conformance & QC tools—reject “launch & fix later.”',
    'Treat user training and root-cause analysis as non-negotiable quality gates.',
  ],
  4: [
    'Separate Contingency (known-unknowns) from Management Reserve (unknown-unknowns).',
    'Track real mid-flight performance with EVM (CPI, SPI, EAC) instead of optimism.',
    'Compress Critical Path carefully via selective Crashing/Fast Tracking—never cut QA.',
  ],
  5: [
    'Separate Risk Register (future uncertainty) from Issue Log (current reality).',
    'Plan proactive Threat AND Opportunity responses with measurable thresholds.',
    'Lead with EQ, active listening, and transparent escalation when conflicts arise.',
  ],
};
