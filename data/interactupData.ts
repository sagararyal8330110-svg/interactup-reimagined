/**
 * @file data/interactupData.ts
 * @description Strongly typed dataset and domain logic for the reimagined InteractUp ecosystem.
 * Decoupling real organizational data into this module allows InteractUp's leadership team
 * to update cohorts, chapters, summits, and partnership tiers without modifying UI components.
 */

// ============================================================================
// 1. STAKEHOLDER AUDIENCE LENS TYPES & DATA
// ============================================================================

export type AudienceId = 'students' | 'colleges' | 'brands' | 'communities';

export interface AudienceMetric {
  value: string;
  label: string;
  detail: string;
}

export interface AudiencePillar {
  title: string;
  description: string;
  tag: string;
}

export interface AudienceLensConfig {
  id: AudienceId;
  label: string;
  shortLabel: string;
  eyebrow: string;
  headline: string;
  accentWord: string;
  subheadline: string;
  primaryCta: {
    label: string;
    targetId: string;
  };
  secondaryCta: {
    label: string;
    targetId: string;
  };
  metrics: AudienceMetric[];
  pillars: AudiencePillar[];
}

export const AUDIENCE_LENSES: Record<AudienceId, AudienceLensConfig> = {
  students: {
    id: 'students',
    label: 'Students & Young Professionals',
    shortLabel: 'Students',
    eyebrow: 'PAN-INDIA YOUTH LEADERSHIP ECOSYSTEM • 100% FREE ACCESS',
    headline: 'Conquer Stage Fear. Lead National',
    accentWord: 'Stages.',
    subheadline:
      'Step out of passive classrooms into weekly impromptu debates, small-group fluency cohorts with Mrs. Shweta Shukla, corporate casing sprints, and zero-ego peer circles across 45+ premier campuses.',
    primaryCta: {
      label: 'Build My 4-Week Roadmap',
      targetId: 'pathway-explorer',
    },
    secondaryCta: {
      label: 'Explore Active Competitions',
      targetId: 'summits-hub',
    },
    metrics: [
      { value: '5,000+', label: 'Active Student Builders', detail: 'Undergrads, MBAs, CAs & young pros' },
      { value: '98%', label: 'Stage Anxiety Reduction', detail: 'Reported within first 3 cohorts' },
      { value: '120+', label: 'National Showcases', detail: 'Impromptu, JAM & parliamentary formats' },
      { value: '400+', label: 'Business Cases Solved', detail: 'Peer-reviewed consulting & strategy sprints' },
    ],
    pillars: [
      {
        tag: 'STAGE MASTERY',
        title: 'Fearless Impromptu Expression',
        description:
          'Ditch memorized scripts. Practice 2-minute spontaneous table topics, Turncoat clashes, and JAM 2.0 battles in supportive 4-person coaching batches.',
      },
      {
        tag: 'CAREER EDGE',
        title: 'Corporate Casing & Mind Nutrients',
        description:
          'Master unstructured group discussions, valuation frameworks, and interview storytelling alongside mentors from Bain & Company, Paytm, and Volvo India.',
      },
      {
        tag: 'STREAK CREDENTIALS',
        title: 'Loss-Protected Streak Ladder',
        description:
          'Earn verified Bronze, Silver, and Gold achievement certificates for your LinkedIn profile—losing a round pauses your streak without resetting your rank.',
      },
    ],
  },
  colleges: {
    id: 'colleges',
    label: 'Colleges & Educational Institutions',
    shortLabel: 'Colleges',
    eyebrow: 'INSTITUTIONAL CHAPTERS & UNIVERSITY IMMERSION',
    headline: 'Bring India’s Premier Leadership Network to Your',
    accentWord: 'Campus.',
    subheadline:
      'Partner with InteractUp to establish a high-impact campus chapter, host national debate championships, or enroll student cohorts in our New Delhi University Immersion Program.',
    primaryCta: {
      label: 'Simulate Campus Partnership',
      targetId: 'partnership-simulator',
    },
    secondaryCta: {
      label: 'Inspect 45+ Campus Network',
      targetId: 'campus-network',
    },
    metrics: [
      { value: '45+', label: 'Partner Institutions', detail: 'Tier-1 B-schools to regional universities' },
      { value: '850+', label: 'Tier-2 & Tier-3 Fellows', detail: 'Sponsored equal-expression cohorts' },
      { value: '1,200+', label: 'National Championship Delegates', detail: 'Inter-college debate & case representation' },
      { value: '100%', label: 'Student-Led Governance', detail: 'Structured faculty & core committee alignment' },
    ],
    pillars: [
      {
        tag: 'IMMERSION PEDAGOGY',
        title: 'University Immersion Program (New Delhi)',
        description:
          'Multi-day experiential learning combining market sprints, policy simulations, mind games, and cultural leadership immersion in the national capital.',
      },
      {
        tag: 'PLACEMENT READINESS',
        title: 'Pre-Placement Soft-Skill Acceleration',
        description:
          'Bridge the gap between academic theory and corporate hiring with structured GD clinics, mock press conferences, and peer CV diagnostics.',
      },
      {
        tag: 'INCLUSIVE ACCESS',
        title: 'Zero-Barrier Campus Onboarding',
        description:
          'Every student at your institution gets free access to national tournaments, wellness circles, and leadership election tracks.',
      },
    ],
  },
  brands: {
    id: 'brands',
    label: 'Companies, Brands & Partners',
    shortLabel: 'Brands & Partners',
    eyebrow: 'GEN-Z CAMPUS ACTIVATIONS & TALENT PIPELINES',
    headline: 'Co-Create Authentic Youth Impact Across 45+ Top',
    accentWord: 'Campuses.',
    subheadline:
      'Move beyond passive banner ads. Engage 5,000+ articulate, high-ownership student builders through sponsored case challenges, executive fireside conclaves, and national youth summits.',
    primaryCta: {
      label: 'Launch Campaign ROI Simulator',
      targetId: 'partnership-simulator',
    },
    secondaryCta: {
      label: 'View Corporate Leader Talks',
      targetId: 'summits-hub',
    },
    metrics: [
      { value: '5,000+', label: 'Verified Gen-Z Builders', detail: 'High-intent MBA, CA, Tech & Liberal Arts talent' },
      { value: '45+', label: 'Active Campus Chapters', detail: 'Pan-India metro and emerging city reach' },
      { value: '15,000+', label: 'Peer Network Touchpoints', detail: 'Organic high-trust student advocacy' },
      { value: '26+', label: 'Executive Conclaves', detail: 'Featuring leaders from Bain, Paytm & Volvo' },
    ],
    pillars: [
      {
        tag: 'PROBLEM SOLVING',
        title: 'Custom Brand Case Challenges',
        description:
          'Deploy real product, marketing, or GTM problem statements to agile 3-member student teams and receive structured pitch decks plus top-performer shortlists.',
      },
      {
        tag: 'EMPLOYER BRANDING',
        title: 'Fireside & Decision Room Juries',
        description:
          'Position your leadership team on national judging panels and intimate fireside dialogues with India’s sharpest emerging communicators.',
      },
      {
        tag: 'GLOBAL VISIBILITY',
        title: 'International Youth Summit Co-Hosting',
        description:
          'Align your brand with cross-border youth diplomacy connecting Indian innovators with international delegates from MENA and BRICS networks.',
      },
    ],
  },
  communities: {
    id: 'communities',
    label: 'Communities, Events & Entrepreneurs',
    shortLabel: 'Communities',
    eyebrow: 'STARTUP LAUNCHPAD • CONNECT CIRCLES • GLOBAL SUMMITS',
    headline: 'Build Ventures, Solve Cases & Connect Without',
    accentWord: 'Ego.',
    subheadline:
      'Whether you are validating an early-stage MVP, seeking a technical or CA co-founder, or looking for an authentic mental wellness circle, your table is ready.',
    primaryCta: {
      label: 'Find Your Perfect Circle',
      targetId: 'growth-studio',
    },
    secondaryCta: {
      label: 'Browse Upcoming Summits',
      targetId: 'summits-hub',
    },
    metrics: [
      { value: '14+', label: 'Active Community Verticals', detail: 'From Startup Launchpad to Weirdo Theatre' },
      { value: '2', label: 'Global Summit Bridges', detail: 'BRICS Conclave & International Youth Summit' },
      { value: '10–12', label: 'Curated Circle Size', detail: 'Intimate, zero-ego wellness & founder pods' },
      { value: '0 ₹', label: 'Community Membership Fee', detail: 'Built on pure peer ownership & contribution' },
    ],
    pillars: [
      {
        tag: 'VENTURE BUILDING',
        title: 'Startup Launchpad & Blueprint Syndicate',
        description:
          'Test early MVPs in safe weekend demo rooms and match with complementary CA, MBA, and engineering co-founders who share execution grit.',
      },
      {
        tag: 'MENTAL SANCTUARY',
        title: 'Connect Circle Wellness Mixers',
        description:
          'Combat academic burnout and placement stress in non-transactional peer circles where strangers become lifelong support systems.',
      },
      {
        tag: 'GLOBAL DIPLOMACY',
        title: 'International Youth Summit & Decision Room',
        description:
          'Debate policy, crisis simulations, and cross-border innovation alongside international youth delegates from Saudi Arabia, Egypt, and India.',
      },
    ],
  },
};

