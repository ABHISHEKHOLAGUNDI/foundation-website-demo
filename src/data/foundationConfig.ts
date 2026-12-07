export interface PlaceholderField<T = string> {
  value: T;
  isPlaceholder: boolean;
  label: string;
  confirmNote?: string;
}

export interface ImpactStat {
  id: string;
  value: string;
  label: string;
  context: string;
  isPlaceholder: boolean;
}

export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  category: 'Founder' | 'Board of Trustees' | 'Advisory & Operations';
  bio: string;
  quote?: string;
  isPlaceholder: boolean;
}

export interface HistoryMilestone {
  year: string;
  title: string;
  description: string;
  isPlaceholder: boolean;
}

export interface AwardItem {
  id: string;
  year: string;
  title: string;
  conferredBy: string;
  category: 'National & State' | 'Community & Media' | 'Institutional Quality';
  summary: string;
  isPlaceholder: boolean;
}

export const FOUNDATION_CONFIG = {
  brand: {
    name: 'Anjandri Foundation',
    shortName: 'Anjandri',
    tagline: 'Rooted in Dignity. Built for Lasting Opportunity.',
    description:
      'Anjandri Foundation is a non-profit initiative dedicated to advancing education, preventive healthcare, nutrition, and dignified community livelihoods.',
    phaseNote: 'Phase 1 Frontend Preview — Crafted by Valantra Studios',
  },

  contact: {
    registeredAddress: {
      value: '[Registered Office Address — Line 1, City, State, PIN Pending Client Confirmation]',
      isPlaceholder: true,
      label: 'Registered Office Address',
    },
    fieldCentreAddress: {
      value: '[Community Learning & Care Centre Address — Pending Client Confirmation]',
      isPlaceholder: true,
      label: 'Field Centre Address',
    },
    primaryEmail: {
      value: 'contact@anjandrifoundation.org [Placeholder]',
      displayEmail: 'contact@anjandrifoundation.org',
      isPlaceholder: true,
      label: 'Primary Contact Email',
    },
    csrEmail: {
      value: 'csr@anjandrifoundation.org [Placeholder]',
      displayEmail: 'csr@anjandrifoundation.org',
      isPlaceholder: true,
      label: 'CSR Partnerships Email',
    },
    phonePrimary: {
      value: '+91 00000 00000 [Placeholder]',
      isPlaceholder: true,
      label: 'Primary Helpline / Office Phone',
    },
    phoneSecondary: {
      value: '+91 00000 00001 [Placeholder]',
      isPlaceholder: true,
      label: 'Donor & Volunteer Desk Phone',
    },
    officeHours: 'Monday – Saturday, 9:30 AM – 6:00 PM IST [Placeholder]',
  },

  registration: {
    legalEntityType: '[Public Charitable Trust / Section 8 Company — Pending Client Confirmation]',
    trustRegNo: '[Trust / Society / CIN Registration No. — Pending Verification]',
    panNumber: '[Foundation PAN — Pending Verification]',
    reg12A: '[12A Registration No. — Pending Verification]',
    reg80G: '[80G Tax Exemption No. — Pending Verification]',
    csr1: '[MCA CSR-1 Registration No. — Pending Verification]',
    nitiDarpan: '[NITI Aayog NGO Darpan ID — Pending Verification]',
    fcra: '[FCRA Status / Registration — Pending Verification]',
  },

  missionVision: {
    mission:
      'To build equitable access to holistic education, compassionate healthcare, daily nutrition, and sustainable livelihoods so underserved children and families can thrive with dignity.',
    vision:
      'A resilient society where every child learns without barrier or stigma, every family accesses essential care, and local communities lead their own progress.',
    values: [
      {
        title: 'Dignity First',
        description: 'Every programme centres respect, consent, and agency rather than charity alone.',
      },
      {
        title: 'Radical Transparency',
        description: 'Clear governance, verified impact reporting, and accountable stewardship of every rupee.',
      },
      {
        title: 'Community Ownership',
        description: 'Partnering alongside local educators, health workers, and families for enduring outcomes.',
      },
      {
        title: 'Inclusive Access',
        description: 'Serving children and households regardless of background, health status, or geography.',
      },
    ],
  },

  impactStats: [
    {
      id: 'stat-children',
      value: '4,200+*',
      label: 'Children Supported in Learning',
      context: 'Illustrative Phase 1 sample figure — awaiting audited MIS',
      isPlaceholder: true,
    },
    {
      id: 'stat-meals',
      value: '18,500+*',
      label: 'Nutritious Meals & Health Screenings',
      context: 'Illustrative Phase 1 sample figure — awaiting clinic log',
      isPlaceholder: true,
    },
    {
      id: 'stat-women',
      value: '340+*',
      label: 'Women Trained in Livelihood Skills',
      context: 'Illustrative Phase 1 sample figure — awaiting cohort tally',
      isPlaceholder: true,
    },
    {
      id: 'stat-partners',
      value: '22+*',
      label: 'Community & Institutional Partners',
      context: 'Illustrative Phase 1 sample figure — awaiting partner roster',
      isPlaceholder: true,
    },
  ] as ImpactStat[],

  leadership: [
    {
      id: 'leader-founder',
      name: '[Founder Name — Placeholder]',
      role: 'Founder & Managing Trustee',
      category: 'Founder',
      bio: 'Placeholder biography: Dedicated social sector leader who initiated Anjandri Foundation to bridge critical gaps in child education, community health, and family resilience. Replace with verified founder background, founding inspiration, and credentials.',
      quote:
        'Lasting change begins when we listen closely to communities and stand beside them with consistency, care, and accountability. [Placeholder Quote]',
      isPlaceholder: true,
    },
    {
      id: 'leader-trustee-1',
      name: '[Co-Founder / Trustee Name — Placeholder]',
      role: 'Trustee — Programmes & Community Outreach',
      category: 'Board of Trustees',
      bio: 'Placeholder biography: Oversees grassroots programme design, field operations, and beneficiary safeguarding frameworks. Replace with verified trustee bio.',
      isPlaceholder: true,
    },
    {
      id: 'leader-trustee-2',
      name: '[Trustee Name — Placeholder]',
      role: 'Trustee — Finance, Governance & Compliance',
      category: 'Board of Trustees',
      bio: 'Placeholder biography: Guides statutory compliance, annual financial audits, CSR governance, and donor stewardship standards. Replace with verified trustee bio.',
      isPlaceholder: true,
    },
    {
      id: 'leader-ops-1',
      name: '[Programme Director Name — Placeholder]',
      role: 'Director of Education & Child Welfare',
      category: 'Advisory & Operations',
      bio: 'Placeholder biography: Leads curriculum support, learning centre teachers, and holistic student mentoring cohorts.',
      isPlaceholder: true,
    },
    {
      id: 'leader-ops-2',
      name: '[Medical Advisor Name — Placeholder]',
      role: 'Honorary Community Health Advisor',
      category: 'Advisory & Operations',
      bio: 'Placeholder biography: Advises on preventive nutrition protocols, community screening camps, and referral networks.',
      isPlaceholder: true,
    },
  ] as LeaderProfile[],

  historyMilestones: [
    {
      year: '[Year 1 — Placeholder]',
      title: 'The Spark & Grassroots Beginning',
      description:
        'Placeholder milestone: Describe the founding moment, initial community needs assessment, and the first neighbourhood learning or relief circle launched by the founders.',
      isPlaceholder: true,
    },
    {
      year: '[Year 2 — Placeholder]',
      title: 'Formal Trust Registration & First Learning Centre',
      description:
        'Placeholder milestone: Formal establishment of Anjandri Foundation, opening of the first structured after-school and nutrition support centre.',
      isPlaceholder: true,
    },
    {
      year: '[Year 3 — Placeholder]',
      title: 'Expanding into Preventive Healthcare & Women’s Collectives',
      description:
        'Placeholder milestone: Launch of community health camps, maternal/child nutrition drives, and vocational tailoring and digital skill cohorts.',
      isPlaceholder: true,
    },
    {
      year: '[Year 4 — Placeholder]',
      title: 'CSR Partnerships & Multi-District Outreach',
      description:
        'Placeholder milestone: Onboarding institutional CSR supporters, strengthening compliance (12A/80G/CSR-1), and scaling measurable outcomes.',
      isPlaceholder: true,
    },
  ] as HistoryMilestone[],

  awards: [
    {
      id: 'award-1',
      year: '[20XX]',
      title: '[State / Regional Social Impact Recognition — Placeholder]',
      conferredBy: '[Awarding Body Name — Pending Confirmation]',
      category: 'National & State',
      summary:
        'Placeholder entry demonstrating layout for formal civic or government honours received for grassroots child welfare and community service.',
      isPlaceholder: true,
    },
    {
      id: 'award-2',
      year: '[20XX]',
      title: '[Excellence in Grassroots Education Citation — Placeholder]',
      conferredBy: '[Education / Civic Forum — Pending Confirmation]',
      category: 'National & State',
      summary:
        'Placeholder entry highlighting recognition for inclusive learning centres and retention support for first-generation learners.',
      isPlaceholder: true,
    },
    {
      id: 'award-3',
      year: '[20XX]',
      title: '[Community Health & Humanitarian Service Honour — Placeholder]',
      conferredBy: '[Regional Media / Rotary / Civic Trust — Pending Confirmation]',
      category: 'Community & Media',
      summary:
        'Placeholder entry representing regional media features or community leadership honours.',
      isPlaceholder: true,
    },
    {
      id: 'award-4',
      year: '[20XX]',
      title: '[Transparency & Non-Profit Governance Accreditation — Placeholder]',
      conferredBy: '[Independent Rating / Compliance Body — Pending Confirmation]',
      category: 'Institutional Quality',
      summary:
        'Placeholder entry for third-party NGO due diligence, CRISIL/GuideStar-style grading, or institutional audit recognition.',
      isPlaceholder: true,
    },
  ] as AwardItem[],

  clientConfirmationChecklist: [
    'Legal entity name, Trust Deed / Section 8 CIN, and exact registration date',
    'Verified 12A, 80G, PAN, CSR-1, NGO Darpan, and FCRA numbers & PDF certificates',
    'Official registered office address, field centre addresses, phone numbers, and email aliases',
    'Verified founder biography, high-resolution portrait, and Board of Trustees roster',
    'Audited beneficiary counts, meal counts, and programme impact statistics',
    'Actual foundation logo vector (SVG/PNG) and brand colour confirmation',
    'Verified documentary photographs and signed beneficiary media consent releases',
    'Real bank account details (NEFT/RTGS) and UPI QR for Phase 2 live gateway integration',
    'Audited Annual Reports and Balance Sheets for the last 3 financial years',
  ],
};
