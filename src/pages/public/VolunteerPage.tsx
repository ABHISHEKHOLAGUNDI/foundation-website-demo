import { useState, type FormEvent } from 'react';
import { BookOpen, CheckCircle2, ChevronDown, Globe, HandHeart, Laptop } from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';

const VOLUNTEER_TRACKS = [
  {
    id: 'teaching',
    label: 'Teaching & Mentoring',
    icon: BookOpen,
    roles: [
      { title: 'Weekend Subject Mentor', mode: 'On-Site', commitment: '3 hrs / week', desc: 'Support mathematics, reading, and spoken English circles at bridge centres.' },
      { title: 'Career & Scholarship Coach', mode: 'Hybrid', commitment: '4 hrs / month', desc: 'Guide Class 10–12 learners on applications, resumes, and interviews.' },
      { title: 'Creative Arts & Sports Facilitator', mode: 'On-Site', commitment: 'Weekend Sessions', desc: 'Lead storytelling, drawing, music, or outdoor team games.' },
    ],
  },
  {
    id: 'online',
    label: 'Online & Pro-Bono Skills',
    icon: Laptop,
    roles: [
      { title: 'Content & Case Study Writer', mode: 'Remote', commitment: 'Flexible', desc: 'Draft empathetic field updates, newsletters, and educational blog posts.' },
      { title: 'Finance & Compliance Mentor', mode: 'Remote', commitment: '4 hrs / month', desc: 'Assist with spreadsheet templates, budgeting reviews, and process audits.' },
      { title: 'Design, Photography & Digital Advocacy', mode: 'Hybrid', commitment: 'Project-Based', desc: 'Amplify verified campaigns across online communities or document events.' },
    ],
  },
  {
    id: 'field',
    label: 'Health & Community Drives',
    icon: Globe,
    roles: [
      { title: 'Health Camp Coordinator', mode: 'On-Site', commitment: 'Bi-Monthly Sundays', desc: 'Help manage patient registration, triage queues, and pharmacy desks.' },
      { title: 'Kit Packing & Distribution Lead', mode: 'On-Site', commitment: 'Seasonal Drives', desc: 'Organise school kits, ration packs, and sapling plantation volunteers.' },
      { title: 'Corporate Group Volunteering', mode: 'On-Site', commitment: 'Custom Day', desc: 'Coordinate employee teams for interactive workshops with students.' },
    ],
  },
];

const VOLUNTEER_FAQS = [
  {
    q: 'Do I need prior NGO or teaching experience to volunteer?',
    a: 'No specialised degree is required for most tracks—consistency, empathy, and respect for child safeguarding guidelines matter most. Structured orientation is provided before placement.',
  },
  {
    q: 'Can I contribute remotely if I live outside the project district?',
    a: 'Yes. Online supporters, content writers, curriculum designers, and pro-bono technical/finance mentors contribute effectively from anywhere.',
  },
  {
    q: 'What safeguarding checks apply to on-site volunteers?',
    a: 'Every volunteer interacting directly with children or care spaces reviews and signs our Child Protection & Safeguarding Charter and completes basic ID verification (implemented in Phase 2).',
  },
];