// ============================================================================
// 2. THREE.JS 3D YOUTH & CAMPUS NETWORK NODES
// ============================================================================

export interface NetworkHubNode {
  id: string;
  city: string;
  region: string;
  role: string;
  lat: number;
  lng: number;
  membersCount: string;
  chaptersCount: string;
  flagshipProgram: string;
  highlightMetric: string;
  isInternational?: boolean;
}

export const CAMPUS_NETWORK_HUBS: NetworkHubNode[] = [
  {
    id: 'delhi-hq',
    city: 'New Delhi NCR',
    region: 'National Flagship Hub • India',
    role: 'University Immersion & Policy Conclave HQ',
    lat: 28.6139,
    lng: 77.209,
    membersCount: '1,450+ Builders',
    chaptersCount: '14 Partner Colleges',
    flagshipProgram: 'University Immersion Program — New Delhi Edition',
    highlightMetric: 'Host of BRICS Youth Conclave & Decision Room Finals',
  },
  {
    id: 'bengaluru-hub',
    city: 'Bengaluru',
    region: 'South India Tech & MBA Hub • India',
    role: 'Startup Launchpad & Offline City Chapter',
    lat: 12.9716,
    lng: 77.5946,
    membersCount: '980+ Builders',
    chaptersCount: '9 Partner Colleges',
    flagshipProgram: 'Connect Circle City Chapter & StartUp-to-ScaleUp',
    highlightMetric: 'Monthly offline CA, MBA & Tech founder mixers',
  },
  {
    id: 'mumbai-hub',
    city: 'Mumbai',
    region: 'West India Finance & Corporate Hub • India',
    role: 'CA / CFA Elite & Corporate Casing Chapter',
    lat: 19.076,
    lng: 72.8777,
    membersCount: '820+ Builders',
    chaptersCount: '8 Partner Colleges',
    flagshipProgram: 'Corporate Leaders Fireside & Valuation Sprints',
    highlightMetric: '400+ collaborative business casing outlines solved',
  },
  {
    id: 'pune-hub',
    city: 'Pune',
    region: 'Youth Debate & Performing Arts Hub • India',
    role: 'Orator’s Arena & Weirdo Theatre Collective',
    lat: 18.5204,
    lng: 73.8567,
    membersCount: '610+ Builders',
    chaptersCount: '6 Partner Colleges',
    flagshipProgram: 'Turncoat Debate Challenge & Script-Reading Nights',
    highlightMetric: '98% stage anxiety reduction across 3-day sprints',
  },
  {
    id: 'hyderabad-hub',
    city: 'Hyderabad',
    region: 'Product & Engineering Chapter • India',
    role: 'Blueprint Syndicate & MVP Validation Pod',
    lat: 17.385,
    lng: 78.4867,
    membersCount: '540+ Builders',
    chaptersCount: '5 Partner Colleges',
    flagshipProgram: 'Mind Nutrients Weekly 10-Minute Micro-Teaching',
    highlightMetric: 'Cross-functional tech + MBA product teams',
  },
  {
    id: 'jaipur-fellowship',
    city: 'Jaipur & Tier-2/3 Network',
    region: 'Regional Inclusion Corridor • India',
    role: 'Equal Expression Fellowship & Fluency Batches',
    lat: 26.9124,
    lng: 75.7873,
    membersCount: '850+ Fellows',
    chaptersCount: '12+ Regional Campuses',
    flagshipProgram: 'Tier-2 & Tier-3 Equal Expression Fellowship',
    highlightMetric: '100% free fluency coaching for emerging-city students',
  },
  {
    id: 'cairo-bridge',
    city: 'Cairo',
    region: 'International Delegation • Egypt',
    role: 'International Youth Summit MENA Partner',
    lat: 30.0444,
    lng: 31.2357,
    membersCount: 'International Cohort',
    chaptersCount: 'Global Youth Bridge',
    flagshipProgram: 'International Youth Summit — Cross-Border Dialogue',
    highlightMetric: 'Active bilateral youth delegation onboarded',
    isInternational: true,
  },
  {
    id: 'riyadh-bridge',
    city: 'Riyadh',
    region: 'International Delegation • Saudi Arabia',
    role: 'Global Entrepreneurship & BRICS Youth Bridge',
    lat: 24.7136,
    lng: 46.6753,
    membersCount: 'International Cohort',
    chaptersCount: 'Global Youth Bridge',
    flagshipProgram: 'International Youth Summit & Youth Venture Exchange',
    highlightMetric: 'Cross-border student innovation & diplomacy track',
    isInternational: true,
  },
];

