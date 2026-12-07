import { useState } from 'react';
import { Quote } from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { StoryCard } from '../../components/StoryCard';
import { Modal } from '../../components/Modal';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { CtaBand } from '../../components/CtaBand';
import { STORIES_OF_CHANGE, TESTIMONIALS, type StoryItem } from '../../data/stories';

export function StoriesPage() {
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);
  const [quoteFilter, setQuoteFilter] = useState<'All' | 'CSR Partner' | 'Volunteer' | 'Donor'>('All');

  const filteredQuotes =
    quoteFilter === 'All'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((t) => t.category === quoteFilter);

  return (
    <>
      <PageHead
        title="Stories of Change"
        description="Illustrative human stories and community testimonials for Anjandri Foundation."
      />
      <PageHero
        eyebrow="Voices & Journeys"
        title="Stories of Change &amp; Testimonials"
        description="Dignified narratives reflecting how steady support in classrooms, clinics, and workshops transforms everyday possibilities."
        breadcrumbs={[{ label: 'Stories of Change' }]}
        hasPlaceholderNote
        placeholderNote="Demonstration stories and quotes — replace with consented beneficiary & partner stories"
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {STORIES_OF_CHANGE.map((story) => (
              <StoryCard key={story.id} story={story} onReadMore={setSelectedStory} />
            ))}
          </div>

          {/* Testimonials Section */}
          <div className="mt-16 border-t border-[#E2DDD2] pt-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                  Community Perspectives
                </p>
                <h2 className="mt-1 font-serif text-3xl font-semibold text-[#162620]">
                  Partner, Volunteer &amp; Donor Testimonials
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['All', 'CSR Partner', 'Volunteer', 'Donor'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setQuoteFilter(tab)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      quoteFilter === tab
                        ? 'bg-[#1E4D3B] text-white'
                        : 'border border-[#E2DDD2] bg-[#FAF8F4] text-[#4A5952] hover:bg-[#F3EFE6]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {filteredQuotes.map((t) => (
                <blockquote
                  key={t.id}
                  className="flex flex-col justify-between rounded-lg border border-[#E2DDD2] bg-[#F3EFE6]/60 p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Quote className="h-5 w-5 text-[#C2592B]" />
                      <PlaceholderBadge compact label={t.category} />
                    </div>
                    <p className="mt-4 font-serif text-base italic leading-relaxed text-[#162620]">
                      “{t.quote}”
                    </p>
                  </div>
                  <footer className="mt-5 border-t border-[#E2DDD2] pt-3">
                    <p className="text-sm font-semibold text-[#162620]">{t.author}</p>
                    <p className="text-xs text-[#4A5952]">{t.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(selectedStory)}
        onClose={() => setSelectedStory(null)}
        title={selectedStory?.title ?? ''}
        subtitle={
          selectedStory ? `${selectedStory.beneficiaryName} · ${selectedStory.programme}` : ''
        }
      >
        {selectedStory && (
          <div className="space-y-4">
            <img
              src={selectedStory.image}
              alt={selectedStory.title}
              className="aspect-[16/9] w-full rounded-lg object-cover object-top"
            />
            <PlaceholderBadge label="Demonstration Story — Illustrative Content Only" />
            <div className="space-y-3 text-sm leading-relaxed text-[#4A5952]">
              {selectedStory.fullStory.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="rounded-md bg-[#F3EFE6] p-4 text-sm font-semibold text-[#1E4D3B]">
              Outcome: {selectedStory.outcomeHighlight}
            </div>
          </div>
        )}
      </Modal>

      <CtaBand />
    </>
  );
}
