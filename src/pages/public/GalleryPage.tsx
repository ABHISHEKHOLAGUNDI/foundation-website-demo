import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { CtaBand } from '../../components/CtaBand';
import { GALLERY_ITEMS, type GalleryItem } from '../../data/gallery';

const GALLERY_CATS = ['All', 'Education', 'Care Home', 'Health & Nutrition', 'Livelihoods', 'Volunteering'] as const;

export function GalleryPage() {
  const [category, setCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto: GalleryItem | null =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  return (
    <>
      <PageHead
        title="Gallery"
        description="Illustrative visual gallery across Anjandri Foundation’s learning, care, health, and community programmes."
      />
      <PageHero
        eyebrow="Visual Archive"
        title="Photo &amp; Media Gallery"
        description="Click any frame to open the full-screen lightbox viewer. All Phase 1 images are bespoke illustrative visuals ready to be swapped with verified field photography."
        breadcrumbs={[{ label: 'Gallery' }]}
        hasPlaceholderNote
        placeholderNote="Illustrative Phase 1 visuals — replace with consented Anjandri Foundation photographs"
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 border-b border-[#E2DDD2] pb-6">
            {GALLERY_CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  category === cat
                    ? 'bg-[#1E4D3B] text-white'
                    : 'border border-[#E2DDD2] bg-[#FAF8F4] text-[#4A5952] hover:bg-[#F3EFE6]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-lg border border-[#E2DDD2] bg-[#FAF8F4]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative block w-full overflow-hidden text-left focus:outline-none"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 top-3 rounded-md bg-[#162620]/75 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                  <span className="absolute left-3 top-3 rounded bg-[#FAF8F4]/95 px-2.5 py-1 text-[11px] font-semibold text-[#1E4D3B]">
                    {item.category}
                  </span>
                </button>
                <figcaption className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-base font-semibold text-[#162620]">
                      {item.title}
                    </h3>
                    <PlaceholderBadge compact label="Illustrative" />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A5952]">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Overlay */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#162620]/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery Lightbox"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-[#FAF8F4]/15 bg-[#162620] text-[#FAF8F4] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#FAF8F4]/15 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="rounded bg-[#C2592B] px-2 py-0.5 text-[11px] font-semibold">
                  {activePhoto.category}
                </span>
                <span className="font-serif text-base font-semibold">{activePhoto.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="rounded p-1.5 text-[#FAF8F4]/80 hover:bg-[#FAF8F4]/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-black/40">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[68vh] w-auto object-contain"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + visibleItems.length) % visibleItems.length)
                    }
                    className="absolute left-3 rounded-full bg-[#162620]/80 p-2.5 text-white hover:bg-[#1E4D3B]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                    className="absolute right-3 rounded-full bg-[#162620]/80 p-2.5 text-white hover:bg-[#1E4D3B]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-xs text-[#FAF8F4]/80">
              <p>{activePhoto.caption}</p>
              <span className="font-mono">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}

      <CtaBand />
    </>
  );
}