// ============================================================================
// 3. LEADERSHIP & OPPORTUNITY PATHWAY EXPLORER DATA
// ============================================================================

export type PathwayTrackId = 'speaking' | 'casing' | 'startup' | 'diplomacy';
export type CareerStageId = 'undergrad' | 'postgrad' | 'founder';

export interface PathwayWeekMilestone {
  week: string;
  title: string;
  interactupProgram: string;
  deliverable: string;
  streakBadge: string;
}

export interface PathwayTrackConfig {
  id: PathwayTrackId;
  title: string;
  shortTitle: string;
  tagline: string;
  mentorHighlight: string;
  roadmaps: Record<CareerStageId, PathwayWeekMilestone[]>;
}

export const CAREER_STAGES: { id: CareerStageId; label: string; subtitle: string }[] = [
  { id: 'undergrad', label: '1st / 2nd Year Undergrad', subtitle: 'Build core confidence & peer network' },
  { id: 'postgrad', label: 'Final Year / MBA / CA', subtitle: 'Sharpen executive presence & placements' },
  { id: 'founder', label: 'Early-Stage Founder / Builder', subtitle: 'Validate MVPs & pitch to partners' },
];

export const LEADERSHIP_PATHWAYS: Record<PathwayTrackId, PathwayTrackConfig> = {
  speaking: {
    id: 'speaking',
    title: 'Public Speaking & Stage Presence',
    shortTitle: 'Stage & Fluency',
    tagline: 'Eliminate hesitation and command any room in 28 days.',
    mentorHighlight: 'Guided by Mrs. Shweta Shukla’s 4-person fluency cohorts',
    roadmaps: {
      undergrad: [
        {
          week: 'Week 01',
          title: 'Zero-Pressure Icebreakers & JAM 2.0',
          interactupProgram: 'Connect Circle & JAM 2.0 Speaking Clash',
          deliverable: 'Deliver your first 60-second uninterrupted impromptu talk',
          streakBadge: 'Bronze 2 Unlocked',
        },
        {
          week: 'Week 02',
          title: '4-Person Fluency Diagnostic Sprint',
          interactupProgram: 'Mrs. Shweta Shukla’s Mon/Wed Fluency Batch',
          deliverable: 'Eliminate filler words and structure 2-minute arguments',
          streakBadge: 'Bronze 1 Unlocked',
        },
        {
          week: 'Week 03',
          title: 'Cognitive Agility & Turncoat Clash',
          interactupProgram: 'Turncoat Debate Challenge',
          deliverable: 'Switch stance mid-speech on a live policy/campus motion',
          streakBadge: 'Silver 2 Unlocked',
        },
        {
          week: 'Week 04',
          title: 'National Showcase Stage & LinkedIn Proof',
          interactupProgram: 'The Orator’s Arena Tournament',
          deliverable: 'Earn verified Streak Certificate & publish portfolio breakdown',
          streakBadge: 'Silver 1 Certified',
        },
      ],
      postgrad: [
        {
          week: 'Week 01',
          title: 'High-Stakes GD & Executive Framing',
          interactupProgram: 'Professionals Group (MBA / CA) Clinic',
          deliverable: 'Lead synthesis summaries in simulated placement GDs',
          streakBadge: 'Bronze 1 Unlocked',
        },
        {
          week: 'Week 02',
          title: 'Mock Press Cross-Examination',
          interactupProgram: 'Live Experience Mock Press Simulation',
          deliverable: 'Handle rapid-fire boardroom & media Q&A with composure',
          streakBadge: 'Silver 2 Unlocked',
        },
        {
          week: 'Week 03',
          title: 'C-Suite Storytelling & Imposter Reset',
          interactupProgram: 'Leader Talk Series (Bain & Volvo HR Insights)',
          deliverable: 'Craft a 90-second leadership narrative for final interviews',
          streakBadge: 'Silver 1 Unlocked',
        },
        {
          week: 'Week 04',
          title: 'Adjudicator & Cohort Mentor Debut',
          interactupProgram: 'Weekly Speaking Battle Panel',
          deliverable: 'Adjudicate junior rounds and claim Gold Streak badge',
          streakBadge: 'Gold 2 Certified',
        },
      ],
      founder: [
        {
          week: 'Week 01',
          title: '30-Second Hook & Problem Clarity',
          interactupProgram: 'Impromptu Debates & Stage Presence',
          deliverable: 'Distill your startup thesis into a razor-sharp 60s hook',
          streakBadge: 'Bronze 1 Unlocked',
        },
        {
          week: 'Week 02',
          title: 'Customer Discovery Storytelling',
          interactupProgram: 'Mrs. Shweta Shukla’s Fluency Cohort',
          deliverable: 'Present user pain points without jargon or slide dependency',
          streakBadge: 'Silver 2 Unlocked',
        },
        {
          week: 'Week 03',
          title: 'Hostile Q&A & Investor Defense',
          interactupProgram: 'Decision Room & Mock Press Arena',
          deliverable: 'Defend unit economics under 5 minutes of cross-questioning',
          streakBadge: 'Silver 1 Unlocked',
        },
        {
          week: 'Week 04',
          title: 'Weekend Venture Demo Showcase',
          interactupProgram: 'Startup Launchpad Pitch Stage',
          deliverable: 'Deliver full 5-minute investor & co-founder pitch live',
          streakBadge: 'Gold 1 Certified',
        },
      ],
    },
  },
  casing: {
    id: 'casing',
    title: 'Consulting, Casing & Corporate Edge',
    shortTitle: 'Casing & Strategy',
    tagline: 'Solve real business bottlenecks in collaborative 3-person pods.',
    mentorHighlight: 'Featuring frameworks from Bain & Company, Paytm & CA/CFA mentors',
    roadmaps: {
      undergrad: [
        {
          week: 'Week 01',
          title: 'First-Principles Problem Structuring',
          interactupProgram: 'Collaborative Soft Skills Casing Challenge',
          deliverable: 'Break down a market-entry prompt in a 3-student pod',
          streakBadge: 'Bronze 2 Unlocked',
        },
        {
          week: 'Week 02',
          title: '10-Minute Peer Micro-Teaching',
          interactupProgram: 'Mind Nutrients Weekly Batch (6–7 Builders)',
          deliverable: 'Research and teach one core business framework in 10 mins',
          streakBadge: 'Bronze 1 Unlocked',
        },
        {
          week: 'Week 03',
          title: 'Hustle & Go-To-Market Sprint',
          interactupProgram: 'Hustle & Market Masterclass',
          deliverable: 'Build a 1-page GTM and user-acquisition check sheet',
          streakBadge: 'Silver 2 Unlocked',
        },
        {
          week: 'Week 04',
          title: 'Live Case Defense & CV Diagnostics',
          interactupProgram: 'CV Review & Mock Interviews Clinic',
          deliverable: 'Present final slide deck & lock in resume bullet points',
          streakBadge: 'Silver 1 Certified',
        },
      ],
      postgrad: [
        {
          week: 'Week 01',
          title: 'Profitability & Valuation Deep-Dive',
          interactupProgram: 'CA & CFA Elite Masterclass',
          deliverable: 'Complete a live unit-economics & valuation teardown',
          streakBadge: 'Bronze 1 Unlocked',
        },
        {
          week: 'Week 02',
          title: 'Bain & Paytm Casing Blueprints',
          interactupProgram: 'Corporate Leaders Fireside & Casing Conclave',
          deliverable: 'Synthesize an executive recommendation memo in 45 minutes',
          streakBadge: 'Silver 2 Unlocked',
        },
        {
          week: 'Week 03',
          title: 'Decision Room Crisis Simulation',
          interactupProgram: 'InteractUp Decision Room R1 & R2',
          deliverable: 'Navigate multi-stakeholder trade-offs under live timer',
          streakBadge: 'Silver 1 Unlocked',
        },
        {
          week: 'Week 04',
          title: 'National Case Finals & Corporate Referral',
          interactupProgram: 'Professionals Group City Chapter',
          deliverable: 'Present to external industry jury & earn Gold credential',
          streakBadge: 'Gold 2 Certified',
        },
      ],
      founder: [
        {
          week: 'Week 01',
          title: 'Business Model Stress-Test',
          interactupProgram: 'Mind Nutrients Peer Network',
          deliverable: 'Audit pricing, CAC, and retention assumptions with CA peers',
          streakBadge: 'Bronze 1 Unlocked',
        },
        {
          week: 'Week 02',
          title: 'Crowdsourced Growth Case Sprint',
          interactupProgram: 'Collaborative Soft Skills Casing Challenge',
          deliverable: 'Have 3 student teams solve your real GTM bottleneck',
          streakBadge: 'Silver 2 Unlocked',
        },
        {
          week: 'Week 03',
          title: 'Operations & Scale-Up Playbook',
          interactupProgram: 'StartUp to ScaleUp: Satya Mehta Workshop',
          deliverable: 'Finalize 90-day operational milestone checklist',
          streakBadge: 'Silver 1 Unlocked',
        },
        {
          week: 'Week 04',
          title: 'Boardroom Pitch & Partner Matching',
          interactupProgram: 'Blueprint Syndicate Partners',
          deliverable: 'Present validated case metrics to corporate & angel mentors',
          streakBadge: 'Gold 1 Certified',
        },
      ],
    },
  },
  startup: {
    id: 'startup',
    title: 'Startup Launchpad & Venture Building',
    shortTitle: 'Startup Launchpad',
    tagline: 'Turn raw ideas into tested MVPs with zero-ego co-founders.',
    mentorHighlight: 'Powered by Blueprint Syndicate & Startup Launchpad Check-ins',
    roadmaps: {
      undergrad: [
        {
          week: 'Week 01',
          title: 'Problem Validation & Zero-Ego Ideation',
          interactupProgram: 'Startup Launchpad Weekly Check-In',
          deliverable: 'Validate top 3 customer pain points with 15 peer interviews',
          streakBadge: 'Bronze 2 Unlocked',
        },
        {
          week: 'Week 02',
          title: 'Skill-Gap & Co-Founder Matchmaking',
          interactupProgram: 'Co-Founder Matching Portal',
          deliverable: 'Pair with complementary tech, design, or finance builders',
          streakBadge: 'Bronze 1 Unlocked',
        },
        {
          week: 'Week 03',
          title: 'Rapid No-Code / Prototype Sprint',
          interactupProgram: 'MVP Testing Lab',
          deliverable: 'Ship a clickable prototype or functional v1 to 25 community testers',
          streakBadge: 'Silver 2 Unlocked',
        },
        {
          week: 'Week 04',
          title: 'Weekend Venture Showcase',
          interactupProgram: 'Blueprint Syndicate Pitch Room',
          deliverable: 'Demo live user feedback and roadmap to founder mentors',
          streakBadge: 'Silver 1 Certified',
        },
      ],
      postgrad: [
        {
          week: 'Week 01',
          title: 'Commercial Viability & TAM Sizing',
          interactupProgram: 'Mind Nutrients Valuation Pod',
          deliverable: 'Build bottom-up market sizing and revenue model',
          streakBadge: 'Bronze 1 Unlocked',
        },
        {
          week: 'Week 02',
          title: 'Cross-Functional Founding Squad',
          interactupProgram: 'Blueprint Syndicate Partners',
          deliverable: 'Lock co-founder operating roles across product & finance',
          streakBadge: 'Silver 2 Unlocked',
        },
        {
          week: 'Week 03',
          title: 'Pilot Traction & Campus Beta',
          interactupProgram: '45+ Campus Chapters Beta Distribution',
          deliverable: 'Onboard first 100 pilot users across InteractUp chapters',
          streakBadge: 'Silver 1 Unlocked',
        },
        {
          week: 'Week 04',
          title: 'Investor Deck & Executive Referrals',
          interactupProgram: 'StartUp to ScaleUp Conclave',
          deliverable: 'Deliver 10-slide seed deck & unlock alumni network intros',
          streakBadge: 'Gold 2 Certified',
        },
      ],
      founder: [
        {
          week: 'Week 01',
          title: 'Roadblock Audit & Operational Triage',
          interactupProgram: 'Startup Launchpad Check-In',
          deliverable: 'Identify #1 growth or product bottleneck with peer founders',
          streakBadge: 'Bronze 1 Unlocked',
        },
        {
          week: 'Week 02',
          title: 'Community Beta & UX Tear-Down',
          interactupProgram: 'MVP Testing Showcase',
          deliverable: 'Run structured usability tests with 30+ student power users',
          streakBadge: 'Silver 2 Unlocked',
        },
        {
          week: 'Week 03',
          title: 'Strategic Team Expansion',
          interactupProgram: 'Co-Founder & Core Builder Matching',
          deliverable: 'Recruit high-ownership CA/Tech interns or co-leads',
          streakBadge: 'Silver 1 Unlocked',
        },
        {
          week: 'Week 04',
          title: 'Scale-Up Demo & Partnership Readiness',
          interactupProgram: 'InteractUp Venture Showcase',
          deliverable: 'Graduate with verified traction dossier & partner intros',
          streakBadge: 'Gold 1 Certified',
        },
      ],
    },
  },
  diplomacy: {
    id: 'diplomacy',
    title: 'Global Diplomacy & Youth Summits',
    shortTitle: 'Global Summits',
    tagline: 'Represent your campus in New Delhi immersions & international conclaves.',
    mentorHighlight: 'Connected to BRICS Youth Conclave & International Youth Summit',
    roadmaps: {
      undergrad: [
        {
          week: 'Week 01',
          title: 'Policy Framing & Parliamentary Etiquette',
          interactupProgram: 'National Inter-College Debate Cohort',
          deliverable: 'Draft a 2-minute opening policy statement on youth innovation',
          streakBadge: 'Bronze 2 Unlocked',
        },
        {
          week: 'Week 02',
          title: 'Emergency Spokesperson Crisis Drill',
          interactupProgram: 'Emergency Spokesperson Simulation',
          deliverable: 'Deliver rapid press briefings under evolving crisis constraints',
          streakBadge: 'Bronze 1 Unlocked',
        },
        {
          week: 'Week 03',
          title: 'Experiential Immersion & Cultural Synthesis',
          interactupProgram: 'University Immersion Program (New Delhi)',
          deliverable: 'Complete market sprint & cross-campus policy negotiation',
          streakBadge: 'Silver 2 Unlocked',
        },
        {
          week: 'Week 04',
          title: 'International Youth Summit Delegation',
          interactupProgram: 'International Youth Summit',
          deliverable: 'Collaborate with delegates from India, Saudi Arabia & Egypt',
          streakBadge: 'Gold 2 Certified',
        },
      ],
      postgrad: [
        {
          week: 'Week 01',
          title: 'Geoeconomics & Emerging Markets Brief',
          interactupProgram: 'BRICS International Conclave Prep',
          deliverable: 'Author a bilateral trade & youth entrepreneurship policy note',
          streakBadge: 'Bronze 1 Unlocked',
        },
        {
          week: 'Week 02',
          title: 'High-Level Negotiation & Decision Room',
          interactupProgram: 'Decision Room R1 & R2',
          deliverable: 'Broker consensus across multi-country delegate blocs',
          streakBadge: 'Silver 2 Unlocked',
        },
        {
          week: 'Week 03',
          title: 'Delegate Onboarding & Summit Operations',
          interactupProgram: 'National Core Committee Shadow Track',
          deliverable: 'Co-lead delegate briefing or external judge coordination',
          streakBadge: 'Silver 1 Unlocked',
        },
        {
          week: 'Week 04',
          title: 'Summit Resolution & Executive Guild',
          interactupProgram: 'International Youth Summit Plenary',
          deliverable: 'Present closing communique & earn Gold Diplomacy credential',
          streakBadge: 'Gold 1 Certified',
        },
      ],
      founder: [
        {
          week: 'Week 01',
          title: 'Cross-Border Market Opportunity Mapping',
          interactupProgram: 'BRICS International Conclave',
          deliverable: 'Identify India–MENA–BRICS expansion angles for your venture',
          streakBadge: 'Bronze 1 Unlocked',
        },
        {
          week: 'Week 02',
          title: 'Public Policy & Regulatory Storytelling',
          interactupProgram: 'Emergency Spokesperson & Decision Room',
          deliverable: 'Articulate social & economic impact for institutional grants',
          streakBadge: 'Silver 2 Unlocked',
        },
        {
          week: 'Week 03',
          title: 'International Youth Summit Showcase',
          interactupProgram: 'Global Youth Entrepreneurship Track',
          deliverable: 'Connect directly with international delegates & ecosystem leads',
          streakBadge: 'Silver 1 Unlocked',
        },
        {
          week: 'Week 04',
          title: 'Cross-Border Partnership Charter',
          interactupProgram: 'InteractUp Global Ecosystem',
          deliverable: 'Establish international pilot partnerships & alum guild status',
          streakBadge: 'Gold 1 Certified',
        },
      ],
    },
  },
};

