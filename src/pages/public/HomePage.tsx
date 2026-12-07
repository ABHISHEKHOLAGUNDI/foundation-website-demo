import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  HandHeart,
  Heart,
  Newspaper,
  Quote,
  ShieldCheck,
} from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { ProgrammeCard } from '../../components/ProgrammeCard';
import { StoryCard } from '../../components/StoryCard';
import { CampaignCard } from '../../components/CampaignCard';
import { ImpactStatsBand } from '../../components/ImpactStatsBand';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { Modal } from '../../components/Modal';
import { CtaBand } from '../../components/CtaBand';
import { Reveal } from '../../components/Reveal';
import { useDemoState } from '../../components/DemoStateContext';
import { PROGRAMMES } from '../../data/programmes';
import { STORIES_OF_CHANGE, NEWS_ARTICLES, TESTIMONIALS, type StoryItem } from '../../data/stories';
import { COMPLIANCE_DOCUMENTS } from '../../data/transparency';

const HOME_PROG_FILTERS = ['All', 'Education', 'Residential Care', 'Healthcare & Nutrition', 'Women Empowerment'] as const;

export function HomePage() {
  const { heroHeadline, heroSubheadline, campaigns } = useDemoState();
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);
  const [progFilter, setProgFilter] = useState<string>('All');
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const displayedProgrammes =
    progFilter === 'All'
      ? PROGRAMMES.slice(0, 4)
      : PROGRAMMES.filter((p) => p.category === progFilter);

  const featuredCampaigns = campaigns.slice(0, 3);
  const featuredNews = NEWS_ARTICLES.slice(0, 3);
  const currentQuote = TESTIMONIALS[testimonialIdx] ?? TESTIMONIALS[0];

  return (
    <>
      <PageHead
        title="Home"
        description="Anjandri Foundation — Advancing holistic child education, compassionate healthcare, nutrition, and dignified community livelihoods."
      />

      {/* 1. MOBILE-FIRST HERO (Unobstructed top photo on mobile; full-bleed overlay on desktop) */}
      <section className="relative overflow-hidden bg-[#162620] text-[#FAF8F4]">
        {/* Mobile Hero Photo Banner (clean, zero text covering faces) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden sm:hidden">
          <img
            src="/images/hero-community.jpg"
            alt="Children studying together in a sunlit community courtyard"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#162620] to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Desktop / Tablet Full-Bleed Background Image */}
        <img
          src="/images/hero-community.jpg"
          alt="Children studying together in a sunlit community courtyard"
          fetchPriority="high"
          decoding="async"
          className="hidden sm:block sm:absolute sm:inset-0 sm:h-full sm:w-full sm:object-cover sm:object-center"
        />
        <div
          className="hidden sm:block sm:absolute sm:inset-0 sm:bg-gradient-to-r sm:from-[#162620]/92 sm:via-[#162620]/70 sm:to-[#162620]/20"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-8 pt-2 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-2xl space-y-3.5 sm:space-y-6 fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F4]/25 bg-[#1E4D3B]/60 px-3 py-1 text-[11px] font-medium text-[#E8B85C] sm:bg-[#162620]/70 sm:text-xs">
              <span>Anjandri Foundation · Dignity, Care &amp; Opportunity</span>
            </div>

            <h1 className="font-serif text-[1.75rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              {heroHeadline}
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#FAF8F4]/85 sm:text-lg">
              {heroSubheadline}
            </p>

            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center sm:gap-4">
              <Link
                to="/donate"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#C2592B] px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#A2471F] active:scale-[0.99] transition-all sm:w-auto sm:py-3.5"
              >
                <Heart className="h-4 w-4" />
                <span>Donate Now</span>
              </Link>
              <Link
                to="/programmes"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#FAF8F4]/40 bg-[#FAF8F4]/10 px-6 py-3 text-sm font-semibold text-white hover:bg-[#FAF8F4]/20 active:scale-[0.99] transition-all sm:w-auto sm:py-3.5"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-[11px] text-[#FAF8F4]/80 sm:text-xs">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#E8B85C]" />
                12A / 80G / CSR-1 Ready Architecture
              </span>
              <Link to="/transparency" className="underline decoration-[#FAF8F4]/40 underline-offset-4 hover:text-white">
                Transparency &amp; Reports
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL INTRODUCTION & VISUAL STORYTELLING */}
      <Reveal>
        <section className="border-b border-[#E2DDD2] bg-[#FAF8F4] py-12 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-3 sm:gap-4 items-end">
                <div className="col-span-7 sm:col-span-8 overflow-hidden rounded-xl border border-[#E2DDD2] shadow-md">
                  <img
                    src="/images/prog-education.jpg"
                    alt="Students engaging with books alongside a teacher mentor"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="col-span-5 sm:col-span-4 overflow-hidden rounded-xl border border-[#E2DDD2] shadow-md">
                  <img
                    src="/images/story-student.jpg"
                    alt="Confident student holding school notebooks"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                About Anjandri Foundation
              </p>
              <h2 className="font-serif text-2xl font-semibold leading-snug text-[#162620] sm:text-4xl">
                Stewardship built on compassion, local trust, and steady accompaniment.
              </h2>
              <p className="text-sm leading-relaxed text-[#4A5952] sm:text-base">
                Rather than one-off charity drives, Anjandri Foundation focuses on consistent,
                everyday support—helping children stay nourished and in school, guiding families
                toward preventive healthcare without stigma, and enabling women to build steady
                incomes close to home.
              </p>
              <div className="grid gap-2.5 pt-1 sm:grid-cols-2">
                {[
                  'Child-first safeguarding framework',
                  'Neighbourhood bridge classrooms',
                  'Preventive health & nutrition camps',
                  'Transparent donor & CSR stewardship',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs font-medium text-[#162620] sm:text-sm">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E4D3B]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-5 pt-2 text-xs font-semibold sm:text-sm">
                <Link to="/about" className="inline-flex items-center gap-1.5 text-[#1E4D3B] hover:text-[#C2592B]">
                  <span>About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/leadership" className="inline-flex items-center gap-1.5 text-[#1E4D3B] hover:text-[#C2592B]">
                  <span>Leadership</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/history" className="inline-flex items-center gap-1.5 text-[#1E4D3B] hover:text-[#C2592B]">
                  <span>Our History</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 3. FULL-WIDTH EMPATHY STATEMENT BAND */}
      <Reveal>
        <section className="bg-[#1E4D3B] py-10 text-[#FAF8F4] sm:py-14">
          <div className="mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6">
            <Quote className="h-6 w-6 text-[#E8B85C] sm:h-7 sm:w-7" />
            <p className="mt-3 font-serif text-xl font-medium italic leading-relaxed sm:mt-4 sm:text-3xl">
              “Circumstance should never decide a child’s horizon. When communities have safe schools,
              healthcare, and respect, dignity flourishes on its own.”
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-[#FAF8F4]/70 sm:mt-4 sm:text-xs">
              Anjandri Foundation Guiding Ethos
            </p>
          </div>
        </section>
      </Reveal>

      {/* 4. DYNAMIC INTERACTIVE PROGRAMMES SECTION (Swipe Rail on Mobile, Grid on Desktop) */}
      <Reveal>
        <section className="py-12 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                  Core Interventions
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#162620] sm:text-4xl">
                  Programmes &amp; Initiatives
                </h2>
              </div>
              <Link
                to="/programmes"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1E4D3B] hover:text-[#C2592B]"
              >
                <span>View All {PROGRAMMES.length} Programmes</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Interactive Category Filter Chips */}
            <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              {HOME_PROG_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setProgFilter(cat)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    progFilter === cat
                      ? 'bg-[#1E4D3B] text-white'
                      : 'border border-[#E2DDD2] bg-[#FAF8F4] text-[#4A5952] hover:bg-[#F3EFE6]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Mobile horizontal snap rail -> Desktop 4-col grid */}
            <div className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 no-scrollbar md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-4">
              {displayedProgrammes.map((prog) => (
                <div key={prog.id} className="w-[82vw] max-w-[330px] shrink-0 snap-start md:w-auto md:max-w-none">
                  <ProgrammeCard programme={prog} />
                </div>
              ))}
            </div>
            <p className="mt-1 text-right font-mono text-[11px] text-[#4A5952] md:hidden">
              Swipe horizontally to explore →
            </p>
          </div>
        </section>
      </Reveal>

      {/* 5. ANIMATED IMPACT STATISTICS */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
          <ImpactStatsBand />
          <div className="mt-3 text-right">
            <Link to="/impact" className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E4D3B] hover:underline sm:text-sm">
              <span>Explore Impact Methodology</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </Reveal>

      {/* 6. STORIES OF CHANGE + INTERACTIVE TESTIMONIAL CAROUSEL */}
      <Reveal>
        <section className="border-y border-[#E2DDD2] bg-[#F3EFE6]/60 py-12 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                  Human Stories
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#162620] sm:text-4xl">
                  Stories of Change
                </h2>
              </div>
              <Link
                to="/stories"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1E4D3B] hover:text-[#C2592B]"
              >
                <span>All Stories &amp; Testimonials</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Mobile horizontal snap rail -> Desktop 3-col grid */}
            <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 no-scrollbar md:mt-10 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
              {STORIES_OF_CHANGE.map((story) => (
                <div key={story.id} className="w-[84vw] max-w-[350px] shrink-0 snap-start md:w-auto md:max-w-none">
                  <StoryCard story={story} onReadMore={setActiveStory} />
                </div>
              ))}
            </div>

            {/* Interactive Testimonial Switcher */}
            <div className="mt-8 rounded-xl border border-[#E2DDD2] bg-[#FAF8F4] p-5 sm:mt-10 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#F3EFE6] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E4D3B]">
                      {currentQuote.category}
                    </span>
                    <PlaceholderBadge compact label="Sample Quote" />
                  </div>
                  <blockquote className="mt-3 font-serif text-lg italic leading-relaxed text-[#162620] sm:text-xl">
                    “{currentQuote.quote}”
                  </blockquote>
                  <p className="mt-3 text-xs font-semibold text-[#1E4D3B] sm:text-sm">
                    {currentQuote.author} —{' '}
                    <span className="font-normal text-[#4A5952]">{currentQuote.role}</span>
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-end">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous testimonial"
                      onClick={() =>
                        setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2DDD2] bg-white text-[#162620] hover:bg-[#F3EFE6]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next testimonial"
                      onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2DDD2] bg-white text-[#162620] hover:bg-[#F3EFE6]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                  <Link
                    to="/stories"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2592B] hover:underline sm:text-sm"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Community Voices</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 7. LIVE CAMPAIGN HIGHLIGHTS */}
      <Reveal>
        <section className="py-12 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                  Direct Support
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#162620] sm:text-4xl">
                  Focused Appeals &amp; Campaigns
                </h2>
              </div>
              <Link
                to="/campaigns"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1E4D3B] hover:text-[#C2592B]"
              >
                <span>Explore All Campaigns</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 no-scrollbar md:mt-10 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
              {featuredCampaigns.map((camp) => (
                <div key={camp.id} className="w-[84vw] max-w-[350px] shrink-0 snap-start md:w-auto md:max-w-none">
                  <CampaignCard campaign={camp} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* 8. CSR & VOLUNTEER DUAL SHOWCASE */}
      <Reveal>
        <section className="border-t border-[#E2DDD2] bg-[#F3EFE6]/65 py-12 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:gap-8 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#E2DDD2] bg-[#FAF8F4]">
              <div className="aspect-[16/9] overflow-hidden bg-[#E2DDD2]">
                <img
                  src="/images/prog-livelihood.jpg"
                  alt="Women artisans collaborating in a sunlit livelihood training centre"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                    <Building2 className="h-4 w-4" />
                    <span>Corporate Social Responsibility</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#162620] sm:text-2xl">
                    Partner on Schedule VII &amp; SDG-Aligned Programmes
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5952]">
                    Structured corporate collaboration under Section 135—with milestone reporting,
                    CSR-1 / 80G readiness, and curated employee volunteering days.
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    to="/csr"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1E4D3B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#15382A] transition-colors sm:w-auto"
                  >
                    <span>Explore CSR Partnerships</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#E2DDD2] bg-[#FAF8F4]">
              <div className="aspect-[16/9] overflow-hidden bg-[#E2DDD2]">
                <img
                  src="/images/volunteer-field.jpg"
                  alt="Volunteers and community elders planting saplings and packing kits"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                    <HandHeart className="h-4 w-4" />
                    <span>Volunteer With Us</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#162620] sm:text-2xl">
                    Lend Your Time, Skills, or Mentorship
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5952]">
                    From weekend classroom teaching and health-camp support to pro-bono accounting,
                    design, and content mentoring—contribute on-site or remotely.
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    to="/volunteer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#C2592B] px-5 py-3 text-sm font-semibold text-[#C2592B] hover:bg-[#C2592B] hover:text-white transition-colors sm:w-auto"
                  >
                    <span>See Volunteer Pathways</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 9. LATEST NEWS & TRANSPARENCY SNAPSHOT */}
      <Reveal>
        <section className="py-12 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                    Dispatches
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#162620] sm:text-3xl">
                    Latest News &amp; Field Updates
                  </h2>
                </div>
                <Link to="/news" className="text-sm font-semibold text-[#1E4D3B] hover:underline">
                  All Updates →
                </Link>
              </div>
              <div className="mt-5 divide-y divide-[#E2DDD2] rounded-lg border border-[#E2DDD2] bg-[#FAF8F4]">
                {featuredNews.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col gap-3.5 p-4 hover:bg-[#F3EFE6]/50 transition-colors sm:flex-row sm:items-center sm:p-5"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="h-36 w-full shrink-0 rounded-md object-cover sm:h-24 sm:w-32"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5952]">
                        <span className="inline-flex items-center gap-1 font-semibold text-[#1E4D3B]">
                          <Newspaper className="h-3.5 w-3.5" />
                          {item.category}
                        </span>
                        <span>•</span>
                        <span>{item.date}</span>
                      </div>
                      <h3 className="mt-1 font-serif text-base font-semibold text-[#162620] sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#4A5952] sm:text-sm">{item.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#E2DDD2] bg-[#F3EFE6]/70 p-5 sm:p-7">
                <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                  Accountability
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#162620]">
                  Annual Reports &amp; Transparency
                </h2>
                <p className="mt-2 text-sm text-[#4A5952]">
                  Institutional registrations, audited financial summaries, and safeguarding
                  charters structured for open public inspection.
                </p>

                <ul className="mt-5 space-y-2.5">
                  {COMPLIANCE_DOCUMENTS.slice(0, 5).map((doc) => (
                    <li
                      key={doc.id}
                      className="flex items-center justify-between gap-3 rounded-md border border-[#E2DDD2] bg-[#FAF8F4] px-3.5 py-2.5 text-xs"
                    >
                      <span className="flex items-center gap-2 font-medium text-[#162620]">
                        <FileText className="h-4 w-4 shrink-0 text-[#1E4D3B]" />
                        <span>{doc.title}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-[#7C520B]">
                        {doc.referenceCode}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <Link
                    to="/transparency"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#1E4D3B] bg-[#FAF8F4] px-4 py-3 text-sm font-semibold text-[#1E4D3B] hover:bg-[#1E4D3B] hover:text-white transition-colors"
                  >
                    <span>Visit Transparency Hub</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 10. FINAL CTA BAND */}
      <CtaBand />

      {/* Story Reader Modal */}
      <Modal
        open={Boolean(activeStory)}
        onClose={() => setActiveStory(null)}
        title={activeStory?.title ?? ''}
        subtitle={activeStory ? `${activeStory.beneficiaryName} · ${activeStory.programme}` : ''}
      >
        {activeStory && (
          <div className="space-y-4">
            <img
              src={activeStory.image}
              alt={activeStory.title}
              className="aspect-[16/9] w-full rounded-lg object-cover object-top"
            />
            <PlaceholderBadge alwaysShow label="Illustrative Phase 1 Story" />
            <div className="space-y-3 text-sm leading-relaxed text-[#4A5952]">
              {activeStory.fullStory.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
            <div className="rounded-md bg-[#F3EFE6] p-4 text-sm font-semibold text-[#1E4D3B]">
              Key Outcome: {activeStory.outcomeHighlight}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
