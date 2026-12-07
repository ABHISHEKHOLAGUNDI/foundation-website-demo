import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HeartHandshake, Shield } from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { ImpactStatsBand } from '../../components/ImpactStatsBand';
import { CtaBand } from '../../components/CtaBand';
import { FOUNDATION_CONFIG } from '../../data/foundationConfig';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';

export function AboutPage() {
  return (
    <>
      <PageHead
        title="About Us"
        description="Learn about Anjandri Foundation’s purpose, approach to community dignity, and statutory readiness."
      />
      <PageHero
        eyebrow="Who We Are"
        title="About Anjandri Foundation"
        description="A community-centred non-profit initiative designed to bridge education, preventive healthcare, nutrition, and dignified livelihood pathways."
        breadcrumbs={[{ label: 'About Us' }]}
        hasPlaceholderNote
        placeholderNote="Organisation details marked for client verification before Phase 2 launch"
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif text-3xl font-semibold text-[#162620]">
              Standing beside families with consistency, not just seasonal relief.
            </h2>
            <p className="text-base leading-relaxed text-[#4A5952]">
              Anjandri Foundation is structured around the belief that lasting social upliftment
              happens when children have uninterrupted access to joyful learning and nutrition,
              when healthcare reaches families without stigma, and when women control steady
              livelihoods.
            </p>
            <p className="text-base leading-relaxed text-[#4A5952]">
              In this Phase 1 frontend build by Valantra Studios, all structural templates,
              programme frameworks, and governance disclosures are ready for Anjandri Foundation’s
              verified facts, registration certificates, and authentic field stories.
            </p>

            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              {[
                'Child-first safeguarding framework',
                'Community-anchored learning hubs',
                'Transparent fund stewardship',
                'CSR Schedule VII & SDG alignment',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm font-medium text-[#162620]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E4D3B]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#E2DDD2] bg-[#E2DDD2]">
              <img
                src="/images/prog-carehome.jpg"
                alt="Children reading and sharing nutritious meals in a warm care room"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#4A5952]">
              Illustrative Phase 1 photograph — replace with Anjandri Foundation’s verified centre photography.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <ImpactStatsBand />
      </section>

      {/* Registration & Governance Summary */}
      <section className="border-t border-[#E2DDD2] bg-[#F3EFE6]/65 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                Governance &amp; Legal Identity
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#162620]">
                Registration &amp; Statutory Slots
              </h2>
            </div>
            <PlaceholderBadge label="Awaiting Verified Registration Numbers" />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Legal Entity Type', val: FOUNDATION_CONFIG.registration.legalEntityType },
              { label: 'Trust / Society Reg. No.', val: FOUNDATION_CONFIG.registration.trustRegNo },
              { label: '12A / 80G Status', val: FOUNDATION_CONFIG.registration.reg80G },
              { label: 'MCA CSR-1 / NGO Darpan', val: FOUNDATION_CONFIG.registration.csr1 },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#4A5952]">
                  {item.label}
                </p>
                <p className="mt-2 text-sm font-medium text-[#162620]">{item.val}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/history"
              className="inline-flex items-center gap-2 rounded-md border border-[#1E4D3B]/30 bg-[#FAF8F4] px-4 py-2.5 text-sm font-semibold text-[#1E4D3B] hover:bg-[#1E4D3B] hover:text-white transition-colors"
            >
              <HeartHandshake className="h-4 w-4" />
              <span>Explore Our History</span>
            </Link>
            <Link
              to="/mission-vision"
              className="inline-flex items-center gap-2 rounded-md border border-[#1E4D3B]/30 bg-[#FAF8F4] px-4 py-2.5 text-sm font-semibold text-[#1E4D3B] hover:bg-[#1E4D3B] hover:text-white transition-colors"
            >
              <Shield className="h-4 w-4" />
              <span>Mission &amp; Vision</span>
            </Link>
            <Link
              to="/leadership"
              className="inline-flex items-center gap-2 rounded-md bg-[#1E4D3B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#15382A] transition-colors"
            >
              <span>Meet Leadership &amp; Trustees</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