export function VolunteerPage() {
  const [activeTrack, setActiveTrack] = useState(VOLUNTEER_TRACKS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Teaching & Mentoring');
  const [availability, setAvailability] = useState('Weekends (On-Site)');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const track = VOLUNTEER_TRACKS.find((t) => t.id === activeTrack) ?? VOLUNTEER_TRACKS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.includes('@') || phone.trim().length < 8) {
      setFormError('Please provide your name, a valid email address, and a 10-digit phone number.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <>
      <PageHead
        title="Volunteer With Us"
        description="Join Anjandri Foundation as an on-site educator, health-camp volunteer, or remote pro-bono mentor."
      />
      <PageHero
        eyebrow="People Powered"
        title="Volunteer With Anjandri Foundation"
        description="Sustainable community change grows when everyday citizens share their time, skills, and encouragement alongside field teams."
        breadcrumbs={[{ label: 'Volunteer With Us' }]}
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Intro Split */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                <HandHeart className="h-4 w-4" />
                <span>Why Volunteer</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[#162620]">
                One of the greatest gifts you can share is steady presence.
              </h2>
              <p className="text-base leading-relaxed text-[#4A5952]">
                Whether you are a college student, working professional, retired educator, or
                corporate team, there is a meaningful role matched to your schedule—from classroom
                mentoring to remote pro-bono support.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#E2DDD2]">
                <img
                  src="/images/volunteer-field.jpg"
                  alt="Volunteers and community elders planting saplings and packing kits"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Interactive Role Tabs */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#162620] sm:text-3xl">
              Explore Volunteering Tracks
            </h2>
            <div className="mt-5 flex flex-wrap gap-2 border-b border-[#E2DDD2] pb-4">
              {VOLUNTEER_TRACKS.map((t) => {
                const Icon = t.icon;
                const active = t.id === activeTrack;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTrack(t.id)}
                    className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-[#1E4D3B] text-white'
                        : 'border border-[#E2DDD2] bg-[#FAF8F4] text-[#4A5952] hover:bg-[#F3EFE6]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {track.roles.map((role) => (
                <div
                  key={role.title}
                  className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded bg-[#F3EFE6] px-2.5 py-1 font-semibold text-[#1E4D3B]">
                      {role.mode}
                    </span>
                    <span className="font-mono text-[#4A5952]">{role.commitment}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#162620]">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5952]">{role.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Form + Accordion FAQ */}
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-xl border border-[#E2DDD2] bg-[#F3EFE6]/70 p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-[#162620]">
                Volunteer Expression of Interest (Phase 1 Demo)
              </h2>
              <p className="mt-1.5 text-sm text-[#4A5952]">
                Share your interests and availability. Validated locally for Phase 1 demonstration.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-lg border border-[#1E4D3B]/30 bg-[#FAF8F4] p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[#1E4D3B]">
                    <CheckCircle2 className="h-5 w-5" />
                    <h3 className="font-serif text-lg font-semibold">
                      Volunteer Application Validated (Demo State)
                    </h3>
                  </div>
                  <p className="text-sm text-[#4A5952]">
                    Thank you, <strong>{fullName}</strong>! Your preference for{' '}
                    <strong>{interest}</strong> ({availability}) is confirmed in this Phase 1
                    frontend preview. Live onboarding notifications will be enabled in Phase 2.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setEmail('');
                      setPhone('');
                      setNotes('');
                    }}
                    className="rounded-md border border-[#1E4D3B] px-4 py-2 text-xs font-semibold text-[#1E4D3B]"
                  >
                    Reset Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#162620]">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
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
                      placeholder="you@example.com"
                      className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-base md:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#162620]">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-base md:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#162620]">Preferred Track</label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-base md:text-sm"
                    >
                      <option>Teaching &amp; Mentoring</option>
                      <option>Online &amp; Pro-Bono Skills</option>
                      <option>Health &amp; Community Drives</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#162620]">Availability</label>
                    <select
                      value={availability}
                      onChange={(e) => setAvailability(e.target.value)}
                      className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-base md:text-sm"
                    >
                      <option>Weekends (On-Site)</option>
                      <option>Weekday Evenings (Hybrid / Remote)</option>
                      <option>Flexible Project-Based (Remote)</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#162620]">
                      Skills or Motivation (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Languages spoken, teaching subjects, or relevant skills..."
                      className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-base md:text-sm"
                    />
                  </div>
                  {formError && (
                    <p className="sm:col-span-2 text-xs font-medium text-[#C2592B]">{formError}</p>
                  )}
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="rounded-md bg-[#C2592B] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#A2471F]"
                    >
                      Submit Volunteer Interest (Demo)
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* FAQ Accordion */}
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#162620]">
                Volunteering FAQs
              </h2>
              <div className="space-y-3">
                {VOLUNTEER_FAQS.map((item, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4]"
                    >
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setOpenFaq(open ? null : idx)}
                        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-semibold text-[#162620]"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {open && (
                        <div className="border-t border-[#E2DDD2] px-5 py-3.5 text-sm leading-relaxed text-[#4A5952]">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