// ============================================================================
// 4. COLLEGE & BRAND PARTNERSHIP SIMULATOR DATA
// ============================================================================

export type PartnerEntityType = 'brand' | 'college';
export type ActivationFormatId = 'case-challenge' | 'fireside-conclave' | 'university-immersion' | 'global-summit';

export interface ActivationFormatConfig {
  id: ActivationFormatId;
  label: string;
  tagline: string;
  recommendedWeeks: number;
  impressionMultiplier: number;
  brandDeliverables: string[];
  collegeDeliverables: string[];
}

export const ACTIVATION_FORMATS: ActivationFormatConfig[] = [
  {
    id: 'case-challenge',
    label: 'National Case & Innovation Challenge',
    tagline: 'Co-branded business or product problem solved by 3-member student pods',
    recommendedWeeks: 3,
    impressionMultiplier: 14,
    brandDeliverables: [
      'Custom co-branded Case Dossier distributed across selected campuses',
      'Senior leadership seat on National Finals Judging Panel',
      'Curated resume & pitch-deck book of Top 50 student finalists',
      'Post-campaign engagement & brand sentiment impact report',
    ],
    collegeDeliverables: [
      'Official inter-college hosting rights & national leaderboard visibility',
      'Pre-event casing & structured thinking clinic for your students',
      'Co-branded merit certificates with LinkedIn verification IDs',
      'Dedicated Core Committee operations & adjudication support',
    ],
  },
  {
    id: 'fireside-conclave',
    label: 'Executive Fireside & Talent Conclave',
    tagline: 'High-trust leadership dialogue, mock press & recruiter networking',
    recommendedWeeks: 2,
    impressionMultiplier: 11,
    brandDeliverables: [
      '60-minute flagship keynote & moderated fireside session with your leaders',
      'Direct spotlight in InteractUp Live Experience Gallery & Reels',
      'Curated fast-track interview mixer with top-performing student communicators',
      'Featured partner placement across official WhatsApp & newsletter channels',
    ],
    collegeDeliverables: [
      'Direct campus access to industry leaders (consulting, tech & finance)',
      'Structured mock press & GD readiness workshop for placement cohorts',
      'Official campus chapter inauguration & student leadership appointments',
      'Full media recap reels & institutional PR kit',
    ],
  },
  {
    id: 'university-immersion',
    label: 'Campus Chapter & University Immersion',
    tagline: 'Multi-week fluency, soft-skills & experiential market sprint cohort',
    recommendedWeeks: 4,
    impressionMultiplier: 16,
    brandDeliverables: [
      'Title sponsorship of Tier-2/Tier-3 Equal Expression or Immersion cohort',
      'CSR & youth empowerment impact telemetry across 45+ institutions',
      'Co-created innovation sprint using your company’s tools or APIs',
      'Long-term campus ambassador pipeline managed by InteractUp',
    ],
    collegeDeliverables: [
      'Dedicated 4-week impromptu speaking & fluency transformation cohort',
      'Priority delegate slots for University Immersion Program (New Delhi)',
      'Connect Circle peer mental-wellness framework installed on campus',
      'Semester-end institutional impact & anxiety-reduction audit',
    ],
  },
  {
    id: 'global-summit',
    label: 'International Youth Summit Co-Host',
    tagline: 'Flagship cross-border youth diplomacy, BRICS & entrepreneurship summit',
    recommendedWeeks: 6,
    impressionMultiplier: 22,
    brandDeliverables: [
      'Premier Presenting Partner branding across International Youth Summit',
      'Dedicated track naming rights (e.g., Venture, Policy, or AI Innovation)',
      'Direct networking with Indian and international delegates (MENA & BRICS)',
      'Keynote opening address & custom hackathon/policy track',
    ],
    collegeDeliverables: [
      'Official Academic Partner status at International Youth Summit',
      'Reserved international delegate seats for your top student leaders',
      'Faculty & student representation on summit policy drafting committees',
      'Global institutional visibility across partner universities',
    ],
  },
];

