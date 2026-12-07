import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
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
import { PROGRAMMES } from '../../data/programmes';
import { STORIES_OF_CHANGE, NEWS_ARTICLES, TESTIMONIALS, type StoryItem } from '../../data/stories';
import { CAMPAIGNS } from '../../data/campaigns';
import { COMPLIANCE_DOCUMENTS } from '../../data/transparency';

export function HomePage() {
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);

  const featuredProgrammes = PROGRAMMES.slice(0, 4);
  const featuredCampaigns = CAMPAIGNS.slice(0, 3);
  const featuredNews = NEWS_ARTICLES.slice(0, 3);

  return (
    <>
      <PageHead
        title="Home"
        description="Anjandri Foundation — Advancing holistic child education, compassionate healthcare, nutrition, and dignified community livelihoods."
      />

      {/* 1. IMMERSIVE FULL-WIDTH PHOTOGRAPHIC HERO */}
      <section className="relative overflow-hidden bg-[#162620] text-[#FAF8F4]">
        <img
          src="/images/hero-community.jpg"
          alt="Children studying together in a sunlit community courtyard"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#162620]/92 via-[#162620]/75 to-[#162620]/25"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-2xl space-y-6 fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F4]/25 bg-[#162620]/65 px-4 py-1.5 text-xs font-medium text-[#E8B85C] backdrop-blur-xs">
              <span>Anjandri Foundation · Dignity, Care &amp; Opportunity</span>
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Every child deserves learning, nourishment, and a future shaped in{' '}
              <span className="italic text-[#E8B85C]">dignity</span>.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#FAF8F4]/90 sm:text-lg">
              We stand alongside underserved families through neighbourhood learning centres,
              preventive health and nutrition outreach, safe care homes, and women’s livelihood
              collectives.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/donate"
                className="inline-flex items-center gap-2 rounded-md bg-[#C2592B] px-6 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-[#A2471F] transition-colors"
              >
                <Heart className="h-4 w-4" />
                <span>Donate Now</span>
              </Link>
              <Link
                to="/programmes"
                className="inline-flex items-center gap-2 rounded-md border border-[#FAF8F4]/40 bg-[#FAF8F4]/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs hover:bg-[#FAF8F4]/20 transition-colors"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-4 text-xs text-[#FAF8F4]/80">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#E8B85C]" />
                12A / 80G / CSR-1 Ready Governance
              </span>
              <span className="hidden sm:inline text-[#FAF8F4]/30">|</span>
              <Link to="/transparency" className="underline decoration-[#FAF8F4]/40 underline-offset-4 hover:text-white">
                View Annual Reports &amp; Transparency
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL INTRODUCTION & VISUAL STORYTELLING */}
      <section className="border-b border-[#E2DDD2] bg-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-8 overflow-hidden rounded-xl border border-[#E2DDD2] shadow-md">
                <img
                  src="/images/prog-education.jpg"
                  alt="Students engaging with books alongside a teacher mentor"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="col-span-4 overflow-hidden rounded-xl border border-[#E2DDD2] shadow-md">
                <img
                  src="/images/story-student.jpg"
                  alt="Confident student holding school notebooks"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
              About Anjandri Foundation
            </p>
            <h2 className="font-serif text-3xl font-semibold leading-snug text-[#162620] sm:text-4xl">
              Stewardship built on compassion, local trust, and steady accompaniment.
            </h2>
            <p className="text-base leading-relaxed text-[#4A5952]">
              Rather than one-off charity drives, Anjandri Foundation focuses on consistent,
              everyday support—helping children stay nourished and in school, guiding families
              toward preventive healthcare without stigma, and enabling women to build steady
              incomes close to home.
            </p>
            <div className="grid gap-3 pt-1 sm:grid-cols-2">
              {[
                'Child-first safeguarding framework',
                'Neighbourhood bridge classrooms',
                'Preventive health & nutrition camps',
                'Transparent donor & CSR stewardship',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm font-medium text-[#162620]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E4D3B]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-6 pt-3 text-sm font-semibold">
              <Link to="/about" className="inline-flex items-center gap-1.5 text-[#1E4D3B] hover:text-[#C2592B]">
                <span>About the Foundation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/leadership" className="inline-flex items-center gap-1.5 text-[#1E4D3B] hover:text-[#C2592B]">
                <span>Founder &amp; Trustees</span>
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

      {/* 3. FULL-WIDTH EMPATHY STATEMENT BAND */}
      <section className="bg-[#1E4D3B] py-12 text-[#FAF8F4] sm:py-14">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6">
          <Quote className="h-7 w-7 text-[#E8B85C]" />
          <p className="mt-4 font-serif text-2xl font-medium italic leading-relaxed sm:text-3xl">
            “Circumstance should never decide a child’s horizon. When communities have safe schools,
            healthcare, and respect, dignity flourishes on its own.”
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-widest text-[#FAF8F4]/70">
            Anjandri Foundation Guiding Ethos
          </p>
        </div>
      </section>

      {/* 4. PROGRAMMES & INITIATIVES */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                Core Interventions
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#162620] sm:text-4xl">
                Programmes &amp; Initiatives
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#4A5952] sm:text-base">
                Four pillars of grassroots work structured for measurable human outcomes and transparent reporting.
              </p>
            </div>
            <Link
              to="/programmes"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1E4D3B] hover:text-[#C2592B]"
            >
              <span>View All {PROGRAMMES.length} Programmes</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProgrammes.map((prog) => (
              <ProgrammeCard key={prog.id} programme={prog} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. IMPACT STATISTICS */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <ImpactStatsBand />
        <div className="mt-4 text-right">
          <Link to="/impact" className="inline-flex items-center gap-1 text-sm font-semibold text-[#1E4D3B] hover:underline">
            <span>Explore Impact Methodology &amp; Regional Footprint</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 6. STORIES OF CHANGE */}
      <section className="border-y border-[#E2DDD2] bg-[#F3EFE6]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                Human Stories
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#162620] sm:text-4xl">
                Stories of Change
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#4A5952] sm:text-base">
                Journeys illustrating how steady community-led classrooms, clinics, and workshops
                restore agency and confidence.
              </p>
            </div>
            <Link
              to="/stories"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1E4D3B] hover:text-[#C2592B]"
            >
              <span>All Stories &amp; Testimonials</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STORIES_OF_CHANGE.map((story) => (
              <StoryCard key={story.id} story={story} onReadMore={setActiveStory} />
            ))}
          </div>

          {/* Community Voice Highlight */}
          <div className="mt-10 rounded-xl border border-[#E2DDD2] bg-[#FAF8F4] p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <PlaceholderBadge compact label="Sample Partner Quote" />
                <blockquote className="mt-2 font-serif text-xl italic leading-relaxed text-[#162620]">
                  “{TESTIMONIALS[0].quote}”
                </blockquote>
                <p className="mt-3 text-sm font-semibold text-[#1E4D3B]">
                  {TESTIMONIALS[0].author} —{' '}
                  <span className="font-normal text-[#4A5952]">{TESTIMONIALS[0].role}</span>
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Link
                  to="/stories"
                  className="inline-flex items-center gap-2 rounded-md border border-[#1E4D3B]/30 px-4 py-2.5 text-sm font-semibold text-[#1E4D3B] hover:bg-[#F3EFE6]"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Read Community Voices</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CAMPAIGN HIGHLIGHTS */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                Direct Support
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#162620] sm:text-4xl">
                Focused Appeals &amp; Campaigns
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#4A5952] sm:text-base">
                Every contribution unit maps to clear essentials—from school kits to warm midday
                meals and women’s tailoring toolkits.
              </p>
            </div>
            <Link
              to="/campaigns"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1E4D3B] hover:text-[#C2592B]"
            >
              <span>Explore All Campaigns</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredCampaigns.map((camp) => (
              <CampaignCard key={camp.id} campaign={camp} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. CSR & VOLUNTEER DUAL SHOWCASE */}
      <section className="border-t border-[#E2DDD2] bg-[#F3EFE6]/65 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#E2DDD2] bg-[#FAF8F4]">
            <div className="aspect-[16/8] overflow-hidden bg-[#E2DDD2]">
              <img
                src="/images/prog-livelihood.jpg"
                alt="Women artisans collaborating in a sunlit livelihood training centre"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                  <Building2 className="h-4 w-4" />
                  <span>Corporate Social Responsibility</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#162620]">
                  Partner on Schedule VII &amp; SDG-Aligned Programmes
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5952]">
                  Structured corporate collaboration under Section 135—with clear milestone
                  reporting, CSR-1 / 80G readiness, and curated employee volunteering days.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/csr"
                  className="inline-flex items-center gap-2 rounded-md bg-[#1E4D3B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#15382A] transition-colors"
                >
                  <span>Explore CSR Partnerships</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#E2DDD2] bg-[#FAF8F4]">
            <div className="aspect-[16/8] overflow-hidden bg-[#E2DDD2]">
              <img
                src="/images/volunteer-field.jpg"
                alt="Volunteers and community elders planting saplings and packing kits"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                  <HandHeart className="h-4 w-4" />
                  <span>Volunteer With Us</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#162620]">
                  Lend Your Time, Skills, or Mentorship
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5952]">
                  From weekend classroom teaching and health-camp support to pro-bono accounting,
                  design, and content mentoring—meaningful ways to contribute on-site or remotely.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/volunteer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#C2592B] px-5 py-2.5 text-sm font-semibold text-[#C2592B] hover:bg-[#C2592B] hover:text-white transition-colors"
                >
                  <span>See Volunteer Pathways</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. LATEST NEWS & TRANSPARENCY SNAPSHOT */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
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
            <div className="mt-6 divide-y divide-[#E2DDD2] rounded-lg border border-[#E2DDD2] bg-[#FAF8F4]">
              {featuredNews.map((item) => (
                <article key={item.id} className="flex flex-col gap-4 p-5 hover:bg-[#F3EFE6]/50 transition-colors sm:flex-row sm:items-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-24 w-full shrink-0 rounded-md object-cover sm:w-32"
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
                    <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#162620]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#4A5952]">{item.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#E2DDD2] bg-[#F3EFE6]/70 p-6 sm:p-7">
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#1E4D3B] bg-[#FAF8F4] px-4 py-2.5 text-sm font-semibold text-[#1E4D3B] hover:bg-[#1E4D3B] hover:text-white transition-colors"
                >
                  <span>Visit Transparency Hub</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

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
