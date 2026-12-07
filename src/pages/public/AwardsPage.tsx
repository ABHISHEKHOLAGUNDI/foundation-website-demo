import { useState } from 'react';
import { Award } from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { CtaBand } from '../../components/CtaBand';
import { FOUNDATION_CONFIG } from '../../data/foundationConfig';

const AWARD_CATS = ['All', 'National & State', 'Community & Media', 'Institutional Quality'] as const;

export function AwardsPage() {
  const [cat, setCat] = useState<string>('All');

  const items =
    cat === 'All'
      ? FOUNDATION_CONFIG.awards
      : FOUNDATION_CONFIG.awards.filter((a) => a.category === cat);

  return (
    <>
      <PageHead
        title="Awards & Recognition"
        description="Placeholder layout for Anjandri Foundation’s civic honours, media citations, and institutional accreditations."
      />
      <PageHero
        eyebrow="Milestones & Honours"
        title="Awards &amp; Recognition"
        description="Dedicated archive showcasing verified civic awards, community honours, and third-party transparency accreditations."
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Awards & Recognition' }]}
        hasPlaceholderNote
        placeholderNote="All entries below are structural placeholders — replace with verified awards only"
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 border-b border-[#E2DDD2] pb-6">
            {AWARD_CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  cat === c
                    ? 'bg-[#1E4D3B] text-white'
                    : 'border border-[#E2DDD2] bg-[#FAF8F4] text-[#4A5952] hover:bg-[#F3EFE6]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {items.map((item) => (
              <article
                key={item.id}
                className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#C2592B]">
                    <Award className="h-4 w-4" />
                    {item.year} · {item.category}
                  </span>
                  <PlaceholderBadge compact label="Placeholder Honour" />
                </div>
                <h2 className="font-serif text-xl font-semibold text-[#162620]">{item.title}</h2>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1E4D3B]">
                  Conferred by: {item.conferredBy}
                </p>
                <p className="text-sm leading-relaxed text-[#4A5952]">{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
