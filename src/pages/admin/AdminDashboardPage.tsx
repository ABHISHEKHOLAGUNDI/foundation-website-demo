import { useState, useMemo, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  CheckCircle2,
  FileText,
  FolderKanban,
  HeartHandshake,
  Image as ImageIcon,
  LayoutDashboard,
  Lock,
  LogOut,
  Megaphone,
  Menu,
  Plus,
  Search,
  Settings,
  ShieldAlert,
  Users,
  X,
} from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { LogoMark } from '../../components/LogoMark';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { Modal } from '../../components/Modal';
import { PROGRAMMES } from '../../data/programmes';
import { STORIES_OF_CHANGE } from '../../data/stories';
import { GALLERY_ITEMS } from '../../data/gallery';
import { CAMPAIGNS } from '../../data/campaigns';
import { COMPLIANCE_DOCUMENTS } from '../../data/transparency';
import { FOUNDATION_CONFIG } from '../../data/foundationConfig';
import {
  DEMO_CONTENT_SECTIONS,
  DEMO_DONATIONS,
  DEMO_DONORS,
  type DemoDonationRecord,
} from '../../data/adminDemo';

type AdminTab =
  | 'overview'
  | 'content'
  | 'programmes'
  | 'stories'
  | 'gallery'
  | 'campaigns'
  | 'donations'
  | 'donors'
  | 'reports'
  | 'settings';

