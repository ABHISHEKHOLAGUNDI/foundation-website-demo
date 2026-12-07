import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { CtaBand } from '../../components/CtaBand';
import { FOUNDATION_CONFIG } from '../../data/foundationConfig';

export function HistoryPage() {
  return (
    <>
      <PageHead
        title="Our History"
        description="Chronological milestones and founding journey template for Anjandri Foundation."
      />
      <PageHero
        eyebrow="Our Journey"
        title="Our History &amp; Founding Milestones"
        description="How a local commitment to child dignity and family resilience evolves into structured community programmes."
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Our History' }]}
        hasPlaceholderNote
        placeholderNote="Timeline dates and milestones are placeholders pending verified foundation chronology"
      />

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[#E2DDD2] bg-[#F3EFE6]/70 p-6 sm:p-8">
            <PlaceholderBadge label="Editable Founding Narrative Placeholder" />
            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#162620]">
              Why Anjandri Foundation Began
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A5952]">
              [Client Story Placeholder]: Insert the authentic origin story of Anjandri Foundation—the
              founding year, the community or neighbourhood where the first initiative began, and
              the real-world challenge that moved the founders to act. Keeping this narrative
              grounded in specific dates and lived experiences builds immediate donor and partner trust.
            </p>
          </div>

          {/* Vertical Editorial Timeline */}
          <div className="relative mt-12 border-l-2 border-[#E2DDD2] pl-7 space-y-10">
            {FOUNDATION_CONFIG.historyMilestones.map((item, idx) => (
              <div key={idx} className="relative">
                <span className="absolute -left-[37px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#1E4D3B] bg-[#FAF8F4]">
                  <span className="h-2 w-2 rounded-full bg-[#C2592B]" />
                </span>
                <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#C2592B]">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.year}
                    </span>
                    <PlaceholderBadge compact label="Milestone Placeholder" />
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#162620]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5952]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2DDD2] pt-8">
            <Link
              to="/leadership"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E4D3B] hover:underline"
            >
              <span>Meet the Founders &amp; Trustees</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/awards"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#C2592B] hover:underline"
            >
              <span>View Awards &amp; Recognition</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
