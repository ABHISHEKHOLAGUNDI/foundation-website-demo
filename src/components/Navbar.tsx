import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Heart, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { LogoMark } from './LogoMark';
import { useReviewMode } from './ReviewModeContext';

interface NavDropdownItem {
  label: string;
  to: string;
  description?: string;
}

interface NavGroup {
  label: string;
  items: NavDropdownItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Who We Are',
    items: [
      { label: 'About Us', to: '/about', description: 'Organisation overview & core purpose' },
      { label: 'Our History', to: '/history', description: 'Milestones & founding timeline' },
      { label: 'Mission & Vision', to: '/mission-vision', description: 'Guiding principles & values' },
      { label: 'Founder & Leadership', to: '/leadership', description: 'Trustees & advisory leadership' },
      { label: 'Awards & Recognition', to: '/awards', description: 'Honours & civic citations' },
    ],
  },
  {
    label: 'Our Work',
    items: [
      { label: 'All Programmes', to: '/programmes', description: 'Education, care, health & livelihoods' },
      { label: 'Our Impact', to: '/impact', description: 'Outcomes & programme reach' },
      { label: 'Stories of Change', to: '/stories', description: 'Beneficiary journeys & testimonials' },
      { label: 'Active Campaigns', to: '/campaigns', description: 'Focused community appeals' },
      { label: 'Gallery', to: '/gallery', description: 'Field moments & centre spaces' },
    ],
  },
  {
    label: 'Get Involved',
    items: [
      { label: 'CSR & Corporate Partnerships', to: '/csr', description: 'Schedule VII & SDG collaboration' },
      { label: 'Volunteer With Us', to: '/volunteer', description: 'Field, online & pro-bono roles' },
      { label: 'News & Media', to: '/news', description: 'Dispatches & press coverage' },
      { label: 'Annual Reports & Transparency', to: '/transparency', description: 'Compliance, audits & policies' },
      { label: 'Contact Us', to: '/contact', description: 'Reach our team & centres' },
    ],
  },
];

