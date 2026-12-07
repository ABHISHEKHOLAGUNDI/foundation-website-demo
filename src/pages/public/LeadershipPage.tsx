import { Quote, UserCheck } from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { CtaBand } from '../../components/CtaBand';
import { FOUNDATION_CONFIG } from '../../data/foundationConfig';

export function LeadershipPage() {
  const founder = FOUNDATION_CONFIG.leadership.find((l) => l.category === 'Founder');
  const others = FOUNDATION_CONFIG.leadership.filter((l) => l.category !== 'Founder');

  return (
    <>
      <PageHead
        title="Founder & Leadership"
        description="Governance, Board of Trustees, and Leadership structure of Anjandri Foundation."
      />
      <PageHero
        eyebrow="Stewardship & Governance"
        title="Founder &amp; Leadership"
        description="Dedicated trustees, community educators, and operational advisors guiding Anjandri Foundation’s accountability."
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Founder & Leadership' }]}
        hasPlaceholderNote
        placeholderNote="All names, portraits, and biographies are placeholders awaiting verified client details"
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Founder Spotlight */}
          {founder && (
            <div className="grid gap-8 rounded-xl border border-[#E2DDD2] bg-[#F3EFE6]/70 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4">
                {/* Honest Avatar Slot — no fabricated face */}
                <div className="flex aspect-[4/5] flex-col items-center justify-center rounded-lg border border-dashed border-[#1E4D3B]/35 bg-[#FAF8F4] p-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#1E4D3B]/10 text-[#1E4D3B]">
                    <UserCheck className="h-9 w-9" />
                  </div>
                  <p className="mt-4 font-serif text-base font-semibold text-[#162620]">
                    Founder Portrait Slot
                  </p>
                  <p className="mt-1 text-xs text-[#4A5952]">
                    Awaiting verified high-resolution portrait from client
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <PlaceholderBadge label="Founder Profile Placeholder — Confirm Details" />
                <h2 className="font-serif text-3xl font-semibold text-[#162620]">
                  {founder.name}
                </h2>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#C2592B]">
                  {founder.role}
                </p>
                <p className="text-base leading-relaxed text-[#4A5952]">{founder.bio}</p>
                {founder.quote && (
                  <blockquote className="mt-4 flex gap-3 rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5">
                    <Quote className="h-5 w-5 shrink-0 text-[#C2592B]" />
                    <p className="font-serif text-base italic text-[#162620]">{founder.quote}</p>
                  </blockquote>
                )}
              </div>
            </div>
          )}

          {/* Board of Trustees & Operations */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                  Board &amp; Operations
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#162620] sm:text-3xl">
                  Trustees &amp; Advisory Collective
                </h2>
              </div>
              <PlaceholderBadge compact label="Replace With Verified Board Roster" />
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((member) => (
                <article
                  key={member.id}
                  className="flex flex-col rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1E4D3B]/10 text-[#1E4D3B]">
                    <UserCheck className="h-6 w-6" />
                  </div>
                  <span className="mt-4 font-mono text-[10px] uppercase tracking-widest text-[#C2592B]">
                    {member.category}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-[#162620]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-[#1E4D3B]">{member.role}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4A5952]">{member.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
