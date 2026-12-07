import { useState, type FormEvent } from 'react';
import { Building2, CheckCircle2, FileCheck2, ShieldCheck, Target } from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { FOUNDATION_CONFIG } from '../../data/foundationConfig';

export function CsrPage() {
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [focusArea, setFocusArea] = useState('Education & Smart Learning');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !contactName.trim() || !email.includes('@')) {
      setError('Please enter your company name, contact person, and a valid work email.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      <PageHead
        title="CSR & Corporate Partnerships"
        description="Collaborate with Anjandri Foundation under Companies Act Section 135 Schedule VII for measurable community impact."
      />
      <PageHero
        eyebrow="Corporate Social Responsibility"
        title="CSR &amp; Institutional Partnerships"
        description="Structured, accountable partnerships aligning corporate social mandates with Schedule VII priorities and UN Sustainable Development Goals."
        breadcrumbs={[{ label: 'CSR & Corporate Partnerships' }]}
        hasPlaceholderNote
        placeholderNote="CSR-1 & 80G certificate numbers awaiting client document upload"
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Why Partner + Statutory Context */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-serif text-3xl font-semibold text-[#162620]">
                Built for Transparency, Compliance &amp; Grassroots Depth
              </h2>
              <p className="text-base leading-relaxed text-[#4A5952]">
                Under Section 135 of the Companies Act, 2013, qualifying enterprises allocate 2% of
                average net profits toward structured social development. Anjandri Foundation’s
                CSR partnership desk is architected to provide clean project scoping, milestone-linked
                utilisation reports, and employee volunteering engagement.
              </p>

              <div className="grid gap-4 pt-2 sm:grid-cols-3">
                {[
                  {
                    icon: ShieldCheck,
                    title: 'Compliance',
                    text: 'Structured for CSR-1, 12A, 80G, and periodic statutory audits.',
                  },
                  {
                    icon: Target,
                    title: 'Efficiency',
                    text: 'Clear per-unit budgets with quarterly baseline-to-endline tracking.',
                  },
                  {
                    icon: Building2,
                    title: 'Engagement',
                    text: 'Curated employee volunteering days, field visits, and impact briefs.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5"
                  >
                    <item.icon className="h-5 w-5 text-[#1E4D3B]" />
                    <h3 className="mt-3 font-serif text-lg font-semibold text-[#162620]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A5952]">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Applicability & CSR Registration Box */}
            <div className="lg:col-span-5 rounded-xl border border-[#E2DDD2] bg-[#F3EFE6]/80 p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-xl font-semibold text-[#162620]">
                  CSR Readiness Profile
                </h3>
                <PlaceholderBadge compact label="Pending Upload" />
              </div>
              <dl className="space-y-3 text-sm">
                <div className="border-b border-[#E2DDD2] pb-2.5">
                  <dt className="font-mono text-[11px] uppercase text-[#4A5952]">MCA CSR-1 ID</dt>
                  <dd className="mt-0.5 font-medium text-[#162620]">
                    {FOUNDATION_CONFIG.registration.csr1}
                  </dd>
                </div>
                <div className="border-b border-[#E2DDD2] pb-2.5">
                  <dt className="font-mono text-[11px] uppercase text-[#4A5952]">80G / 12A Status</dt>
                  <dd className="mt-0.5 font-medium text-[#162620]">
                    {FOUNDATION_CONFIG.registration.reg80G}
                  </dd>
                </div>
                <div className="border-b border-[#E2DDD2] pb-2.5">
                  <dt className="font-mono text-[11px] uppercase text-[#4A5952]">CSR Desk Email</dt>
                  <dd className="mt-0.5 font-medium text-[#162620]">
                    {FOUNDATION_CONFIG.contact.csrEmail.value}
                  </dd>
                </div>
              </dl>
              <div className="rounded-md bg-[#FAF8F4] p-4 text-xs text-[#4A5952]">
                <p className="font-semibold text-[#162620]">Section 135 Applicability Reference</p>
                <p className="mt-1">
                  Net worth ≥ ₹500 Cr, Turnover ≥ ₹1,000 Cr, or Net Profit ≥ ₹5 Cr in the
                  immediately preceding financial year.
                </p>
              </div>
            </div>
          </div>

          {/* 6 CSR Focus Pillars */}
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
              Schedule VII Thematic Areas
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#162620] sm:text-3xl">
              Collaboration Opportunities
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: 'School Adoption & Smart Classrooms',
                  schedule: 'Schedule VII (ii) · SDG 4',
                  desc: 'Sponsor bridge classrooms, digital workstations, libraries, and annual student learning kits.',
                },
                {
                  title: 'Preventive Health & Nutrition Drives',
                  schedule: 'Schedule VII (i) · SDG 2 & 3',
                  desc: 'Fund mobile screening camps, maternal iron-nutrition packs, and midday meal support.',
                },
                {
                  title: 'Residential Care & Child Safeguarding',
                  schedule: 'Schedule VII (i) & (iii)',
                  desc: 'Underwrite safe residential nutrition, medical monitoring, and aftercare scholarships.',
                },
                {
                  title: 'Women’s Skill & Livelihood Hubs',
                  schedule: 'Schedule VII (ii) & (iii) · SDG 5',
                  desc: 'Support certified tailoring/enterprise cohorts and machine toolkits for women collectives.',
                },
                {
                  title: 'Employee Workplace Volunteering',
                  schedule: 'Corporate Engagement',
                  desc: 'Organise structured mentorship, kit-packing, and pro-bono capability workshops.',
                },
                {
                  title: 'Disaster Relief & Rural Resilience',
                  schedule: 'Schedule VII (x) & (xii)',
                  desc: 'Standby emergency ration, clean water, and community entitlement clinics.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6"
                >
                  <span className="font-mono text-[11px] text-[#C2592B]">{card.schedule}</span>
                  <h3 className="mt-2 font-serif text-lg font-semibold text-[#162620]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5952]">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CSR Inquiry Form */}
          <div className="rounded-xl border border-[#E2DDD2] bg-[#F3EFE6]/70 p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-3">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                  <FileCheck2 className="h-4 w-4" />
                  <span>Proposal Request (Phase 1 Preview)</span>
                </div>
                <h2 className="font-serif text-2xl font-semibold text-[#162620]">
                  Initiate a CSR Conversation
                </h2>
                <p className="text-sm leading-relaxed text-[#4A5952]">
                  Submit an exploratory partnership note. In Phase 1, form submission validates
                  locally and displays a confirmation preview without transmitting backend emails.
                </p>
              </div>

              <div className="lg:col-span-7">
                {submitted ? (
                  <div className="rounded-lg border border-[#1E4D3B]/30 bg-[#FAF8F4] p-6 space-y-3">
                    <div className="flex items-center gap-2 text-[#1E4D3B]">
                      <CheckCircle2 className="h-5 w-5" />
                      <h3 className="font-serif text-lg font-semibold">
                        CSR Inquiry Validated (Phase 1 Demo)
                      </h3>
                    </div>
                    <p className="text-sm text-[#4A5952]">
                      Thank you, <strong>{contactName}</strong> ({company}). Your interest in{' '}
                      <strong>{focusArea}</strong> has been formatted for preview. Backend CRM
                      routing will be connected in Phase 2.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setCompany('');
                        setContactName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="rounded-md border border-[#1E4D3B] px-4 py-2 text-xs font-semibold text-[#1E4D3B]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#162620]">
                        Organisation / Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g., Horizon Industries Ltd."
                        className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-base md:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#162620]">
                        Contact Person *
                      </label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Full name & designation"
                        className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-base md:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#162620]">
                        Corporate Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="csr@company.com"
                        className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-base md:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#162620]">
                        Preferred Focus Area
                      </label>
                      <select
                        value={focusArea}
                        onChange={(e) => setFocusArea(e.target.value)}
                        className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-base md:text-sm"
                      >
                        <option>Education &amp; Smart Learning</option>
                        <option>Healthcare &amp; Nutrition</option>
                        <option>Residential Care Infrastructure</option>
                        <option>Women’s Skill &amp; Livelihoods</option>
                        <option>Employee Volunteering</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#162620]">
                        Project Brief / Questions
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share preferred geography, timeline, or CSR budget bracket..."
                        className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-base md:text-sm"
                      />
                    </div>
                    {error && (
                      <p className="sm:col-span-2 text-xs font-medium text-[#C2592B]">{error}</p>
                    )}
                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        className="rounded-md bg-[#1E4D3B] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#15382A]"
                      >
                        Request CSR Concept Note (Demo)
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