export function Navbar() {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [pinnedGroup, setPinnedGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('Our Work');
  const navRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { reviewMode, toggleReviewMode } = useReviewMode();

  useEffect(() => {
    setOpenGroup(null);
    setPinnedGroup(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenGroup(null);
        setPinnedGroup(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={navRef}>
      {/* Note: No backdrop-filter on header so fixed mobile drawer is never trapped inside header's containing block */}
      <header className="sticky top-0 z-40 border-b border-[#E2DDD2] bg-[#FAF8F4]">
        {/* Desktop Utility Strip */}
        <div className="hidden border-b border-[#E2DDD2]/80 bg-[#1E4D3B] px-4 py-1.5 text-[11px] text-[#FAF8F4] sm:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-[#FAF8F4]/90">
              <ShieldCheck className="h-3.5 w-3.5 text-[#E8B85C]" />
              <span>
                <strong>Anjandri Foundation</strong> · Phase 1 Frontend Preview (Sample content pending verification)
              </span>
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={toggleReviewMode}
                className="inline-flex items-center gap-1 rounded bg-[#FAF8F4]/10 px-2 py-0.5 text-[11px] text-[#FAF8F4] hover:bg-[#FAF8F4]/20 transition-colors"
              >
                {reviewMode ? <EyeOff className="h-3 w-3 text-[#E8B85C]" /> : <Eye className="h-3 w-3 text-[#E8B85C]" />}
                <span>{reviewMode ? 'Hide Review Tags' : 'Show Client Review Tags'}</span>
              </button>
              <Link to="/transparency" className="underline decoration-[#FAF8F4]/40 underline-offset-2 hover:text-white">
                Transparency
              </Link>
              <Link to="/admin" className="font-mono text-[#E8B85C] hover:underline">
                Admin (/admin)
              </Link>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="min-w-0 focus:outline-none">
            <LogoMark />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-[#F3EFE6] text-[#1E4D3B]' : 'text-[#162620] hover:bg-[#F3EFE6]/70'
                }`
              }
            >
              Home
            </NavLink>

            {NAV_GROUPS.map((group) => {
              const isOpen = openGroup === group.label || pinnedGroup === group.label;
              const hasActiveChild = group.items.some((item) => location.pathname.startsWith(item.to));
              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setOpenGroup(group.label)}
                  onMouseLeave={() => setOpenGroup(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      if (pinnedGroup === group.label) {
                        setPinnedGroup(null);
                        setOpenGroup(null);
                      } else {
                        setPinnedGroup(group.label);
                        setOpenGroup(group.label);
                      }
                    }}
                    className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      hasActiveChild || isOpen
                        ? 'bg-[#F3EFE6] text-[#1E4D3B]'
                        : 'text-[#162620] hover:bg-[#F3EFE6]/70'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full w-72 pt-2">
                      <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-2 shadow-xl">
                        {group.items.map((item) => (
                          <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                              `block rounded-md px-3 py-2.5 transition-colors ${
                                isActive ? 'bg-[#F3EFE6] text-[#1E4D3B]' : 'hover:bg-[#F3EFE6]/80'
                              }`
                            }
                          >
                            <span className="block text-sm font-medium text-[#162620]">{item.label}</span>
                            {item.description && (
                              <span className="block text-xs text-[#4A5952]">{item.description}</span>
                            )}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-[#F3EFE6] text-[#1E4D3B]' : 'text-[#162620] hover:bg-[#F3EFE6]/70'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/volunteer"
              className="rounded-md border border-[#1E4D3B]/30 px-3.5 py-2 text-sm font-medium text-[#1E4D3B] hover:bg-[#1E4D3B]/5 transition-colors"
            >
              Volunteer
            </Link>
            <Link
              to="/donate"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#C2592B] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#A2471F] transition-colors"
            >
              <Heart className="h-4 w-4" />
              <span>Donate Now</span>
            </Link>
          </div>

          {/* Mobile Action + Hamburger */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <Link
              to="/donate"
              className="inline-flex min-h-[38px] items-center gap-1 rounded-md bg-[#C2592B] px-3 py-1.5 text-xs font-semibold text-white shadow-xs"
            >
              <Heart className="h-3.5 w-3.5" />
              <span>Donate</span>
            </Link>
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-md border border-[#E2DDD2] bg-white text-[#162620] hover:bg-[#F3EFE6]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Drawer (rendered outside <header> so it covers the full viewport) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#FAF8F4] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Drawer Top Bar */}
          <div className="flex items-center justify-between border-b border-[#E2DDD2] px-4 py-3">
            <LogoMark />
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2DDD2] bg-white text-[#162620]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Drawer Scrollable Links */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2.5">
            <Link
              to="/"
              className="flex min-h-[44px] items-center rounded-lg border border-[#E2DDD2] bg-white px-4 py-2.5 text-sm font-semibold text-[#162620]"
            >
              Home
            </Link>

            {NAV_GROUPS.map((group) => {
              const expanded = mobileExpanded === group.label;
              return (
                <div key={group.label} className="rounded-lg border border-[#E2DDD2] bg-[#F3EFE6]/60">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(expanded ? null : group.label)}
                    className="flex min-h-[44px] w-full items-center justify-between px-4 py-2.5 text-sm font-semibold text-[#162620]"
                  >
                    <span>{group.label}</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                  </button>
                  {expanded && (
                    <div className="border-t border-[#E2DDD2] px-2 py-2 space-y-1">
                      {group.items.map((item) => (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          className={({ isActive }) =>
                            `flex min-h-[42px] items-center rounded-md px-3 py-2 text-sm ${
                              isActive ? 'bg-[#1E4D3B] text-white font-medium' : 'text-[#162620] hover:bg-white'
                            }`
                          }
                        >
                          <span>{item.label}</span>
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <Link
                to="/donate"
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-[#C2592B] px-3 py-2.5 text-sm font-semibold text-white"
              >
                <Heart className="h-4 w-4" />
                <span>Donate Now</span>
              </Link>
              <Link
                to="/admin"
                className="flex min-h-[44px] items-center justify-center rounded-md border border-[#1E4D3B]/35 bg-white px-3 py-2.5 text-sm font-semibold text-[#1E4D3B]"
              >
                Admin (/admin)
              </Link>
            </div>

            <button
              type="button"
              onClick={toggleReviewMode}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#E2DDD2] bg-[#F3EFE6] px-3 py-2 text-xs font-semibold text-[#162620]"
            >
              {reviewMode ? <EyeOff className="h-4 w-4 text-[#C2592B]" /> : <Eye className="h-4 w-4 text-[#1E4D3B]" />}
              <span>{reviewMode ? 'Hide Client Review Tags' : 'Show Client Review Tags'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