// ============================================================================
// 5. COMPETITIONS, SUMMITS & INITIATIVES HUB DATA
// ============================================================================

export type InitiativeCategory = 'all' | 'speaking' | 'casing' | 'wellness' | 'summits';

export interface InteractUpInitiative {
  id: string;
  title: string;
  category: Exclude<InitiativeCategory, 'all'>;
  categoryLabel: string;
  statusBadge: string;
  cadence: string;
  format: string;
  description: string;
  outcomes: string[];
  officialActionLabel: string;
  externalUrl: string;
  featured?: boolean;
}

export const INITIATIVES_AND_EVENTS: InteractUpInitiative[] = [
  {
    id: 'impromptu-debates',
    title: 'Impromptu Debates & Stage Presence',
    category: 'speaking',
    categoryLabel: 'Public Speaking',
    statusBadge: 'Active Competition',
    cadence: 'Every Weekend • Live Online',
    format: '2-Min Surprise Topic Clash',
    description:
      'Ditch stage fright in a supportive, high-energy arena. Receive a surprise topic on the spot, structure your ideas in 2 minutes, receive constructive feedback, and claim your verified Streak badge.',
    outcomes: ['Zero-script confidence', 'Rapid thought structuring', 'Streak Ladder points'],
    officialActionLabel: 'Join Official WhatsApp Arena',
    externalUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    featured: true,
  },
  {
    id: 'casing-challenge',
    title: 'Collaborative Soft Skills Casing Challenge',
    category: 'casing',
    categoryLabel: 'Casing & Startups',
    statusBadge: 'Ongoing Challenge',
    cadence: 'Weekly Team Sprints',
    format: '3-Member Collaborative Pods',
    description:
      'Solve practical business, strategy, and social impact cases in friendly teams of three. Designed to sharpen executive communication, structured thinking, and collaborative leadership.',
    outcomes: ['MECE case structuring', 'Cross-functional teamwork', 'Executive presentation skills'],
    officialActionLabel: 'Enter Casing Cohort',
    externalUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    featured: true,
  },
  {
    id: 'international-youth-summit',
    title: 'International Youth Summit & BRICS Conclave',
    category: 'summits',
    categoryLabel: 'International Summits',
    statusBadge: 'Flagship Summit',
    cadence: 'Seasonal Global Editions',
    format: 'Multi-Round Diplomacy & Decision Room',
    description:
      'InteractUp’s premier cross-border summit bringing together ambitious youth delegates from across India and international chapters (including Saudi Arabia and Egypt) for policy, crisis rooms, and leadership.',
    outcomes: ['Global delegate network', 'Decision Room crisis mastery', 'International Summit credential'],
    officialActionLabel: 'Connect with Summit Desk',
    externalUrl: 'https://wa.me/918383848516',
    featured: true,
  },
  {
    id: 'connect-circle-mixer',
    title: 'Connect Circle Wellness Mixer',
    category: 'wellness',
    categoryLabel: 'Wellness Circles',
    statusBadge: 'Live Workshop',
    cadence: 'Weekly & City Chapters (Bengaluru / Delhi)',
    format: 'Curated 10–12 Peer Sanctuary',
    description:
      'Zero business-card bragging. Join curated emotional wellness and authentic bonding circles where students, MBAs, and young professionals share real journeys and combat burnout.',
    outcomes: ['Authentic peer support', 'Burnout & placement stress relief', 'City chapter meetups'],
    officialActionLabel: 'Open Connect Circle Form',
    externalUrl: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
  },
  {
    id: 'fluency-coaching-shukla',
    title: 'Certified Fluency Coaching (Mrs. Shweta Shukla)',
    category: 'speaking',
    categoryLabel: 'Public Speaking',
    statusBadge: '4-Seat Micro-Batch',
    cadence: 'Mon / Wed Intensive Slots',
    format: 'Strictly Capped at 4 Builders',
    description:
      'Intensive small-group spoken fluency, articulation, and confidence coaching led by Mrs. Shweta Shukla—engineered to eliminate hesitation and build effortless stage command.',
    outcomes: ['Personalized vocal diagnostics', 'Filler-word elimination', 'Certified fluency graduation'],
    officialActionLabel: 'Apply for 4-Seat Slot',
    externalUrl: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
  },
  {
    id: 'university-immersion-delhi',
    title: 'University Immersion Program — New Delhi Edition',
    category: 'summits',
    categoryLabel: 'International Summits',
    statusBadge: 'Institutional Cohort',
    cadence: 'Campus & Cohort Delegations',
    format: 'Experiential Pedagogy & Market Sprints',
    description:
      'Immersive New Delhi leadership residency combining live market sprints, mind games, policy simulations, and cultural immersion for ambitious university delegations.',
    outcomes: ['Real-world market sprint', 'Peer leadership bonding', 'Institutional immersion certificate'],
    officialActionLabel: 'Request Immersion Brochure',
    externalUrl: 'https://www.interactup.in/immersion.html',
  },
  {
    id: 'startup-launchpad',
    title: 'Startup Launchpad & Blueprint Syndicate',
    category: 'casing',
    categoryLabel: 'Casing & Startups',
    statusBadge: 'Builder Cohort',
    cadence: 'Weekly Check-Ins & Pitch Rooms',
    format: 'MVP Testing & Co-Founder Matching',
    description:
      'Turn raw concepts into tested MVPs. Match with CA, MBA, and engineering co-founders who complement your execution gaps and pitch inside supportive weekend demo rooms.',
    outcomes: ['Co-founder matchmaking', 'Live MVP user testing', 'Investor deck feedback'],
    officialActionLabel: 'Submit Startup Outline',
    externalUrl: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  },
  {
    id: 'mind-nutrients',
    title: 'Mind Nutrients Peer Intellectual Hub',
    category: 'casing',
    categoryLabel: 'Casing & Startups',
    statusBadge: 'Invite-Only Pod',
    cadence: 'Weekly 6–7 Builder Batches',
    format: '10-Minute Micro-Teaching Sprints',
    description:
      'Each week, 6–7 high-intent builders independently master a complex valuation, operations, or consulting framework and teach it to the pod in 10 crisp minutes.',
    outcomes: ['Feynman-style mastery', 'Valuation & ops fluency', 'Zero-jealousy peer network'],
    officialActionLabel: 'Apply for Invite Allocation',
    externalUrl: 'https://forms.gle/HPDf9FKAobU9k91t7',
  },
  {
    id: 'weirdo-theatre',
    title: 'Weirdo Theatre Collective',
    category: 'wellness',
    categoryLabel: 'Wellness Circles',
    statusBadge: 'Creative Lab',
    cadence: 'Weekend Script & Acting Jam',
    format: 'Table Reads, Improv & Expression',
    description:
      'Unlock vocal range, body language, and creative spontaneity through collaborative script-reading, improv games, and live acting meetups.',
    outcomes: ['Expressive body language', 'Creative storytelling', 'Stage presence through theatre'],
    officialActionLabel: 'Join Theatre Collective',
    externalUrl: 'https://forms.gle/PW6s6u4vn4RMKpxs8',
  },
];

