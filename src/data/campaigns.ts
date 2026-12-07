export interface Campaign {
  id: string;
  slug: string;
  title: string;
  category: 'Education' | 'Nutrition & Health' | 'Shelter & Care' | 'Women Empowerment' | 'Emergency Relief';
  status: 'Active' | 'Urgent' | 'Completed (Demo)';
  summary: string;
  description: string;
  goalAmount: number;
  raisedAmount: number;
  supportersCount: number;
  unitBreakdown: string;
  deadlineLabel: string;
  image: string;
  isDemo: boolean;
}

export const CAMPAIGNS: Campaign[] = [
  {
    id: 'camp-school-kits',
    slug: 'school-kits-2026',
    title: 'Annual School Kits & Foundational Learning Drive',
    category: 'Education',
    status: 'Urgent',
    summary:
      'Equipping children in partner bridge centres with sturdy school bags, notebooks, geometry kits, and solar reading lamps.',
    description:
      'Demonstration campaign: Every child entering the academic term deserves complete learning tools without burdening daily-wage families. Each ₹750 kit covers one full academic year of stationery and textbooks.',
    goalAmount: 375000,
    raisedAmount: 248500,
    supportersCount: 142,
    unitBreakdown: '₹750 equips 1 student for a full school year',
    deadlineLabel: 'Phase 1 Demo Target',
    image: '/images/prog-education.jpg',
    isDemo: true,
  },
  {
    id: 'camp-nutrition',
    slug: 'daily-midday-nutrition',
    title: 'Warm Meals & Maternal Nutrition Support',
    category: 'Nutrition & Health',
    status: 'Active',
    summary:
      'Sustaining protein-rich midday meals at learning centres and iron-fortified nutrition packs for expectant mothers.',
    description:
      'Demonstration campaign: Consistent nourishment improves classroom focus, haemoglobin levels, and overall child immunity. Contributions fund fresh local grains, pulses, seasonal fruit, and clinical follow-ups.',
    goalAmount: 500000,
    raisedAmount: 312000,
    supportersCount: 186,
    unitBreakdown: '₹2,500 sustains nutrition support for 1 child for a year',
    deadlineLabel: 'Ongoing Annual Fund (Demo)',
    image: '/images/prog-healthcare.jpg',
    isDemo: true,
  },
  {
    id: 'camp-care-home',
    slug: 'residential-care-home-support',
    title: 'Safe Residential Care & After-School Library',
    category: 'Shelter & Care',
    status: 'Active',
    summary:
      'Supporting safe accommodation, healthcare monitoring, and library resources for orphaned and vulnerable children.',
    description:
      'Demonstration campaign: Helps sustain round-the-clock caregivers, utility costs, academic tutoring, and holistic co-curricular programmes inside our residential care spaces.',
    goalAmount: 750000,
    raisedAmount: 420000,
    supportersCount: 94,
    unitBreakdown: '₹2,500 covers 1 month of residential care & tutoring',
    deadlineLabel: 'FY 2026–27 Demo Goal',
    image: '/images/prog-carehome.jpg',
    isDemo: true,
  },
  {
    id: 'camp-women-toolkits',
    slug: 'women-livelihood-toolkits',
    title: 'Tailoring & Micro-Enterprise Toolkits for Women',
    category: 'Women Empowerment',
    status: 'Active',
    summary:
      'Providing certified vocational graduates with sewing machines and starter fabric kits to launch home-based income.',
    description:
      'Demonstration campaign: Bridges training to income by placing reliable equipment directly in the hands of graduating women artisans alongside cooperative order linkages.',
    goalAmount: 340000,
    raisedAmount: 195500,
    supportersCount: 68,
    unitBreakdown: '₹8,500 funds 1 complete tailoring machine & starter kit',
    deadlineLabel: 'Cohort 4 Demo Goal',
    image: '/images/prog-livelihood.jpg',
    isDemo: true,
  },
  {
    id: 'camp-monsoon-relief',
    slug: 'community-relief-kits',
    title: 'Seasonal Hygiene & Dry-Ration Relief Fund',
    category: 'Emergency Relief',
    status: 'Completed (Demo)',
    summary:
      'Rapid-response dry-ration, clean drinking water, and family hygiene kits for flood-affected rural households.',
    description:
      'Demonstration completed campaign showing how past emergency appeals and audited distribution summaries appear on the platform.',
    goalAmount: 200000,
    raisedAmount: 204000,
    supportersCount: 119,
    unitBreakdown: '₹1,000 provides 1 family emergency ration & hygiene pack',
    deadlineLabel: 'Completed Sample Appeal',
    image: '/images/volunteer-field.jpg',
    isDemo: true,
  },
];
