export interface GalleryItem {
  id: string;
  title: string;
  category: 'Education' | 'Care Home' | 'Health & Nutrition' | 'Livelihoods' | 'Volunteering';
  caption: string;
  dateLabel: string;
  image: string;
  isPlaceholderMedia: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Morning Courtyard Study Circle',
    category: 'Education',
    caption: 'Illustrative placeholder photograph depicting collaborative peer reading in an outdoor community courtyard.',
    dateLabel: 'Illustrative Visual',
    image: '/images/hero-community.jpg',
    isPlaceholderMedia: true,
  },
  {
    id: 'gal-2',
    title: 'Foundational Literacy Mentorship',
    category: 'Education',
    caption: 'Illustrative placeholder photograph showing small-group remedial learning and teacher guidance.',
    dateLabel: 'Illustrative Visual',
    image: '/images/prog-education.jpg',
    isPlaceholderMedia: true,
  },
  {
    id: 'gal-3',
    title: 'Shared Meals & Library Hour',
    category: 'Care Home',
    caption: 'Illustrative placeholder photograph representing warm, dignified residential dining and reading rooms.',
    dateLabel: 'Illustrative Visual',
    image: '/images/prog-carehome.jpg',
    isPlaceholderMedia: true,
  },
  {
    id: 'gal-4',
    title: 'Community Wellness & Nutrition Desk',
    category: 'Health & Nutrition',
    caption: 'Illustrative placeholder photograph representing preventive health checkups and nutrition support.',
    dateLabel: 'Illustrative Visual',
    image: '/images/prog-healthcare.jpg',
    isPlaceholderMedia: true,
  },
  {
    id: 'gal-5',
    title: 'Artisan Tailoring & Collective Workshop',
    category: 'Livelihoods',
    caption: 'Illustrative placeholder photograph depicting women trainees building vocational independence.',
    dateLabel: 'Illustrative Visual',
    image: '/images/prog-livelihood.jpg',
    isPlaceholderMedia: true,
  },
  {
    id: 'gal-6',
    title: 'Student Portrait — Stories of Resilience',
    category: 'Education',
    caption: 'Illustrative placeholder portrait used in Stories of Change editorial layout.',
    dateLabel: 'Illustrative Visual',
    image: '/images/story-student.jpg',
    isPlaceholderMedia: true,
  },
  {
    id: 'gal-7',
    title: 'Weekend Sapling & Kit Packing Drive',
    category: 'Volunteering',
    caption: 'Illustrative placeholder photograph depicting community elders and youth volunteers working side by side.',
    dateLabel: 'Illustrative Visual',
    image: '/images/volunteer-field.jpg',
    isPlaceholderMedia: true,
  },
];
