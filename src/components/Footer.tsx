import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { LogoMark } from './LogoMark';
import { FOUNDATION_CONFIG } from '../data/foundationConfig';

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="border-t border-[#E2DDD2] bg-[#162620] text-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & Compliance Summary */}
          <div className="lg:col-span-4 space-y-5">
            <LogoMark inverted />
            <p className="text-sm leading-relaxed text-[#FAF8F4]/75">
              {FOUNDATION_CONFIG.brand.description}
            </p>
            <div className="rounded-md border border-[#FAF8F4]/15 bg-[#FAF8F4]/5 p-3.5 text-xs space-y-1 text-[#FAF8F4]/80">
              <p className="font-mono uppercase tracking-wider text-[#E8B85C]">
                Statutory Details (Pending Verification)
              </p>
              <p>Entity: {FOUNDATION_CONFIG.registration.legalEntityType}</p>
              <p>12A / 80G: {FOUNDATION_CONFIG.registration.reg80G}</p>
              <p>CSR-1: {FOUNDATION_CONFIG.registration.csr1}</p>
            </div>
          </div>

          {/* Organisation Links */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#E8B85C]">
              Organisation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/80">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/history" className="hover:text-white transition-colors">Our History</Link></li>
              <li><Link to="/mission-vision" className="hover:text-white transition-colors">Mission &amp; Vision</Link></li>
              <li><Link to="/leadership" className="hover:text-white transition-colors">Founder &amp; Leadership</Link></li>
              <li><Link to="/awards" className="hover:text-white transition-colors">Awards &amp; Recognition</Link></li>
              <li><Link to="/transparency" className="hover:text-white transition-colors">Annual Reports</Link></li>
            </ul>
          </div>

          {/* Programmes & Action Links */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#E8B85C]">
              Programmes &amp; Action
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/80">
              <li><Link to="/programmes" className="hover:text-white transition-colors">Our Programmes</Link></li>
              <li><Link to="/impact" className="hover:text-white transition-colors">Our Impact</Link></li>
              <li><Link to="/stories" className="hover:text-white transition-colors">Stories of Change</Link></li>
              <li><Link to="/campaigns" className="hover:text-white transition-colors">Active Campaigns</Link></li>
              <li><Link to="/csr" className="hover:text-white transition-colors">CSR Partnerships</Link></li>
              <li><Link to="/volunteer" className="hover:text-white transition-colors">Volunteer With Us</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Photo Gallery</Link></li>
              <li><Link to="/news" className="hover:text-white transition-colors">News &amp; Media</Link></li>
            </ul>
          </div>

          {/* Contact & Field Dispatch */}
          <div className="sm:col-span-4 lg:col-span-3 space-y-5">
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#E8B85C]">
                Contact (Placeholders)
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#FAF8F4]/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E8B85C]" />
                  <span>{FOUNDATION_CONFIG.contact.registeredAddress.value}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#E8B85C]" />
                  <span>{FOUNDATION_CONFIG.contact.phonePrimary.value}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#E8B85C]" />
                  <span>{FOUNDATION_CONFIG.contact.primaryEmail.value}</span>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium text-[#FAF8F4]/90">Field Dispatch Newsletter (Demo)</p>
              {subscribed ? (
                <p className="mt-2 inline-flex items-center gap-1.5 rounded bg-[#1E4D3B] px-3 py-2 text-xs text-[#FAF8F4]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#E8B85C]" />
                  <span>Demo subscription recorded locally (Phase 1).</span>
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-2 flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="your@email.org"
                    aria-label="Email for newsletter"
                    className="w-full rounded-md border border-[#FAF8F4]/20 bg-[#FAF8F4]/10 px-3 py-1.5 text-xs text-white placeholder:text-[#FAF8F4]/50"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-md bg-[#C2592B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#A2471F]"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Policies Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[#FAF8F4]/15 pt-7 text-xs text-[#FAF8F4]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Anjandri Foundation. Phase 1 Frontend Build by{' '}
            <span className="text-[#FAF8F4]">Valantra Studios</span>.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <Link to="/refund-policy" className="hover:text-white transition-colors">Donation &amp; Refund Policy</Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 font-mono text-[#E8B85C] hover:underline"
            >
              <span>Admin Preview</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