const NAV_ITEMS: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'content', label: 'Website Content', icon: FileText },
  { id: 'programmes', label: 'Programmes', icon: FolderKanban },
  { id: 'stories', label: 'Stories', icon: BookOpen },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
  { id: 'donations', label: 'Donations', icon: HeartHandshake },
  { id: 'donors', label: 'Donor Records', icon: Users },
  { id: 'reports', label: 'Reports & Docs', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function AdminDashboardPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState('admin.demo@anjandrifoundation.org');
  const [loginPass, setLoginPass] = useState('demo-preview-only');
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [donationStatusFilter, setDonationStatusFilter] = useState<string>('All');
  const [donorTypeFilter, setDonorTypeFilter] = useState<string>('All');
  const [selectedDonation, setSelectedDonation] = useState<DemoDonationRecord | null>(null);
  const [demoModalTitle, setDemoModalTitle] = useState<string | null>(null);
  const [heroHeadlineDraft, setHeroHeadlineDraft] = useState(
    'Every child deserves learning, care, and a future shaped in dignity.'
  );
  const [contentSavedBanner, setContentSavedBanner] = useState(false);

  const filteredDonations = useMemo(() => {
    return DEMO_DONATIONS.filter((d) => {
      const matchStatus = donationStatusFilter === 'All' || d.status === donationStatusFilter;
      const matchQuery =
        !searchQuery.trim() ||
        d.donorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.receiptNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.campaign.toLowerCase().includes(searchQuery.toLowerCase());
      return matchStatus && matchQuery;
    });
  }, [donationStatusFilter, searchQuery]);

  const filteredDonors = useMemo(() => {
    return DEMO_DONORS.filter((d) => {
      const matchType = donorTypeFilter === 'All' || d.type === donorTypeFilter;
      const matchQuery =
        !searchQuery.trim() ||
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.city.toLowerCase().includes(searchQuery.toLowerCase());
      return matchType && matchQuery;
    });
  }, [donorTypeFilter, searchQuery]);

  const filteredProgrammes = useMemo(() => {
    return PROGRAMMES.filter(
      (p) =>
        !searchQuery.trim() ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleDemoLogin = (e: FormEvent) => {
    e.preventDefault();
    setAuthenticated(true);
  };

  if (!authenticated) {
    return (
      <div className="flex min-h-screen flex-col justify-center bg-[#F3EFE6] px-4 py-12 text-[#162620]">
        <PageHead
          title="Admin Login (Demo Preview)"
          description="Frontend demonstration admin login screen for Anjandri Foundation."
        />
        <div className="mx-auto w-full max-w-md rounded-xl border border-[#E2DDD2] bg-[#FAF8F4] p-7 shadow-lg sm:p-9">
          <div className="flex items-center justify-between">
            <LogoMark />
          </div>

          <div className="mt-6 rounded-md border border-[#C98A1B]/40 bg-[#C98A1B]/10 p-3.5 text-xs text-[#6B4709]">
            <p className="flex items-center gap-1.5 font-semibold">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>Phase 1 Frontend Preview — No Live Auth</span>
            </p>
            <p className="mt-1">
              This login screen demonstrates the Phase 1 admin entry UI. Real authentication and
              role permissions will be implemented in Phase 2.
            </p>
          </div>

          <form onSubmit={handleDemoLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#162620]">
                Demo Admin Email
              </label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-white px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#162620]">
                Demo Passkey (Placeholder)
              </label>
              <input
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-white px-3.5 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1E4D3B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#15382A]"
            >
              <Lock className="h-4 w-4" />
              <span>Enter Admin Preview Dashboard</span>
            </button>
          </form>

          <div className="mt-6 border-t border-[#E2DDD2] pt-4 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2592B] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Public Website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const totalDemoAmount = DEMO_DONATIONS.reduce((acc, d) => acc + d.amount, 0);

  return (
    <div className="flex min-h-screen bg-[#F3EFE6]/60 text-[#162620]">
      <PageHead
        title="Admin Dashboard Preview"
        description="Phase 1 frontend admin dashboard demonstration for Anjandri Foundation."
      />

      {/* Mobile Sidebar Backdrop */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#162620]/50 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Admin Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#E2DDD2] bg-[#162620] text-[#FAF8F4] transition-transform lg:static lg:translate-x-0 lg:visible ${
          mobileSidebarOpen ? 'translate-x-0 visible' : '-translate-x-full invisible'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#FAF8F4]/15 px-5 py-4">
          <LogoMark inverted />
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            aria-label="Close admin sidebar"
            className="rounded p-1 text-[#FAF8F4]/70 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-[#FAF8F4]/15 bg-[#1E4D3B]/45 px-5 py-2.5 text-[11px] font-mono text-[#E8B85C]">
          DEMO ADMIN PREVIEW (PHASE 1)
        </div>

        <nav aria-label="Admin navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#C2592B] text-white'
                    : 'text-[#FAF8F4]/80 hover:bg-[#FAF8F4]/10 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-[#FAF8F4]/15 p-4 space-y-2">
          <Link
            to="/"
            className="flex w-full items-center justify-center gap-2 rounded-md border border-[#FAF8F4]/25 px-3 py-2 text-xs font-semibold text-[#FAF8F4] hover:bg-[#FAF8F4]/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Public Website</span>
          </Link>
          <button
            type="button"
            onClick={() => setAuthenticated(false)}
            className="flex w-full items-center justify-center gap-2 rounded-md px-3 py-2 text-xs font-medium text-[#FAF8F4]/75 hover:bg-[#FAF8F4]/10 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Exit Demo Session</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Admin Top Header */}
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DDD2] bg-[#FAF8F4] px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open admin sidebar"
              className="rounded-md border border-[#E2DDD2] p-2 text-[#162620] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-serif text-lg font-semibold text-[#162620] sm:text-xl">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="text-[11px] text-[#4A5952]">
                Sample workspace using demonstration records only
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-52 sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A5952]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter demo records..."
                aria-label="Filter admin records"
                className="w-full rounded-md border border-[#E2DDD2] bg-white py-1.5 pl-9 pr-3 text-xs"
              />
            </div>
            <PlaceholderBadge alwaysShow compact label="Demo Data Mode" />
          </div>
        </header>

        {/* Tab Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  {
                    label: 'Simulated Donations (Demo)',
                    value: `₹${totalDemoAmount.toLocaleString('en-IN')}`,
                    sub: `${DEMO_DONATIONS.length} sample entries`,
                  },
                  {
                    label: 'Active Campaigns (Demo)',
                    value: String(CAMPAIGNS.length),
                    sub: 'Sample appeals loaded',
                  },
                  {
                    label: 'Programmes Configured',
                    value: String(PROGRAMMES.length),
                    sub: 'All public detail routes live',
                  },
                  {
                    label: 'Client Confirmations Pending',
                    value: String(FOUNDATION_CONFIG.clientConfirmationChecklist.length),
                    sub: 'Required before Phase 2',
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5"
                  >
                    <p className="text-xs font-medium text-[#4A5952]">{stat.label}</p>
                    <p className="mt-2 font-serif text-3xl font-semibold text-[#1E4D3B]">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#7C520B]">{stat.sub}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7 rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-lg font-semibold">
                      Recent Donations (Demonstration Log)
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('donations')}
                      className="text-xs font-semibold text-[#C2592B] hover:underline"
                    >
                      View All →
                    </button>
                  </div>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-[#E2DDD2] text-[#4A5952] whitespace-nowrap">
                        <tr>
                          <th className="py-2 pr-3">Receipt</th>
                          <th className="py-2 pr-3">Donor</th>
                          <th className="py-2 pr-3">Amount</th>
                          <th className="py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2DDD2]">
                        {DEMO_DONATIONS.slice(0, 4).map((d) => (
                          <tr key={d.id}>
                            <td className="py-2.5 pr-3 font-mono whitespace-nowrap">{d.receiptNo}</td>
                            <td className="py-2.5 pr-3 font-medium whitespace-nowrap">{d.donorName}</td>
                            <td className="py-2.5 pr-3 font-semibold text-[#1E4D3B] whitespace-nowrap">
                              ₹{d.amount.toLocaleString('en-IN')}
                            </td>
                            <td className="py-2.5 whitespace-nowrap">
                              <span className="rounded bg-[#F3EFE6] px-2 py-0.5 font-mono text-[10px]">
                                {d.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5 space-y-3">
                  <h2 className="font-serif text-lg font-semibold">
                    Client Verification Checklist
                  </h2>
                  <p className="text-xs text-[#4A5952]">
                    Items required from Anjandri Foundation to replace Phase 1 placeholders:
                  </p>
                  <ul className="space-y-2 text-xs text-[#162620]">
                    {FOUNDATION_CONFIG.clientConfirmationChecklist.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C2592B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}

          {/* WEBSITE CONTENT MANAGEMENT */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6 space-y-4">
                <h2 className="font-serif text-lg font-semibold">
                  Quick Copy Editor Preview (Local State Demo)
                </h2>
                <div>
                  <label className="block text-xs font-semibold text-[#4A5952]">
                    Homepage Hero Headline Draft
                  </label>
                  <input
                    type="text"
                    value={heroHeadlineDraft}
                    onChange={(e) => {
                      setHeroHeadlineDraft(e.target.value);
                      setContentSavedBanner(false);
                    }}
                    className="mt-1.5 w-full rounded-md border border-[#E2DDD2] bg-white px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setContentSavedBanner(true)}
                    className="rounded-md bg-[#1E4D3B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#15382A]"
                  >
                    Save Draft (Demo Preview)
                  </button>
                  {contentSavedBanner && (
                    <span className="text-xs font-medium text-[#1E4D3B]">
                      Saved locally in browser preview (CMS persistence connects in Phase 2).
                    </span>
                  )}
                </div>
              </div>

              <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6">
                <h2 className="font-serif text-lg font-semibold">Managed Content Modules</h2>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#E2DDD2] text-[#4A5952]">
                      <tr>
                        <th className="py-2.5 pr-4">Section</th>
                        <th className="py-2.5 pr-4">Verification Status</th>
                        <th className="py-2.5 pr-4">Stage</th>
                        <th className="py-2.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2DDD2]">
                      {DEMO_CONTENT_SECTIONS.map((sec) => (
                        <tr key={sec.key}>
                          <td className="py-3 pr-4 font-medium">{sec.title}</td>
                          <td className="py-3 pr-4">
                            <span className="rounded bg-[#C98A1B]/15 px-2 py-0.5 font-mono text-[10px] text-[#7C520B]">
                              {sec.status}
                            </span>
                          </td>
                          <td className="py-3 pr-4 text-[#4A5952]">{sec.updatedAt}</td>
                          <td className="py-3 text-right">
                            <button
                              type="button"
                              onClick={() => setDemoModalTitle(`Edit Content Block: ${sec.title}`)}
                              className="font-semibold text-[#1E4D3B] hover:underline"
                            >
                              Preview Editor
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* PROGRAMMES MANAGEMENT */}
          {activeTab === 'programmes' && (
            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-lg font-semibold">
                  Programmes Directory ({filteredProgrammes.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setDemoModalTitle('Create Programme (Phase 1 UI Mock)')}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#1E4D3B] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>New Programme</span>
                </button>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#E2DDD2] text-[#4A5952]">
                    <tr>
                      <th className="py-2.5 pr-4">Programme Title</th>
                      <th className="py-2.5 pr-4">Category</th>
                      <th className="py-2.5 pr-4">Public Route</th>
                      <th className="py-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2DDD2]">
                    {filteredProgrammes.map((p) => (
                      <tr key={p.id}>
                        <td className="py-3 pr-4 font-medium">{p.title}</td>
                        <td className="py-3 pr-4">{p.category}</td>
                        <td className="py-3 pr-4 font-mono text-[#4A5952]">/programmes/{p.slug}</td>
                        <td className="py-3 text-right space-x-3">
                          <Link
                            to={`/programmes/${p.slug}`}
                            className="font-semibold text-[#1E4D3B] hover:underline"
                          >
                            View Live
                          </Link>
                          <button
                            type="button"
                            onClick={() => setDemoModalTitle(`Edit Programme: ${p.title}`)}
                            className="font-semibold text-[#C2592B] hover:underline"
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* STORIES MANAGEMENT */}
          {activeTab === 'stories' && (
            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-lg font-semibold">
                  Stories of Change ({STORIES_OF_CHANGE.length} Demo Stories)
                </h2>
                <button
                  type="button"
                  onClick={() => setDemoModalTitle('Add Story of Change (Phase 1 UI Mock)')}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#1E4D3B] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Story</span>
                </button>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#E2DDD2] text-[#4A5952]">
                    <tr>
                      <th className="py-2.5 pr-4">Headline</th>
                      <th className="py-2.5 pr-4">Subject (Sample)</th>
                      <th className="py-2.5 pr-4">Programme</th>
                      <th className="py-2.5 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2DDD2]">
                    {STORIES_OF_CHANGE.map((s) => (
                      <tr key={s.id}>
                        <td className="py-3 pr-4 font-medium">{s.title}</td>
                        <td className="py-3 pr-4">{s.beneficiaryName}</td>
                        <td className="py-3 pr-4 text-[#4A5952]">{s.programme}</td>
                        <td className="py-3 text-right">
                          <span className="rounded bg-[#F3EFE6] px-2 py-0.5 font-mono text-[10px]">
                            Demo Sample
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* GALLERY MANAGEMENT */}
          {activeTab === 'gallery' && (
            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-lg font-semibold">
                  Media Library ({GALLERY_ITEMS.length} Illustrative Assets)
                </h2>
                <button
                  type="button"
                  onClick={() => setDemoModalTitle('Upload Verified Photo (Phase 2 Storage)')}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#1E4D3B] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Upload Media Slot</span>
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {GALLERY_ITEMS.map((g) => (
                  <div key={g.id} className="overflow-hidden rounded-md border border-[#E2DDD2]">
                    <img src={g.image} alt={g.title} className="aspect-[4/3] w-full object-cover" />
                    <div className="p-3 text-xs">
                      <p className="font-semibold text-[#162620]">{g.title}</p>
                      <p className="mt-0.5 text-[11px] text-[#4A5952]">{g.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CAMPAIGNS MANAGEMENT */}
          {activeTab === 'campaigns' && (
            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-lg font-semibold">
                  Campaigns Management (Demo Data)
                </h2>
                <button
                  type="button"
                  onClick={() => setDemoModalTitle('Launch New Campaign (Phase 1 UI Mock)')}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#1E4D3B] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Campaign</span>
                </button>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#E2DDD2] text-[#4A5952]">
                    <tr>
                      <th className="py-2.5 pr-4">Campaign</th>
                      <th className="py-2.5 pr-4">Status</th>
                      <th className="py-2.5 pr-4">Raised / Goal (Demo)</th>
                      <th className="py-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2DDD2]">
                    {CAMPAIGNS.map((c) => (
                      <tr key={c.id}>
                        <td className="py-3 pr-4 font-medium">{c.title}</td>
                        <td className="py-3 pr-4">
                          <span className="rounded bg-[#F3EFE6] px-2 py-0.5 font-mono text-[10px]">
                            {c.status}
                          </span>
                        </td>
                        <td className="py-3 pr-4 font-mono">
                          ₹{c.raisedAmount.toLocaleString('en-IN')} / ₹
                          {c.goalAmount.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3 text-right">
                          <button
                            type="button"
                            onClick={() => setDemoModalTitle(`Configure Campaign: ${c.title}`)}
                            className="font-semibold text-[#C2592B] hover:underline"
                          >
                            Configure
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* DONATIONS TABLE */}
          {activeTab === 'donations' && (
            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif text-lg font-semibold">
                    Donations Ledger (Demonstration Records Only)
                  </h2>
                  <p className="text-xs text-[#4A5952]">
                    All rows are synthetic demo transactions illustrating Phase 2 gateway logs.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(['All', 'Simulated', 'Receipt Issued (Demo)', 'Pending Verification'] as const).map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setDonationStatusFilter(st)}
                        className={`rounded px-2.5 py-1 text-xs font-semibold ${
                          donationStatusFilter === st
                            ? 'bg-[#1E4D3B] text-white'
                            : 'border border-[#E2DDD2] bg-white text-[#4A5952]'
                        }`}
                      >
                        {st}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#E2DDD2] text-[#4A5952] whitespace-nowrap">
                    <tr>
                      <th className="py-2.5 pr-4">Receipt No.</th>
                      <th className="py-2.5 pr-4">Donor</th>
                      <th className="py-2.5 pr-4">Campaign</th>
                      <th className="py-2.5 pr-4">Amount</th>
                      <th className="py-2.5 pr-4">Mode</th>
                      <th className="py-2.5 pr-4">Status</th>
                      <th className="py-2.5 text-right">Receipt</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2DDD2]">
                    {filteredDonations.map((d) => (
                      <tr key={d.id}>
                        <td className="py-3 pr-4 font-mono whitespace-nowrap">{d.receiptNo}</td>
                        <td className="py-3 pr-4 font-medium whitespace-nowrap">{d.donorName}</td>
                        <td className="py-3 pr-4 text-[#4A5952] min-w-[200px]">{d.campaign}</td>
                        <td className="py-3 pr-4 font-semibold text-[#1E4D3B] whitespace-nowrap">
                          ₹{d.amount.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3 pr-4 whitespace-nowrap">{d.mode}</td>
                        <td className="py-3 pr-4 whitespace-nowrap">
                          <span className="rounded bg-[#F3EFE6] px-2 py-0.5 font-mono text-[10px]">
                            {d.status}
                          </span>
                        </td>
                        <td className="py-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setSelectedDonation(d)}
                            className="font-semibold text-[#C2592B] hover:underline"
                          >
                            Preview
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* DONOR RECORDS TABLE */}
          {activeTab === 'donors' && (
            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-lg font-semibold">
                  Donor Directory (Demonstration Records)
                </h2>
                <div className="flex flex-wrap gap-2">
                  {(['All', 'Individual', 'Corporate CSR', 'Recurring Patron'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setDonorTypeFilter(t)}
                      className={`rounded px-2.5 py-1 text-xs font-semibold ${
                        donorTypeFilter === t
                          ? 'bg-[#1E4D3B] text-white'
                          : 'border border-[#E2DDD2] bg-white text-[#4A5952]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#E2DDD2] text-[#4A5952]">
                    <tr>
                      <th className="py-2.5 pr-4">Donor Name</th>
                      <th className="py-2.5 pr-4">Type</th>
                      <th className="py-2.5 pr-4">City (Sample)</th>
                      <th className="py-2.5 pr-4">Total (Demo)</th>
                      <th className="py-2.5 pr-4">PAN Status</th>
                      <th className="py-2.5">Last Entry</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2DDD2]">
                    {filteredDonors.map((dnr) => (
                      <tr key={dnr.id}>
                        <td className="py-3 pr-4 font-medium">{dnr.name}</td>
                        <td className="py-3 pr-4">{dnr.type}</td>
                        <td className="py-3 pr-4 text-[#4A5952]">{dnr.city}</td>
                        <td className="py-3 pr-4 font-semibold text-[#1E4D3B]">
                          ₹{dnr.totalSimulated.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3 pr-4 font-mono">
                          {dnr.panProvided ? 'On File (Demo)' : 'Not Provided'}
                        </td>
                        <td className="py-3 text-[#4A5952]">{dnr.lastContribution}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* REPORTS & DOCUMENTS */}
          {activeTab === 'reports' && (
            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-lg font-semibold">
                  Reports &amp; Statutory Documents
                </h2>
                <button
                  type="button"
                  onClick={() => setDemoModalTitle('Upload PDF Document (Phase 2 Storage)')}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#1E4D3B] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Upload Report / Certificate</span>
                </button>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {COMPLIANCE_DOCUMENTS.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between gap-3 rounded-md border border-[#E2DDD2] bg-white p-4 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#162620]">{doc.title}</p>
                      <p className="mt-0.5 text-[#4A5952]">
                        {doc.category} · {doc.status}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] text-[#7C520B]">
                      {doc.referenceCode}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === 'settings' && (
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6 space-y-4">
                <h2 className="font-serif text-lg font-semibold">
                  Organisation Metadata (Placeholders)
                </h2>
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="font-semibold text-[#4A5952]">Foundation Name</label>
                    <input
                      type="text"
                      readOnly
                      value={FOUNDATION_CONFIG.brand.name}
                      className="mt-1 w-full rounded border border-[#E2DDD2] bg-[#F3EFE6]/60 px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-[#4A5952]">12A / 80G Slot</label>
                    <input
                      type="text"
                      readOnly
                      value={FOUNDATION_CONFIG.registration.reg80G}
                      className="mt-1 w-full rounded border border-[#E2DDD2] bg-[#F3EFE6]/60 px-3 py-2 font-mono"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-[#4A5952]">Primary Contact Email</label>
                    <input
                      type="text"
                      readOnly
                      value={FOUNDATION_CONFIG.contact.primaryEmail.value}
                      className="mt-1 w-full rounded border border-[#E2DDD2] bg-[#F3EFE6]/60 px-3 py-2"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6 space-y-4">
                <h2 className="font-serif text-lg font-semibold">
                  Phase 2 Backend Integrations (Disabled in Phase 1)
                </h2>
                <ul className="space-y-3 text-xs">
                  {[
                    { name: 'Razorpay / Cashfree Payment Gateway', state: 'Deferred to Phase 2' },
                    { name: 'PostgreSQL / Donor CRM Storage', state: 'Deferred to Phase 2' },
                    { name: 'Automated 80G / 10BE PDF Emailer', state: 'Deferred to Phase 2' },
                    { name: 'Admin Role-Based Auth (RBAC)', state: 'Deferred to Phase 2' },
                    { name: 'WhatsApp Supporter Notifications', state: 'Deferred to Phase 2' },
                  ].map((int) => (
                    <li
                      key={int.name}
                      className="flex items-center justify-between rounded border border-[#E2DDD2] bg-[#F3EFE6]/50 px-3.5 py-2.5"
                    >
                      <span className="font-medium text-[#162620]">{int.name}</span>
                      <span className="font-mono text-[10px] text-[#C2592B]">{int.state}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Simulated Receipt Modal */}
      <Modal
        open={Boolean(selectedDonation)}
        onClose={() => setSelectedDonation(null)}
        title="Demonstration Receipt Preview"
        subtitle={selectedDonation ? `Ref: ${selectedDonation.receiptNo}` : ''}
      >
        {selectedDonation && (
          <div className="space-y-4 text-sm">
            <PlaceholderBadge alwaysShow label="Simulated Receipt — Not Valid for Tax Filing" />
            <div className="rounded-lg border border-[#E2DDD2] bg-[#F3EFE6]/60 p-4 space-y-2 text-xs">
              <p><strong>Donor:</strong> {selectedDonation.donorName}</p>
              <p><strong>Email:</strong> {selectedDonation.email}</p>
              <p><strong>Campaign:</strong> {selectedDonation.campaign}</p>
              <p><strong>Amount:</strong> ₹{selectedDonation.amount.toLocaleString('en-IN')}</p>
              <p><strong>Mode:</strong> {selectedDonation.mode}</p>
              <p><strong>Date:</strong> {selectedDonation.date}</p>
            </div>
          </div>
        )}
      </Modal>

      {/* Generic Demo Action Modal */}
      <Modal
        open={Boolean(demoModalTitle)}
        onClose={() => setDemoModalTitle(null)}
        title={demoModalTitle ?? ''}
        subtitle="Phase 1 Frontend UI Demonstration"
      >
        <div className="space-y-4 text-sm text-[#4A5952]">
          <PlaceholderBadge alwaysShow label="CRUD Persistence Connects in Phase 2" />
          <p>
            This modal confirms the interactive admin workflow pattern. In Phase 2, submitting
            changes here will persist to the backend database and reflect immediately on the public
            website.
          </p>
        </div>
      </Modal>
    </div>
  );
}
