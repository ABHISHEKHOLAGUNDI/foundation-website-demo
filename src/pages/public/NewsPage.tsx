import { useState } from 'react';
import { Calendar, Newspaper, ArrowUpRight } from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { Modal } from '../../components/Modal';
import { CtaBand } from '../../components/CtaBand';
import { NEWS_ARTICLES, type NewsArticle } from '../../data/stories';

const NEWS_CATS = ['All', 'Field Update', 'Press Coverage', 'Event', 'Partnership'] as const;

export function NewsPage() {
  const [cat, setCat] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const filtered =
    cat === 'All' ? NEWS_ARTICLES : NEWS_ARTICLES.filter((n) => n.category === cat);

  return (
    <>
      <PageHead
        title="News & Media"
        description="Field dispatches, press highlights, and media kit overview for Anjandri Foundation."
      />
      <PageHero
        eyebrow="Dispatches & Press"
        title="News, Events &amp; Media Coverage"
        description="Updates from our learning hubs, community health drives, and public recognitions."
        breadcrumbs={[{ label: 'News & Media' }]}
        hasPlaceholderNote
        placeholderNote="Sample dispatches & press placeholders — replace with published articles"
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 border-b border-[#E2DDD2] pb-6">
            {NEWS_CATS.map((c) => (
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
            {filtered.map((article) => (
              <article
                key={article.id}
                className="flex flex-col overflow-hidden rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] sm:flex-row"
              >
                <div className="sm:w-44 shrink-0 bg-[#E2DDD2]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-48 w-full object-cover sm:h-full"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5952]">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#1E4D3B]">
                        <Newspaper className="h-3.5 w-3.5" />
                        {article.category}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {article.date}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-[#162620]">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4A5952]">{article.summary}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#E2DDD2] pt-3">
                    <span className="font-mono text-[11px] text-[#4A5952]">{article.source}</span>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#C2592B] hover:underline"
                    >
                      <span>Read Dispatch</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        title={activeArticle?.title ?? ''}
        subtitle={
          activeArticle ? `${activeArticle.source} · ${activeArticle.date} · ${activeArticle.readTime}` : ''
        }
      >
        {activeArticle && (
          <div className="space-y-4">
            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="aspect-[16/9] w-full rounded-lg object-cover"
            />
            <PlaceholderBadge label="Demonstration News Dispatch" />
            <p className="text-sm leading-relaxed text-[#4A5952]">{activeArticle.summary}</p>
            <p className="text-sm leading-relaxed text-[#4A5952]">
              [Full Article Body Placeholder]: In the production CMS / Phase 2 build, full-length
              news stories, press clippings, high-resolution downloadable media kits, and
              consented field photo essays will populate dynamically from the admin dashboard.
            </p>
          </div>
        )}
      </Modal>

      <CtaBand />
    </>
  );
}
