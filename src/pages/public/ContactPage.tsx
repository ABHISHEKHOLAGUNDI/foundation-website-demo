import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { FOUNDATION_CONFIG } from '../../data/foundationConfig';

export function ContactPage() {
  const [department, setDepartment] = useState<'General' | 'Donations & 80G' | 'CSR Desk' | 'Volunteering'>('General');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 10) {
      setError('Please enter your name, a valid email address, and a message (at least 10 characters).');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <>
      <PageHead
        title="Contact Us"
        description="Reach Anjandri Foundation’s office, donor support desk, CSR team, or volunteer coordinators."
      />
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Anjandri Foundation"
        description="Have a question about our programmes, CSR collaborations, volunteering, or governance? Reach our desk directly."
        breadcrumbs={[{ label: 'Contact Us' }]}
        hasPlaceholderNote
        placeholderNote="Addresses, phone numbers, and email aliases are placeholders awaiting client verification"
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Information Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border border-[#E2DDD2] bg-[#FAF8F4] p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-semibold text-[#162620]">
                  Office &amp; Centres
                </h2>
                <PlaceholderBadge compact label="Placeholder Info" />
              </div>

              <div className="space-y-4 text-sm text-[#4A5952]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C2592B]" />
                  <div>
                    <p className="font-semibold text-[#162620]">Registered Office</p>
                    <p>{FOUNDATION_CONFIG.contact.registeredAddress.value}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4D3B]" />
                  <div>
                    <p className="font-semibold text-[#162620]">Community Learning Centre</p>
                    <p>{FOUNDATION_CONFIG.contact.fieldCentreAddress.value}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4D3B]" />
                  <div>
                    <p className="font-semibold text-[#162620]">Helpline &amp; Office Desk</p>
                    <p>{FOUNDATION_CONFIG.contact.phonePrimary.value}</p>
                    <p>{FOUNDATION_CONFIG.contact.phoneSecondary.value}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4D3B]" />
                  <div>
                    <p className="font-semibold text-[#162620]">Email Desks</p>
                    <p>{FOUNDATION_CONFIG.contact.primaryEmail.value}</p>
                    <p>{FOUNDATION_CONFIG.contact.csrEmail.value}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4D3B]" />
                  <div>
                    <p className="font-semibold text-[#162620]">Visiting Hours</p>
                    <p>{FOUNDATION_CONFIG.contact.officeHours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#1E4D3B]/35 bg-[#F3EFE6]/60 p-8 text-center">
              <MapPin className="h-7 w-7 text-[#1E4D3B]" />
              <p className="mt-2 font-serif text-base font-semibold text-[#162620]">
                Interactive Map Embed Slot
              </p>
              <p className="mt-1 text-xs text-[#4A5952]">
                Verified GPS coordinates / Google Maps embed will be placed here once the official
                office address is confirmed.
              </p>
            </div>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-7 rounded-xl border border-[#E2DDD2] bg-[#F3EFE6]/70 p-6 sm:p-9">
            <h2 className="font-serif text-2xl font-semibold text-[#162620]">Send Us a Message</h2>
            <p className="mt-1.5 text-sm text-[#4A5952]">
              Select the relevant desk below. In Phase 1, this form demonstrates client-side
              validation without backend email dispatch.
            </p>

            {/* Department Selector Tabs */}
            <div className="mt-5 flex flex-wrap gap-2">
              {(['General', 'Donations & 80G', 'CSR Desk', 'Volunteering'] as const).map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setDepartment(dept)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    department === dept
                      ? 'bg-[#1E4D3B] text-white'
                      : 'border border-[#E2DDD2] bg-[#FAF8F4] text-[#4A5952] hover:bg-white'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>

            {sent ? (
              <div className="mt-6 rounded-lg border border-[#1E4D3B]/30 bg-[#FAF8F4] p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#1E4D3B]">
                  <CheckCircle2 className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-semibold">
                    Message Validated (Phase 1 Preview)
                  </h3>
                </div>
                <p className="text-sm text-[#4A5952]">
                  Thank you, <strong>{name}</strong>. Your inquiry routed to{' '}
                  <strong>{department}</strong> passed frontend validation. Live email delivery and
                  ticketing will be connected in Phase 2.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setSubject('');
                    setMessage('');
                  }}
                  className="rounded-md border border-[#1E4D3B] px-4 py-2 text-xs font-semibold text-[#1E4D3B]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#162620]">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-base md:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#162620]">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-base md:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#162620]">Phone (Optional)</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-base md:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#162620]">Subject</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={`Inquiry for ${department}`}
                    className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-base md:text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#162620]">Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our team help you?"
                    className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-base md:text-sm"
                  />
                </div>
                {error && (
                  <p className="sm:col-span-2 text-xs font-medium text-[#C2592B]">{error}</p>
                )}
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="rounded-md bg-[#C2592B] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#A2471F]"
                  >
                    Send Inquiry (Demo)
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
