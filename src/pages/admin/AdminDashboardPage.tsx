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
  RotateCcw,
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
import { useDemoState } from '../../components/DemoStateContext';
import { PROGRAMMES } from '../../data/programmes';
import { STORIES_OF_CHANGE } from '../../data/stories';
import { GALLERY_ITEMS } from '../../data/gallery';
import { COMPLIANCE_DOCUMENTS } from '../../data/transparency';
import { FOUNDATION_CONFIG } from '../../data/foundationConfig';
import {
  DEMO_CONTENT_SECTIONS,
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
  const {
    heroHeadline,
    heroSubheadline,
    campaigns,
    donations,
    updateHeroCopy,
    resetDemoState,
  } = useDemoState();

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
  const [heroHeadlineDraft, setHeroHeadlineDraft] = useState(heroHeadline);
  const [heroSubDraft, setHeroSubDraft] = useState(heroSubheadline);
  const [contentSavedBanner, setContentSavedBanner] = useState(false);

  const filteredDonations = useMemo(() => {
    return donations.filter((d) => {
      const matchStatus = donationStatusFilter === 'All' || d.status === donationStatusFilter;
      const matchQuery =
        !searchQuery.trim() ||
        d.donorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.receiptNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.campaign.toLowerCase().includes(searchQuery.toLowerCase());
      return matchStatus && matchQuery;
    });
  }, [donations, donationStatusFilter, searchQuery]);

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
        <div className="mx-auto w-full max-w-md rounded-xl border border-[#E2DDD2] bg-[#FAF8F4] p-6 shadow-lg sm:p-9">
          <LogoMark />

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
                className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-white px-3.5 py-2.5 text-base md:text-sm"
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
                className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-white px-3.5 py-2.5 text-base md:text-sm"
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

  const totalDemoAmount = donations.reduce((acc, d) => acc + d.amount, 0);

  return (
    <div className="flex min-h-screen bg-[#F3EFE6]/60 text-[#162620]">
      <PageHead
        title="Admin Dashboard Preview"
        description="Phase 1 frontend admin dashboard demonstration for Anjandri Foundation."
      />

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
            className="rounded p-1.5 text-[#FAF8F4]/70 hover:text-white lg:hidden"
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
                className={`flex min-h-[42px] w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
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
            className="flex w-full items-center justify-center gap-2 rounded-md border border-[#FAF8F4]/25 px-3 py-2.5 text-xs font-semibold text-[#FAF8F4] hover:bg-[#FAF8F4]/10"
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
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DDD2] bg-[#FAF8F4] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open admin sidebar"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2DDD2] text-[#162620] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-serif text-lg font-semibold text-[#162620] sm:text-xl">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="text-[11px] text-[#4A5952]">
                Interactive sample workspace (Phase 1)
              </p>
            </div>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:gap-3">
            <div className="relative flex-1 sm:w-60 sm:flex-none">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A5952]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter demo records..."
                aria-label="Filter admin records"
                className="w-full rounded-md border border-[#E2DDD2] bg-white py-2 pl-9 pr-3 text-base md:py-1.5 md:text-xs"
              />
            </div>
            <PlaceholderBadge alwaysShow compact label="Demo Data" />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
                {[
                  {
                    label: 'Simulated Donations',
                    value: `₹${totalDemoAmount.toLocaleString('en-IN')}`,
                    sub: `${donations.length} demo entries`,
                  },
                  {
                    label: 'Active Campaigns',
                    value: String(campaigns.length),
                    sub: 'Live demo progress',
                  },
                  {
                    label: 'Programmes',
                    value: String(PROGRAMMES.length),
                    sub: 'All detail routes live',
                  },
                  {
                    label: 'Pending Confirmations',
                    value: String(FOUNDATION_CONFIG.clientConfirmationChecklist.length),
                    sub: 'Required for Phase 2',
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-4 sm:p-5"
                  >
                    <p className="text-[11px] font-medium text-[#4A5952] sm:text-xs">{stat.label}</p>
                    <p className="mt-1.5 font-serif text-2xl font-semibold text-[#1E4D3B] sm:mt-2 sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-[#7C520B] sm:text-[11px]">{stat.sub}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7 rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-lg font-semibold">
                      Recent Donations (Demo Log)
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('donations')}
                      className="text-xs font-semibold text-[#C2592B] hover:underline"
                    >
                      View All →
                    </button>
                  </div>

                  {/* Mobile card list */}
                  <div className="mt-4 space-y-2.5 md:hidden">
                    {donations.slice(0, 4).map((d) => (
                      <div key={d.id} className="rounded-md border border-[#E2DDD2] bg-white p-3 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[#4A5952]">{d.receiptNo}</span>
                          <span className="font-semibold text-[#1E4D3B]">
                            ₹{d.amount.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <p className="mt-1 font-semibold text-[#162620]">{d.donorName}</p>
                        <p className="mt-0.5 text-[11px] text-[#4A5952]">{d.status}</p>
                      </div>
                    ))}
                  </div>

                  {/* Desktop table */}
                  <div className="mt-4 hidden overflow-x-auto md:block">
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
                        {donations.slice(0, 4).map((d) => (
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

                <div className="lg:col-span-5 rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-4 sm:p-5 space-y-3">
                  <h2 className="font-serif text-lg font-semibold">
                    Client Verification Checklist
                  </h2>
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

          {/* WEBSITE CONTENT MANAGEMENT (Live Sync to Home Hero!) */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5 sm:p-6 space-y-4">
                <h2 className="font-serif text-lg font-semibold">
                  Live Homepage Hero Copy Editor (Interactive Preview)
                </h2>
                <p className="text-xs text-[#4A5952]">
                  Edit and save below, then switch to the Public Website to see your headline
                  update dynamically.
                </p>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#4A5952]">
                      Hero Headline
                    </label>
                    <input
                      type="text"
                      value={heroHeadlineDraft}
                      onChange={(e) => {
                        setHeroHeadlineDraft(e.target.value);
                        setContentSavedBanner(false);
                      }}
                      className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-white px-3.5 py-2.5 text-base md:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#4A5952]">
                      Hero Subheadline
                    </label>
                    <textarea
                      rows={2}
                      value={heroSubDraft}
                      onChange={(e) => {
                        setHeroSubDraft(e.target.value);
                        setContentSavedBanner(false);
                      }}
                      className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-white px-3.5 py-2.5 text-base md:text-sm"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      updateHeroCopy(heroHeadlineDraft, heroSubDraft);
                      setContentSavedBanner(true);
                    }}
                    className="rounded-md bg-[#1E4D3B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#15382A]"
                  >
                    Apply to Live Preview
                  </button>
                  {contentSavedBanner && (
                    <span className="text-xs font-medium text-[#1E4D3B]">
                      Updated live on Homepage (/)!
                    </span>
                  )}
                </div>
              </div>

              <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5 sm:p-6">
                <h2 className="font-serif text-lg font-semibold">Managed Content Modules</h2>
                <div className="mt-4 space-y-2.5 md:hidden">
                  {DEMO_CONTENT_SECTIONS.map((sec) => (
                    <div key={sec.key} className="rounded-md border border-[#E2DDD2] bg-white p-3.5 text-xs space-y-1.5">
                      <p className="font-semibold text-[#162620]">{sec.title}</p>
                      <div className="flex items-center justify-between">
                        <span className="rounded bg-[#C98A1B]/15 px-2 py-0.5 font-mono text-[10px] text-[#7C520B]">
                          {sec.status}
                        </span>
                        <button
                          type="button"
                          onClick={() => setDemoModalTitle(`Edit Content Block: ${sec.title}`)}
                          className="font-semibold text-[#1E4D3B]"
                        >
                          Preview Editor
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 hidden overflow-x-auto md:block">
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

          {/* PROGRAMMES */}
          {activeTab === 'programmes' && (
            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5 sm:p-6">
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
              <div className="mt-4 space-y-3 md:hidden">
                {filteredProgrammes.map((p) => (
                  <div key={p.id} className="rounded-md border border-[#E2DDD2] bg-white p-3.5 text-xs space-y-1.5">
                    <span className="font-mono text-[10px] text-[#C2592B]">{p.category}</span>
                    <p className="font-semibold text-[#162620]">{p.title}</p>
                    <div className="flex items-center gap-4 pt-1">
                      <Link to={`/programmes/${p.slug}`} className="font-semibold text-[#1E4D3B]">
                        View Live
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDemoModalTitle(`Edit Programme: ${p.title}`)}
                        className="font-semibold text-[#C2592B]"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 hidden overflow-x-auto md:block">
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

          {/* STORIES */}
          {activeTab === 'stories' && (
            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-lg font-semibold">
                  Stories of Change ({STORIES_OF_CHANGE.length})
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
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {STORIES_OF_CHANGE.map((s) => (
                  <div key={s.id} className="rounded-md border border-[#E2DDD2] bg-white p-4 text-xs space-y-1.5">
                    <span className="rounded bg-[#F3EFE6] px-2 py-0.5 font-mono text-[10px] text-[#1E4D3B]">
                      {s.programme}
                    </span>
                    <p className="font-serif text-base font-semibold text-[#162620]">{s.title}</p>
                    <p className="text-[#4A5952]">{s.beneficiaryName}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* GALLERY */}
          {activeTab === 'gallery' && (
            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-lg font-semibold">
                  Media Library ({GALLERY_ITEMS.length} Assets)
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
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {GALLERY_ITEMS.map((g) => (
                  <div key={g.id} className="overflow-hidden rounded-md border border-[#E2DDD2] bg-white">
                    <img src={g.image} alt={g.title} className="aspect-[4/3] w-full object-cover" />
                    <div className="p-2.5 text-xs sm:p-3">
                      <p className="font-semibold text-[#162620]">{g.title}</p>
                      <p className="mt-0.5 text-[11px] text-[#4A5952]">{g.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CAMPAIGNS */}
          {activeTab === 'campaigns' && (
            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-lg font-semibold">
                  Campaigns Management (Live Demo Totals)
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
              <div className="mt-4 space-y-3">
                {campaigns.map((c) => (
                  <div
                    key={c.id}
                    className="flex flex-col justify-between gap-3 rounded-md border border-[#E2DDD2] bg-white p-4 text-xs sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-semibold text-[#162620]">{c.title}</p>
                      <p className="mt-0.5 font-mono text-[#4A5952]">
                        ₹{c.raisedAmount.toLocaleString('en-IN')} / ₹
                        {c.goalAmount.toLocaleString('en-IN')} · {c.supportersCount} supporters
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded bg-[#F3EFE6] px-2 py-0.5 font-mono text-[10px]">
                        {c.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDemoModalTitle(`Configure Campaign: ${c.title}`)}
                        className="font-semibold text-[#C2592B] hover:underline"
                      >
                        Configure
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DONATIONS (Mobile Card List + Desktop Table) */}
          {activeTab === 'donations' && (
            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-4 sm:p-6 space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-serif text-lg font-semibold">
                    Donations Ledger (Demo Records)
                  </h2>
                  <p className="text-xs text-[#4A5952]">
                    Includes synthetic records plus any simulated contributions from /donate.
                  </p>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {(['All', 'Simulated', 'Receipt Issued (Demo)', 'Pending Verification'] as const).map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setDonationStatusFilter(st)}
                        className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold md:rounded ${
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

              {/* Mobile Cards */}
              <div className="space-y-3 md:hidden">
                {filteredDonations.map((d) => (
                  <div key={d.id} className="rounded-lg border border-[#E2DDD2] bg-white p-4 text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[#4A5952]">{d.receiptNo}</span>
                      <span className="font-serif text-base font-semibold text-[#1E4D3B]">
                        ₹{d.amount.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="font-semibold text-[#162620]">{d.donorName}</p>
                    <p className="text-[#4A5952]">{d.campaign}</p>
                    <div className="flex items-center justify-between border-t border-[#E2DDD2] pt-2">
                      <span className="rounded bg-[#F3EFE6] px-2 py-0.5 font-mono text-[10px]">
                        {d.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedDonation(d)}
                        className="font-semibold text-[#C2592B]"
                      >
                        Preview Receipt →
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden overflow-x-auto md:block">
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

          {/* DONORS (Mobile Card List + Desktop Table) */}
          {activeTab === 'donors' && (
            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-4 sm:p-6 space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="font-serif text-lg font-semibold">
                  Donor Directory (Demo Records)
                </h2>
                <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {(['All', 'Individual', 'Corporate CSR', 'Recurring Patron'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setDonorTypeFilter(t)}
                      className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold md:rounded ${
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

              <div className="space-y-3 md:hidden">
                {filteredDonors.map((dnr) => (
                  <div key={dnr.id} className="rounded-lg border border-[#E2DDD2] bg-white p-4 text-xs space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-[#F3EFE6] px-2 py-0.5 font-medium text-[#1E4D3B]">
                        {dnr.type}
                      </span>
                      <span className="font-serif text-base font-semibold text-[#1E4D3B]">
                        ₹{dnr.totalSimulated.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="font-semibold text-[#162620]">{dnr.name}</p>
                    <p className="text-[#4A5952]">
                      {dnr.city} · Last: {dnr.lastContribution}
                    </p>
                  </div>
                ))}
              </div>

              <div className="hidden overflow-x-auto md:block">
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

          {/* REPORTS & DOCS */}
          {activeTab === 'reports' && (
            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5 sm:p-6 space-y-4">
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
              <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5 sm:p-6 space-y-4">
                <h2 className="font-serif text-lg font-semibold">
                  Organisation Metadata &amp; Demo Controls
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
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        resetDemoState();
                        setHeroHeadlineDraft(
                          'Every child deserves learning, nourishment, and a future shaped in dignity.'
                        );
                        setHeroSubDraft(
                          'We stand alongside underserved families through neighbourhood learning centres, preventive health and nutrition outreach, safe care homes, and women’s livelihood collectives.'
                        );
                      }}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#C2592B] px-3.5 py-2 text-xs font-semibold text-[#C2592B] hover:bg-[#C2592B] hover:text-white transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reset Simulated Demo Data</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5 sm:p-6 space-y-4">
                <h2 className="font-serif text-lg font-semibold">
                  Phase 2 Backend Integrations (Disabled in Phase 1)
                </h2>
                <ul className="space-y-2.5 text-xs">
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
