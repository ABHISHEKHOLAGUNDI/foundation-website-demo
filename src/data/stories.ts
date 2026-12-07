export interface StoryItem {
  id: string;
  slug: string;
  title: string;
  beneficiaryName: string;
  ageOrRole: string;
  programme: string;
  location: string;
  excerpt: string;
  fullStory: string[];
  outcomeHighlight: string;
  image: string;
  isDemo: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  category: 'Donor' | 'CSR Partner' | 'Volunteer' | 'Parent';
  isDemo: boolean;
}

export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  category: 'Press Coverage' | 'Field Update' | 'Partnership' | 'Event';
  source: string;
  summary: string;
  readTime: string;
  image: string;
  isDemo: boolean;
}

export const STORIES_OF_CHANGE: StoryItem[] = [
  {
    id: 'story-1',
    slug: 'kavya-bridge-to-board-exams',
    title: 'From Missed School Terms to Leading Her Class',
    beneficiaryName: 'Kavya S. (Illustrative Story)',
    ageOrRole: 'Class 9 Student, Bridge Learning Cohort',
    programme: 'Anjandri Learning & Bridge Centres',
    location: 'Partner Learning Cluster',
    excerpt:
      'After two disrupted academic years following family migration, structured evening mentoring and science lab access helped Kavya regain confidence and top her school term.',
    fullStory: [
      'When Kavya’s family relocated for seasonal construction work, she had already missed nearly eight months of formal schooling. Shy and hesitant to speak in class, she was close to leaving school entirely to help with household chores.',
      'Through the neighbourhood Anjandri Learning Centre, teachers conducted a gentle diagnostic assessment and placed her in a supportive small-group bridge cohort. Daily hot meals, a personal set of textbooks, and encouragement from female mentors gradually rebuilt her curiosity.',
      'Within eighteen months, Kavya not only rejoined regular school at grade level—she began mentoring younger learners in reading circles and aims to study nursing after Class 12.',
    ],
    outcomeHighlight: 'Re-enrolled in mainstream Class 9 with 94% attendance*',
    image: '/images/story-student.jpg',
    isDemo: true,
  },
  {
    id: 'story-2',
    slug: 'rekha-collective-stitching-independence',
    title: 'Building a Collective Workshop, One Stitch at a Time',
    beneficiaryName: 'Rekha Devi (Illustrative Story)',
    ageOrRole: 'Artisan & Peer Trainer, Women’s Livelihood Collective',
    programme: 'Women’s Skill & Livelihood Collective',
    location: 'Skill Hub',
    excerpt:
      'Equipped with industrial tailoring skills and cooperative order access, Rekha transitioned from irregular daily-wage labour to a steady monthly income and savings group leadership.',
    fullStory: [
      'Before joining the 16-week vocational cohort, Rekha worked unpredictable agricultural shifts that left her family vulnerable whenever work dried up during monsoon months.',
      'At the Anjandri Livelihood Hub, she mastered pattern-making, quality finishing for school uniforms, and digital UPI accounting. With a shared micro-toolkit grant, she and four peers fulfilled their first bulk order of cotton tote bags and student uniforms.',
      'Today, Rekha earns a dependable livelihood close to home while mentoring incoming trainees in her neighbourhood.',
    ],
    outcomeHighlight: 'Now leads a 6-woman stitching collective*',
    image: '/images/prog-livelihood.jpg',
    isDemo: true,
  },
  {
    id: 'story-3',
    slug: 'nutrition-and-early-care-milestone',
    title: 'Early Screening That Protected a Child’s Sight and Health',
    beneficiaryName: 'Arjun & Meena (Illustrative Story)',
    ageOrRole: 'Community Health Camp Beneficiaries',
    programme: 'Preventive Healthcare & Nutrition Outreach',
    location: 'Outreach Ward',
    excerpt:
      'A routine weekend mobile clinic caught severe childhood anaemia and a treatable vision issue early—leading to full recovery through coordinated hospital follow-up.',
    fullStory: [
      'Seven-year-old Arjun struggled to copy lessons from the blackboard and frequently fell ill. His parents could not afford to miss a day’s wages to queue at a distant district clinic.',
      'During an Anjandri weekend screening camp held right inside their settlement, volunteer clinicians identified moderate anaemia and refractive vision need. Our health coordinator arranged free corrective spectacles and three months of nutrition supplementation.',
      'Within one school term, Arjun’s energy, appetite, and classroom participation transformed remarkably.',
    ],
    outcomeHighlight: 'Full haemoglobin recovery & corrective eyewear provided*',
    image: '/images/prog-healthcare.jpg',
    isDemo: true,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'What stood out during our site visit was the calm, respectful atmosphere inside the learning rooms and the clarity of quarterly utilisation reports. [Demonstration CSR Testimonial]',
    author: '[CSR Head Name — Placeholder]',
    role: 'CSR & Sustainability Lead, [Partner Organisation Placeholder]',
    category: 'CSR Partner',
    isDemo: true,
  },
  {
    id: 'test-2',
    quote:
      'Volunteering Saturday mornings to teach spoken English and spreadsheet basics has been deeply grounding. The children’s curiosity pushes every mentor to give their best. [Demonstration Volunteer Testimonial]',
    author: '[Volunteer Name — Placeholder]',
    role: 'Weekend Teaching Volunteer',
    category: 'Volunteer',
    isDemo: true,
  },
  {
    id: 'test-3',
    quote:
      'Knowing exactly which school kit and nutrition cycle our family contribution supports gives us complete confidence to donate every year. [Demonstration Donor Testimonial]',
    author: '[Recurring Donor Name — Placeholder]',
    role: 'Individual Supporter',
    category: 'Donor',
    isDemo: true,
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Back-to-School Drive Distributes Learning Kits Across Partner Cluster Schools',
    date: 'Nov 2026',
    category: 'Field Update',
    source: 'Anjandri Field Dispatch',
    summary:
      'Volunteers, local teachers, and community parents came together ahead of the new term to distribute notebooks, geometry sets, and solar study lamps.',
    readTime: '3 min read',
    image: '/images/prog-education.jpg',
    isDemo: true,
  },
  {
    id: 'news-2',
    title: 'Annual Preventive Health & Nutrition Camp Concludes with Referral Partnerships',
    date: 'Oct 2026',
    category: 'Press Coverage',
    source: 'Regional Health Desk',
    summary:
      'Local paediatricians and community health workers collaborated to screen children and mothers while distributing iron-rich nutrition packs.',
    readTime: '4 min read',
    image: '/images/prog-healthcare.jpg',
    isDemo: true,
  },
  {
    id: 'news-3',
    title: 'New Women’s Artisanal Tailoring Batch Celebrates Graduation & Toolkit Handover',
    date: 'Sep 2026',
    category: 'Event',
    source: 'Anjandri Livelihood Hub',
    summary:
      'Graduating trainees showcased stitched garments and eco-friendly conference bags ready for institutional CSR procurement.',
    readTime: '3 min read',
    image: '/images/prog-livelihood.jpg',
    isDemo: true,
  },
  {
    id: 'news-4',
    title: 'Expanding Digital Literacy Workstations Through Workplace Volunteering',
    date: 'Aug 2026',
    category: 'Partnership',
    source: 'CSR & Community Desk',
    summary:
      'Corporate volunteers mentored secondary students on safe internet use, presentation skills, and scholarship applications.',
    readTime: '5 min read',
    image: '/images/volunteer-field.jpg',
    isDemo: true,
  },
];