// ============================================================================
// 6. GROWTH STUDIO: STREAK LADDER, LINKEDIN BUILDER & CIRCLE MATCHMAKER
// ============================================================================

export interface StreakTier {
  level: number;
  name: string;
  tierGroup: 'Newcomer' | 'Bronze' | 'Silver' | 'Gold';
  requirement: string;
  perk: string;
}

export const STREAK_TIERS: StreakTier[] = [
  { level: 0, name: 'Newcomer', tierGroup: 'Newcomer', requirement: '0 Wins', perk: 'Open access to all weekend debates & circles' },
  { level: 1, name: 'Bronze 2', tierGroup: 'Bronze', requirement: '1 Win', perk: 'Verified Participant Profile & Streak Lock' },
  { level: 2, name: 'Bronze 1', tierGroup: 'Bronze', requirement: '2 Wins', perk: 'Bronze Orator Digital Credential' },
  { level: 3, name: 'Silver 2', tierGroup: 'Silver', requirement: '3 Wins', perk: 'Priority Casing & Mind Nutrients Pod Access' },
  { level: 4, name: 'Silver 1', tierGroup: 'Silver', requirement: '4 Wins', perk: 'Silver Leadership Certificate (LinkedIn ID)' },
  { level: 5, name: 'Gold 2', tierGroup: 'Gold', requirement: '5 Wins', perk: 'Guest Adjudicator Eligibility for Junior Rounds' },
  { level: 6, name: 'Gold 1 (Max)', tierGroup: 'Gold', requirement: '6 Wins', perk: 'Gold Sovereign Orator Honor & Core Committee Fast-Track' },
];

