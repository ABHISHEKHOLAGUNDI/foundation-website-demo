export interface ComplianceDoc {
  id: string;
  title: string;
  category: 'Statutory Registration' | 'Tax Exemption' | 'Annual Report' | 'Governance Policy';
  status: 'Placeholder — Awaiting Client Upload' | 'Template Ready';
  referenceCode: string;
  description: string;
}

export interface FundAllocationItem {
  label: string;
  percentage: number;
  color: string;
  note: string;
}

export const COMPLIANCE_DOCUMENTS: ComplianceDoc[] = [
  {
    id: 'doc-trust',
    title: 'Trust Deed / Section 8 Certificate of Incorporation',
    category: 'Statutory Registration',
    status: 'Placeholder — Awaiting Client Upload',
    referenceCode: '[Reg. No. Pending]',
    description: 'Primary legal registration establishing Anjandri Foundation as a non-profit entity.',
  },
  {
    id: 'doc-12a',
    title: 'Section 12A / 12AB Income Tax Registration',
    category: 'Statutory Registration',
    status: 'Placeholder — Awaiting Client Upload',
    referenceCode: '[12A URN Pending]',
    description: 'Income tax exemption certificate confirming charitable non-profit status.',
  },
  {
    id: 'doc-80g',
    title: 'Section 80G Tax Exemption Certificate',
    category: 'Tax Exemption',
    status: 'Placeholder — Awaiting Client Upload',
    referenceCode: '[80G URN Pending]',
    description: 'Enables eligible Indian donors to claim tax deductions under Section 80G.',
  },
  {
    id: 'doc-csr1',
    title: 'MCA Form CSR-1 Registration',
    category: 'Statutory Registration',
    status: 'Placeholder — Awaiting Client Upload',
    referenceCode: '[CSR-1 ID Pending]',
    description: 'Mandatory Ministry of Corporate Affairs registration for executing CSR projects.',
  },
  {
    id: 'doc-darpan',
    title: 'NITI Aayog NGO Darpan Unique ID',
    category: 'Statutory Registration',
    status: 'Placeholder — Awaiting Client Upload',
    referenceCode: '[Darpan ID Pending]',
    description: 'National portal registration for transparent voluntary sector reporting.',
  },
  {
    id: 'doc-ar-25',
    title: 'Annual Impact & Audited Financial Report (Sample Layout)',
    category: 'Annual Report',
    status: 'Template Ready',
    referenceCode: 'FY [20XX–XX Demo]',
    description: 'Structured summary of programme outcomes, audited receipts & payments, and trustee disclosures.',
  },
  {
    id: 'doc-safeguard',
    title: 'Child Protection & Safeguarding Policy',
    category: 'Governance Policy',
    status: 'Template Ready',
    referenceCode: 'Policy v1.0 (Draft)',
    description: 'Zero-tolerance safeguarding charter governing residential care, classrooms, and field volunteers.',
  },
  {
    id: 'doc-posh-abac',
    title: 'POSH, Conflict of Interest & Anti-Bribery Charter',
    category: 'Governance Policy',
    status: 'Template Ready',
    referenceCode: 'Policy v1.0 (Draft)',
    description: 'Institutional ethics, whistleblower protection, and equal opportunity guidelines.',
  },
];

export const DEMO_FUND_ALLOCATION: FundAllocationItem[] = [
  {
    label: 'Education & Learning Centres',
    percentage: 38,
    color: '#1E4D3B',
    note: 'Sample illustration — replace with audited schedule',
  },
  {
    label: 'Healthcare & Daily Nutrition',
    percentage: 27,
    color: '#C2592B',
    note: 'Sample illustration — replace with audited schedule',
  },
  {
    label: 'Residential Care & Safeguarding',
    percentage: 19,
    color: '#C98A1B',
    note: 'Sample illustration — replace with audited schedule',
  },
  {
    label: 'Women Livelihoods & Community Relief',
    percentage: 10,
    color: '#4A7C66',
    note: 'Sample illustration — replace with audited schedule',
  },
  {
    label: 'Governance, Audit & Administration',
    percentage: 6,
    color: '#7D7465',
    note: 'Sample illustration — replace with audited schedule',
  },
];
