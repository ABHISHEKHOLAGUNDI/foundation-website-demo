export interface Programme {
  slug: string;
  id: string;
  title: string;
  category: 'Education' | 'Healthcare & Nutrition' | 'Residential Care' | 'Women Empowerment' | 'Community Outreach';
  tagline: string;
  summary: string;
  overview: string;
  location: string;
  beneficiaryFocus: string;
  image: string;
  imageNote: string;
  objectives: string[];
  keyActivities: string[];
  demoMetrics: {
    label: string;
    value: string;
    note: string;
  }[];
  csrScheduleVII: string;
  sdgGoals: string[];
  supportUnits: {
    amount: number;
    label: string;
  }[];
}

export const PROGRAMMES: Programme[] = [
  {
    slug: 'holistic-learning-centres',
    id: 'prog-edu',
    title: 'Anjandri Learning & Bridge Centres',
    category: 'Education',
    tagline: 'Safe, joyful classrooms closing foundational literacy and numeracy gaps.',
    summary:
      'After-school and bridge learning centres providing remedial instruction, school supplies, digital literacy, and mentorship for first-generation learners.',
    overview:
      'Demonstration programme narrative: Many children from low-income and migrant households face steep learning gaps or risk dropping out before secondary school. Our Learning & Bridge Centres pair small-group foundational instruction with warm midday nutrition, library access, and parent engagement so children stay enrolled and confident.',
    location: '[Cluster Centres — Location Pending Client Confirmation]',
    beneficiaryFocus: 'Children aged 5–16 from underserved and migrant families',
    image: '/images/prog-education.jpg',
    imageNote: 'Illustrative placeholder photograph for Phase 1 layout',
    objectives: [
      'Strengthen grade-level reading, writing, and foundational mathematics.',
      'Prevent school dropouts through consistent academic mentoring and family counselling.',
      'Introduce hands-on science, digital literacy, and creative arts.',
      'Equip every student with annual school kits, uniforms, and exam guidance.',
    ],
    keyActivities: [
      'Daily 3-hour structured remedial and enrichment sessions',
      'Diagnostic baseline and quarterly learning outcome assessments',
      'Annual School Kit and library book distribution drives',
      'Parent-teacher circles to encourage girls’ secondary education',
    ],
    demoMetrics: [
      { label: 'Active Learners (Demo)', value: '[XXX Students]', note: 'Pending MIS verification' },
      { label: 'Learning Centres (Demo)', value: '[X Centres]', note: 'Pending site list' },
      { label: 'Annual Retention Rate (Demo)', value: '[XX%]', note: 'Pending academic audit' },
    ],
    csrScheduleVII: 'Schedule VII (ii) — Promoting education, including special education and vocation skills',
    sdgGoals: ['SDG 4: Quality Education', 'SDG 10: Reduced Inequalities'],
    supportUnits: [
      { amount: 750, label: 'Sponsor 1 Complete School Kit' },
      { amount: 3600, label: 'Sponsor 6 Months of Learning Centre Support' },
      { amount: 7200, label: 'Sponsor 1 Child’s Education for a Full Year' },
    ],
  },
  {
    slug: 'safe-shelter-and-care-home',
    id: 'prog-care',
    title: 'Dignified Residential Care & Nutrition Home',
    category: 'Residential Care',
    tagline: 'A warm, stigma-free home offering shelter, nourishment, healthcare, and belonging.',
    summary:
      'Comprehensive residential support for orphaned, vulnerable, and medically fragile children with round-the-clock care, schooling, and emotional wellbeing.',
    overview:
      'Demonstration programme narrative: Children facing severe family distress, orphanhood, or chronic medical challenges require more than temporary relief—they need a stable, loving home. This programme provides safe accommodation, balanced daily meals, regular paediatric monitoring, counselling, and pathways to higher education and independent adulthood.',
    location: '[Residential Campus — Location Pending Client Confirmation]',
    beneficiaryFocus: 'Orphaned, semi-orphaned, and medically vulnerable children',
    image: '/images/prog-carehome.jpg',
    imageNote: 'Illustrative placeholder photograph for Phase 1 layout',
    objectives: [
      'Provide safe, hygienic residential care compliant with child safeguarding standards.',
      'Deliver nutritionist-planned daily meals and timely medical checkups.',
      'Foster emotional resilience through trauma-informed counselling and mentorship.',
      'Support youth transition after age 18 via vocational and college scholarships.',
    ],
    keyActivities: [
      'Nutritious breakfast, lunch, evening snack, and dinner programmes',
      'Monthly paediatric, dental, and mental wellness consultations',
      'Dedicated study hours, sports, music, and life-skills workshops',
      'Aftercare career readiness and independent living stipends',
    ],
    demoMetrics: [
      { label: 'Resident Children (Demo)', value: '[XX Residents]', note: 'Pending verified roster' },
      { label: 'Daily Meals Served (Demo)', value: '[XXX / day]', note: 'Pending kitchen log' },
      { label: 'Safeguarding Audits (Demo)', value: '[Quarterly]', note: 'Pending policy upload' },
    ],
    csrScheduleVII: 'Schedule VII (i) & (iii) — Eradicating hunger, malnutrition & setting up care homes for orphans',
    sdgGoals: ['SDG 2: Zero Hunger', 'SDG 3: Good Health & Well-Being'],
    supportUnits: [
      { amount: 2500, label: 'Sponsor 1 Month of Holistic Child Care' },
      { amount: 4500, label: 'Sponsor a Full Day of Meals at the Home' },
      { amount: 30000, label: 'Sponsor a Child’s Complete Annual Care' },
    ],
  },
  {
    slug: 'community-health-and-nutrition',
    id: 'prog-health',
    title: 'Preventive Healthcare & Nutrition Outreach',
    category: 'Healthcare & Nutrition',
    tagline: 'Bringing primary screenings, maternal nutrition, and essential medicines to the doorstep.',
    summary:
      'Mobile medical camps, anaemia and maternal nutrition support, health awareness workshops, and referral linkages with public hospitals.',
    overview:
      'Demonstration programme narrative: Preventable illnesses and untreated nutritional deficiencies trap families in cycles of lost wages and medical debt. Our field health teams partner with volunteer doctors and community health workers to bring screenings, iron/nutrition kits, and chronic-care adherence support directly into underserved settlements.',
    location: '[Target Wards & Villages — Pending Client Confirmation]',
    beneficiaryFocus: 'Expectant mothers, young children, elderly residents, and daily-wage households',
    image: '/images/prog-healthcare.jpg',
    imageNote: 'Illustrative placeholder photograph for Phase 1 layout',
    objectives: [
      'Conduct regular general health, vision, and maternal-child wellness camps.',
      'Reduce childhood malnutrition and anaemia through targeted supplement packs.',
      'De-stigmatise chronic health conditions through empathetic community education.',
      'Connect high-risk patients to subsidised tertiary hospital care.',
    ],
    keyActivities: [
      'Bi-monthly mobile medical and diagnostic screening camps',
      'Monthly dry-ration and high-protein nutrition kits for vulnerable families',
      'Adolescent menstrual hygiene and preventive wellness sessions',
      'Community blood donation awareness and emergency referral desk',
    ],
    demoMetrics: [
      { label: 'Health Camps Held (Demo)', value: '[XX Camps]', note: 'Pending medical log' },
      { label: 'Screenings Completed (Demo)', value: '[X,XXX+]', note: 'Pending clinic tally' },
      { label: 'Nutrition Kits Distributed (Demo)', value: '[XXX / mo]', note: 'Pending inventory audit' },
    ],
    csrScheduleVII: 'Schedule VII (i) — Promoting preventive healthcare, sanitation & eradicating malnutrition',
    sdgGoals: ['SDG 3: Good Health & Well-Being', 'SDG 2: Zero Hunger'],
    supportUnits: [
      { amount: 1500, label: 'Sponsor Monthly Nutrition Kit for 1 Family' },
      { amount: 2000, label: 'Sponsor Essential Medicines for 1 Month' },
      { amount: 15000, label: 'Co-Sponsor a Village Health Screening Camp' },
    ],
  },
  {
    slug: 'women-livelihood-collective',
    id: 'prog-women',
    title: 'Women’s Skill & Livelihood Collective',
    category: 'Women Empowerment',
    tagline: 'Practical vocational training and micro-enterprise pathways for financial independence.',
    summary:
      'Certified tailoring, artisanal food processing, financial literacy, and self-help micro-enterprise incubation for women.',
    overview:
      'Demonstration programme narrative: When women earn steady, dignified income, household nutrition and children’s school attendance rise immediately. Our Livelihood Collective provides 3-to-6-month hands-on training in garment making, community kitchens, and digital bookkeeping, paired with market linkages and collective savings support.',
    location: '[Skill Training Hub — Location Pending Client Confirmation]',
    beneficiaryFocus: 'Single mothers, rural youth, and women from economically vulnerable households',
    image: '/images/prog-livelihood.jpg',
    imageNote: 'Illustrative placeholder photograph for Phase 1 layout',
    objectives: [
      'Train women in marketable vocational trades with certified proficiency.',
      'Build confidence in household budgeting, banking, and digital payments.',
      'Facilitate sewing machine toolkits and collective order fulfilment.',
      'Create safe, local employment opportunities that respect caregiving responsibilities.',
    ],
    keyActivities: [
      'Batch-based tailoring, embroidery, and eco-bag production workshops',
      'Financial inclusion, UPI/banking literacy, and micro-business mentoring',
      'B2B corporate gifting and school uniform stitching partnerships',
      'Women’s Self-Help Group (SHG) peer leadership circles',
    ],
    demoMetrics: [
      { label: 'Women Trained (Demo)', value: '[XXX Artisans]', note: 'Pending cohort tally' },
      { label: 'Enterprise Units Formed (Demo)', value: '[XX Collectives]', note: 'Pending SHG registry' },
      { label: 'Placement / Self-Earning (Demo)', value: '[XX%]', note: 'Pending tracer study' },
    ],
    csrScheduleVII: 'Schedule VII (ii) & (iii) — Promoting gender equality, empowering women & livelihood enhancement',
    sdgGoals: ['SDG 5: Gender Equality', 'SDG 8: Decent Work & Economic Growth'],
    supportUnits: [
      { amount: 3000, label: 'Sponsor Vocational Training Materials for 1 Woman' },
      { amount: 8500, label: 'Sponsor a Tailoring Toolkit & Machine Grant' },
      { amount: 25000, label: 'Sponsor a Full Livelihood Training Cohort Seat' },
    ],
  },
  {
    slug: 'digital-literacy-and-youth-fellowship',
    id: 'prog-youth',
    title: 'Youth Digital Literacy & Career Readiness',
    category: 'Education',
    tagline: 'Equipping rural and semi-urban youth with computer skills, English fluency, and career pathways.',
    summary:
      'Computer labs, coding fundamentals, communication workshops, and scholarship mentoring for high-school and college youth.',
    overview:
      'Demonstration programme narrative: Access to technology should not depend on a student’s postcode. Our digital labs and mobile learning stations bring structured computer training, resume workshops, and career counselling to government-school students preparing for higher studies or formal employment.',
    location: '[Digital Labs & Partner Schools — Pending Client Confirmation]',
    beneficiaryFocus: 'Adolescents and youth aged 14–22 in underserved schools',
    image: '/images/hero-community.jpg',
    imageNote: 'Illustrative placeholder photograph for Phase 1 layout',
    objectives: [
      'Bridge the urban-rural digital divide with practical workstation access.',
      'Build workplace readiness: office tools, English communication, and digital safety.',
      'Connect meritorious low-income students to college scholarships and apprenticeships.',
    ],
    keyActivities: [
      'Weekly computer lab modules in partner government schools',
      'Youth Social Responsibility leadership & civic volunteering clubs',
      '1-on-1 career mentorship with corporate employee volunteers',
    ],
    demoMetrics: [
      { label: 'Youth Enrolled (Demo)', value: '[XXX Students]', note: 'Pending batch records' },
      { label: 'Workstations Active (Demo)', value: '[XX Systems]', note: 'Pending asset register' },
      { label: 'Scholarships Guided (Demo)', value: '[XX Youth]', note: 'Pending annual log' },
    ],
    csrScheduleVII: 'Schedule VII (ii) — Employment enhancing vocation skills & digital education',
    sdgGoals: ['SDG 4: Quality Education', 'SDG 8: Decent Work'],
    supportUnits: [
      { amount: 1800, label: 'Sponsor 1 Student’s Annual Digital Lab Access' },
      { amount: 12000, label: 'Sponsor a Refurbished Student Workstation' },
      { amount: 40000, label: 'Equip a School Smart-Classroom Module' },
    ],
  },
  {
    slug: 'community-relief-and-outreach',
    id: 'prog-community',
    title: 'Community Resilience & Emergency Relief',
    category: 'Community Outreach',
    tagline: 'Standing with vulnerable families through social protection linkages and crisis relief.',
    summary:
      'Social welfare entitlement camps, flood/crisis dry-ration drives, winter blanket support, and community awareness dialogues.',
    overview:
      'Demonstration programme narrative: Many marginalised families miss out on vital government healthcare, pension, and scholarship entitlements simply due to missing paperwork or lack of guidance. Our community outreach desks bridge this last mile while maintaining rapid-response readiness during seasonal floods or family emergencies.',
    location: '[District Outreach Network — Pending Client Confirmation]',
    beneficiaryFocus: 'Low-income families, elderly citizens, and crisis-affected neighbourhoods',
    image: '/images/volunteer-field.jpg',
    imageNote: 'Illustrative placeholder photograph for Phase 1 layout',
    objectives: [
      'Assist households in accessing rightful public welfare schemes and ID documents.',
      'Deliver swift, dignified dry-ration and hygiene relief during local emergencies.',
      'Mobilise local volunteers and youth around community solidarity.',
    ],
    keyActivities: [
      'Monthly civic-entitlement helpdesks in underserved wards',
      'Seasonal nutrition, blanket, and school-kit outreach drives',
      'Community awareness dialogues on health, sanitation, and child rights',
    ],
    demoMetrics: [
      { label: 'Families Assisted (Demo)', value: '[X,XXX+]', note: 'Pending outreach log' },
      { label: 'Active Volunteers (Demo)', value: '[XXX+]', note: 'Pending volunteer database' },
      { label: 'Entitlement Linkages (Demo)', value: '[XXX Cases]', note: 'Pending case register' },
    ],
    csrScheduleVII: 'Schedule VII (i), (x) & (xii) — Rural development & disaster/relief management',
    sdgGoals: ['SDG 1: No Poverty', 'SDG 11: Sustainable Communities'],
    supportUnits: [
      { amount: 1000, label: 'Sponsor 1 Emergency Family Ration Kit' },
      { amount: 2500, label: 'Sponsor Winter Care Kits for 5 Elders' },
      { amount: 10000, label: 'Support a Neighbourhood Entitlement Camp' },
    ],
  },
];