export const LINKEDIN_ACCOMPLISHMENTS: string[] = [
  'Completed weekly Fluency Debate Session',
  'Unlocked verified Streak Rewards Certificate',
  'Solved a corporate case study casing challenge',
  'Shared a wellness milestone in Connect Circle',
  'Pitched a co-created startup idea at Hub',
];

export interface CircleQuizQuestion {
  id: string;
  question: string;
  options: {
    id: string;
    label: string;
    recommendedInitiativeIds: string[];
  }[];
}

export const CIRCLE_QUIZ_QUESTIONS: CircleQuizQuestion[] = [
  {
    id: 'profile',
    question: '1. What best describes your current journey?',
    options: [
      { id: 'undergrad', label: 'College / University Student', recommendedInitiativeIds: ['impromptu-debates', 'connect-circle-mixer'] },
      { id: 'mba-ca', label: 'MBA Student, CA, or Finance Aspirant', recommendedInitiativeIds: ['casing-challenge', 'mind-nutrients'] },
      { id: 'founder', label: 'Early-Stage Founder or Builder', recommendedInitiativeIds: ['startup-launchpad', 'casing-challenge'] },
      { id: 'corporate', label: 'Young Working Professional', recommendedInitiativeIds: ['connect-circle-mixer', 'international-youth-summit'] },
      { id: 'creative', label: 'Creative Writer, Actor, or Storyteller', recommendedInitiativeIds: ['weirdo-theatre', 'impromptu-debates'] },
    ],
  },
  {
    id: 'priority',
    question: '2. What is your #1 upskilling priority over the next 30 days?',
    options: [
      { id: 'speaking', label: 'Conquering Stage Fear & Impromptu Speaking', recommendedInitiativeIds: ['fluency-coaching-shukla', 'impromptu-debates'] },
      { id: 'casing', label: 'Corporate Casing, Valuation & Structured Thinking', recommendedInitiativeIds: ['mind-nutrients', 'casing-challenge'] },
      { id: 'wellness', label: 'Mental Wellness & Authentic Zero-Ego Friends', recommendedInitiativeIds: ['connect-circle-mixer', 'weirdo-theatre'] },
      { id: 'venture', label: 'Building an MVP & Finding Co-Founders', recommendedInitiativeIds: ['startup-launchpad'] },
      { id: 'summits', label: 'Global Youth Diplomacy & National Summits', recommendedInitiativeIds: ['international-youth-summit', 'university-immersion-delhi'] },
    ],
  },
  {
    id: 'commitment',
    question: '3. How much time can you dedicate each week?',
    options: [
      { id: 'high', label: 'Highly Consistent (Weekly cohorts & sprints)', recommendedInitiativeIds: ['fluency-coaching-shukla', 'mind-nutrients'] },
      { id: 'flex', label: 'Flexible (Bi-weekly challenges & panels)', recommendedInitiativeIds: ['casing-challenge', 'startup-launchpad'] },
      { id: 'casual', label: 'Weekend Explorer (Open debates & mixers)', recommendedInitiativeIds: ['impromptu-debates', 'connect-circle-mixer'] },
    ],
  },
];

