export interface DemoDonationRecord {
  id: string;
  receiptNo: string;
  donorName: string;
  email: string;
  campaign: string;
  amount: number;
  mode: 'UPI (Demo)' | 'Card (Demo)' | 'NEFT (Demo)';
  date: string;
  status: 'Simulated' | 'Pending Verification' | 'Receipt Issued (Demo)';
  anonymous: boolean;
}

export interface DemoDonorProfile {
  id: string;
  name: string;
  city: string;
  type: 'Individual' | 'Corporate CSR' | 'Recurring Patron';
  totalSimulated: number;
  donationsCount: number;
  panProvided: boolean;
  lastContribution: string;
}

export const DEMO_DONATIONS: DemoDonationRecord[] = [
  {
    id: 'don-101',
    receiptNo: 'DEMO-2026-0041',
    donorName: 'Aarav Kulkarni [Demo Donor]',
    email: 'aarav.demo@example.org',
    campaign: 'Annual School Kits & Foundational Learning Drive',
    amount: 7200,
    mode: 'UPI (Demo)',
    date: '2026-12-04',
    status: 'Simulated',
    anonymous: false,
  },
  {
    id: 'don-102',
    receiptNo: 'DEMO-2026-0040',
    donorName: 'Anonymous Supporter',
    email: 'supporter.demo@example.org',
    campaign: 'Warm Meals & Maternal Nutrition Support',
    amount: 15000,
    mode: 'NEFT (Demo)',
    date: '2026-12-02',
    status: 'Receipt Issued (Demo)',
    anonymous: true,
  },
  {
    id: 'don-103',
    receiptNo: 'DEMO-2026-0039',
    donorName: 'Meera Deshpande [Demo Donor]',
    email: 'meera.demo@example.org',
    campaign: 'Tailoring & Micro-Enterprise Toolkits for Women',
    amount: 8500,
    mode: 'Card (Demo)',
    date: '2026-11-29',
    status: 'Receipt Issued (Demo)',
    anonymous: false,
  },
  {
    id: 'don-104',
    receiptNo: 'DEMO-2026-0038',
    donorName: 'Horizon Tech CSR Trust [Demo]',
    email: 'csr.demo@example.org',
    campaign: 'Safe Residential Care & After-School Library',
    amount: 75000,
    mode: 'NEFT (Demo)',
    date: '2026-11-25',
    status: 'Pending Verification',
    anonymous: false,
  },
  {
    id: 'don-105',
    receiptNo: 'DEMO-2026-0037',
    donorName: 'Rohan Nair [Demo Donor]',
    email: 'rohan.demo@example.org',
    campaign: 'General Foundation Fund',
    amount: 2500,
    mode: 'UPI (Demo)',
    date: '2026-11-21',
    status: 'Simulated',
    anonymous: false,
  },
  {
    id: 'don-106',
    receiptNo: 'DEMO-2026-0036',
    donorName: 'Sunita Rao [Demo Donor]',
    email: 'sunita.demo@example.org',
    campaign: 'Annual School Kits & Foundational Learning Drive',
    amount: 3000,
    mode: 'Card (Demo)',
    date: '2026-11-18',
    status: 'Receipt Issued (Demo)',
    anonymous: false,
  },
];

export const DEMO_DONORS: DemoDonorProfile[] = [
  {
    id: 'dnr-1',
    name: 'Horizon Tech CSR Trust [Demo]',
    city: 'Bengaluru [Sample]',
    type: 'Corporate CSR',
    totalSimulated: 250000,
    donationsCount: 3,
    panProvided: true,
    lastContribution: '2026-11-25',
  },
  {
    id: 'dnr-2',
    name: 'Aarav Kulkarni [Demo]',
    city: 'Hubballi [Sample]',
    type: 'Recurring Patron',
    totalSimulated: 21600,
    donationsCount: 4,
    panProvided: true,
    lastContribution: '2026-12-04',
  },
  {
    id: 'dnr-3',
    name: 'Meera Deshpande [Demo]',
    city: 'Pune [Sample]',
    type: 'Individual',
    totalSimulated: 8500,
    donationsCount: 1,
    panProvided: false,
    lastContribution: '2026-11-29',
  },
  {
    id: 'dnr-4',
    name: 'Sunita Rao [Demo]',
    city: 'Mysuru [Sample]',
    type: 'Recurring Patron',
    totalSimulated: 12000,
    donationsCount: 4,
    panProvided: true,
    lastContribution: '2026-11-18',
  },
  {
    id: 'dnr-5',
    name: 'Rohan Nair [Demo]',
    city: 'Kochi [Sample]',
    type: 'Individual',
    totalSimulated: 2500,
    donationsCount: 1,
    panProvided: false,
    lastContribution: '2026-11-21',
  },
];

export const DEMO_CONTENT_SECTIONS = [
  { key: 'home_hero', title: 'Homepage Hero Headline & Photography', status: 'Draft / Placeholder', updatedAt: 'Phase 1 Build' },
  { key: 'impact_stats', title: 'Impact Counter Metrics', status: 'Awaiting Client Audit', updatedAt: 'Phase 1 Build' },
  { key: 'founder_bio', title: 'Founder Story & Leadership Bios', status: 'Awaiting Client Copy', updatedAt: 'Phase 1 Build' },
  { key: 'compliance_docs', title: '12A / 80G / CSR-1 Certificates', status: 'Awaiting PDF Upload', updatedAt: 'Phase 1 Build' },
  { key: 'bank_details', title: 'Direct Bank & Razorpay/Cashfree Config', status: 'Deferred to Phase 2', updatedAt: 'Phase 1 Build' },
];
