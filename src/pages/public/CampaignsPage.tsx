import { useState } from 'react';
import { Search } from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { CampaignCard } from '../../components/CampaignCard';
import { CtaBand } from '../../components/CtaBand';
import { useDemoState } from '../../components/DemoStateContext';

const CAMP_CATS = ['All', 'Education', 'Nutrition & Health', 'Shelter & Care', 'Women Empowerment', 'Emergency Relief'] as const;

export function CampaignsPage() {
  const { campaigns } = useDemoState();
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = campaigns.filter((c) => {
    const matchesCat = category === 'All' || c.category === category;
    const matchesQuery =
      !query.trim() ||
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.summary.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <PageHead
        title="Campaigns"
        description="Browse focused community campaigns and unit-based support appeals at Anjandri Foundation."
      />
      <PageHero
        eyebrow="Focused Appeals"
        title="Active Campaigns &amp; Drives"
        description="Support specific, transparent community needs—from annual school kits and warm meals to women’s livelihood toolkits."
        breadcrumbs={[{ label: 'Campaigns' }]}
        hasPlaceholderNote
        placeholderNote="Goal amounts, raised progress, and supporter counts are interactive Phase 1 demo data"
      />

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 border-b border-[#E2DDD2] pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {CAMP_CATS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:rounded-md sm:text-sm ${
                    category === cat
                      ? 'bg-[#1E4D3B] text-white'
                      : 'border border-[#E2DDD2] bg-[#FAF8F4] text-[#4A5952] hover:bg-[#F3EFE6]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A5952]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search campaigns..."
                aria-label="Search campaigns"
                className="w-full rounded-md border border-[#E2DDD2] bg-[#FAF8F4] py-2.5 pl-9 pr-3 text-base text-[#162620] placeholder:text-[#4A5952]/70 md:py-2 md:text-sm"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-lg border border-dashed border-[#E2DDD2] p-10 text-center text-sm text-[#4A5952]">
              No demonstration campaigns match “{query}”. Try clearing your filter.
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((camp) => (
                <CampaignCard key={camp.id} campaign={camp} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