// ============================================================================
// 7. NATIONAL CORE COMMITTEE (TENURE 2026–2027) & CAREER VAULT DATA
// ============================================================================

export interface CommitteeMemberProfile {
  id: string;
  name: string;
  role: string;
  tenure: string;
  trait: string;
  appreciationPoints: number;
  recentCitation: string;
}

export const CORE_COMMITTEE_2026: CommitteeMemberProfile[] = [
  {
    id: 'comm-megha',
    name: 'Megha',
    role: 'President',
    tenure: 'Tenure 2026 - 2027',
    trait: 'Energetic | People-oriented | Cultivated mind',
    appreciationPoints: 250,
    recentCitation: 'Consistent executive leadership across national initiatives throughout the 2026–2027 tenure.',
  },
  {
    id: 'comm-nayna',
    name: 'Nayna',
    role: 'General Secretary',
    tenure: 'Tenure 2026 - 2027',
    trait: 'Stoic | Levelheaded optimistic voice | Resolute leader',
    appreciationPoints: 250,
    recentCitation: 'Extensive organizational governance and cross-committee execution across initiatives.',
  },
  {
    id: 'comm-farahan',
    name: 'Farahan',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    trait: 'Curious Initiator | Vocal Visionary',
    appreciationPoints: 110,
    recentCitation: 'BRICS sponsor outreach, International Youth Summit operations & Emergency Room hosting.',
  },
  {
    id: 'comm-sai',
    name: 'Sai',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    trait: 'Meticulous Planner | Operational Anchor',
    appreciationPoints: 80,
    recentCitation: 'BRICS International Conclave & Decision Room R2 presentation ops and corporate updates.',
  },
  {
    id: 'comm-ananya',
    name: 'Ananya',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    trait: 'Eloquent Communicator | Community Builder',
    appreciationPoints: 80,
    recentCitation: 'Successfully onboarded international delegates (Saudi Arabia & Egypt) for International Youth Summit.',
  },
  {
    id: 'comm-somyaditya',
    name: 'Somyaditya',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    trait: 'Proactive Networker | Growth Catalyst',
    appreciationPoints: 65,
    recentCitation: 'BRICS media production & Decision Room Round 1/2 case competition design.',
  },
  {
    id: 'comm-nishita',
    name: 'Nishita',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    trait: 'Driven Dreamer | Articulate Organizer',
    appreciationPoints: 60,
    recentCitation: 'Startup Committee operations, event archiving & 100% daily tracker consistency.',
  },
  {
    id: 'comm-deven',
    name: 'Deven',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    trait: 'Resourceful Strategist | Inspiring Collaborator',
    appreciationPoints: 50,
    recentCitation: 'Decision Room external judge acquisition, corporate invites & resource architecture.',
  },
  {
    id: 'comm-vedika',
    name: 'Vedika',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    trait: 'Empathetic Mentor | Creative Thinker',
    appreciationPoints: 35,
    recentCitation: 'International Youth Summit R1 & R2 judge onboarding and summit support.',
  },
  {
    id: 'comm-indhuja',
    name: 'Indhuja',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    trait: 'Dynamic Explorer | Tech Catalyst',
    appreciationPoints: 20,
    recentCitation: 'Decision Room co-hosting and live technical coordination.',
  },
  {
    id: 'comm-nikhil',
    name: 'Nikhil',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    trait: 'Energetic | People-oriented | Cultivated mind',
    appreciationPoints: 15,
    recentCitation: 'Decision Room contribution and delegate outreach.',
  },
  {
    id: 'comm-ankur',
    name: 'Ankur',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    trait: 'Dedicated Student Leader | Empowering Peers',
    appreciationPoints: 10,
    recentCitation: 'Completed institutional research report for upcoming youth cohort.',
  },
];

export interface ExecutivePrivilegeItem {
  id: string;
  stageBadge: string;
  title: string;
  description: string;
  unlockRule: string;
  unlockedAt100Pts: boolean;
}

export const EXECUTIVE_PRIVILEGES: ExecutivePrivilegeItem[] = [
  {
    id: 'offer-letter',
    stageBadge: 'Onboarding Credential • 100 Pts Threshold',
    title: 'Official Executive Offer Letter',
    description:
      'Authenticated appointment letter on formal InteractUp corporate stationery certifying your tenure, role, and national leadership credentials.',
    unlockRule: 'Unlocks at 100 Appreciation Points',
    unlockedAt100Pts: true,
  },
  {
    id: 'tenure-cert',
    stageBadge: 'End of Tenure',
    title: 'Certificate of Tenure Completion',
    description:
      'Formal institutional accreditation awarded upon successful conclusion of your official executive tenure with a public verification ID.',
    unlockRule: 'Unlocks upon Tenure Completion',
    unlockedAt100Pts: false,
  },
  {
    id: 'lor',
    stageBadge: 'Founder’s Office',
    title: 'Letter of Recommendation (LOR)',
    description:
      'Bespoke executive reference letter for university admissions, venture grants, and corporate roles based on verified appreciation standing.',
    unlockRule: 'Standing ≥ Tier 1 Merit',
    unlockedAt100Pts: false,
  },
  {
    id: 'alum-guild',
    stageBadge: 'Lifetime Access',
    title: 'InteractUp Executive Alum Guild',
    description:
      'Lifetime VIP entry to our closed executive alumni directory, founder circles, and post-tenure national conclaves.',
    unlockRule: 'Post-Tenure Executive Honor',
    unlockedAt100Pts: false,
  },
  {
    id: 'board-endowment',
    stageBadge: '20-Year Sovereign Board Fund',
    title: 'Board Share & 20-Year Profit Endowment',
    description:
      'Annual financial distributions for 20 years post-tenure from the Special Board Fund, calculated transparently on merit vs. accountability standing.',
    unlockRule: 'Zero-Infraction Tenure Standing',
    unlockedAt100Pts: false,
  },
  {
    id: 'community-fund',
    stageBadge: 'Annual Contribution Pool',
    title: 'Annual Community Fund Distribution',
    description:
      'Dedicated annual community pool distributed at the conclusion of each tenure in direct proportion to verified member contributions.',
    unlockRule: 'End-of-Tenure Contribution Ratio',
    unlockedAt100Pts: false,
  },
];

export const OFFICIAL_LINKS = {
  whatsappCommunity: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  volunteeringWhatsapp:
    'https://wa.me/918383848516?text=I%20want%20to%20volunteer%20for%20the%20NGO%2C%20please%20let%20me%20know%20if%20there%20is%20any%20space%20and%20also%20let%20me%20know%20Round%201%20of%20selection%20process.',
  partnershipWhatsapp: 'https://wa.me/918383848516',
  immersionPage: 'https://www.interactup.in/immersion.html',
};