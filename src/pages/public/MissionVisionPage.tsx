import { Compass, Eye, Heart, Scale } from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { CtaBand } from '../../components/CtaBand';
import { FOUNDATION_CONFIG } from '../../data/foundationConfig';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';

export function MissionVisionPage() {
  return (
    <>
      <PageHead
        title="Mission & Vision"
        description="Guiding purpose, long-term vision, and core ethical values of Anjandri Foundation."
      />
      <PageHero
        eyebrow="Purpose & Ethos"
        title="Mission, Vision &amp; Core Values"
        description="The principles shaping every classroom, health camp, residential space, and community partnership."
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Mission & Vision' }]}
        hasPlaceholderNote
        placeholderNote="Draft mission and vision statements subject to Board of Trustees approval"
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-[#E2DDD2] bg-[#1E4D3B] p-8 text-[#FAF8F4] sm:p-10">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#FAF8F4]/10">
                  <Compass className="h-6 w-6 text-[#E8B85C]" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#E8B85C]">
                  Our Mission
                </span>
              </div>
              <h2 className="mt-6 font-serif text-2xl font-semibold leading-snug sm:text-3xl">
                {FOUNDATION_CONFIG.missionVision.mission}
              </h2>
            </div>

            <div className="rounded-xl border border-[#E2DDD2] bg-[#F3EFE6] p-8 text-[#162620] sm:p-10">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#C2592B]/15">
                  <Eye className="h-6 w-6 text-[#C2592B]" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#C2592B]">
                  Our Vision
                </span>
              </div>
              <h2 className="mt-6 font-serif text-2xl font-semibold leading-snug sm:text-3xl">
                {FOUNDATION_CONFIG.missionVision.vision}
              </h2>
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-16">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                  Guiding Pillars
                </p>
                <h2 className="mt-1 font-serif text-3xl font-semibold text-[#162620]">
                  Values We Work By
                </h2>
              </div>
              <PlaceholderBadge compact label="Editable Value Framework" />
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {FOUNDATION_CONFIG.missionVision.values.map((val, idx) => (
                <div
                  key={val.title}
                  className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#C2592B]">
                      0{idx + 1}
                    </span>
                    {idx % 2 === 0 ? (
                      <Heart className="h-4 w-4 text-[#1E4D3B]" />
                    ) : (
                      <Scale className="h-4 w-4 text-[#1E4D3B]" />
                    )}
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#162620]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5952]">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
