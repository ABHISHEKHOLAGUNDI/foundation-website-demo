import { useState } from 'react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { ProgrammeCard } from '../../components/ProgrammeCard';
import { CtaBand } from '../../components/CtaBand';
import { PROGRAMMES } from '../../data/programmes';

const CATEGORIES = ['All', 'Education', 'Residential Care', 'Healthcare & Nutrition', 'Women Empowerment', 'Community Outreach'] as const;

export function ProgrammesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filtered =
    selectedCategory === 'All'
      ? PROGRAMMES
      : PROGRAMMES.filter((p) => p.category === selectedCategory);

  return (
    <>
      <PageHead
        title="Our Programmes"
        description="Explore Anjandri Foundation’s education, residential care, preventive healthcare, women’s livelihood, and community outreach programmes."
      />
      <PageHero
        eyebrow="What We Do"
        title="Our Programmes &amp; Initiatives"
        description="Holistic, grassroots programmes designed around education, health, nutrition, safe care, and community self-reliance."
        breadcrumbs={[{ label: 'Our Programmes' }]}
        hasPlaceholderNote
        placeholderNote="Programme metrics and cluster locations marked as demonstration templates pending client verification"
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto border-b border-[#E2DDD2] pb-5 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:rounded-md sm:text-sm ${
                    active
                      ? 'bg-[#1E4D3B] text-white'
                      : 'border border-[#E2DDD2] bg-[#FAF8F4] text-[#4A5952] hover:bg-[#F3EFE6] hover:text-[#162620]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((prog) => (
              <ProgrammeCard key={prog.id} programme={prog} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
