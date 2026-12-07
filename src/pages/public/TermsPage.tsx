import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { FOUNDATION_CONFIG } from '../../data/foundationConfig';

export function TermsPage() {
  return (
    <>
      <PageHead
        title="Terms & Conditions"
        description="Website terms of use for Anjandri Foundation (Phase 1 draft pending legal confirmation)."
      />
      <PageHero
        eyebrow="Legal Terms"
        title="Terms &amp; Conditions"
        description="Standard terms governing informational access, intellectual property, and responsible use of this website."
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
        hasPlaceholderNote
        placeholderNote="Draft legal terms — subject to review by Anjandri Foundation Trustees"
      />

      <section className="py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm leading-relaxed text-[#4A5952]">
          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#162620]">1. Acceptance of Terms</h2>
            <p>
              By accessing this website, you agree to comply with these Terms &amp; Conditions and
              applicable laws of India. This Phase 1 build serves as a frontend architectural
              preview for Anjandri Foundation.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#162620]">2. Intellectual Property &amp; Attribution</h2>
            <p>
              All original copy, editorial layouts, custom icons, and verified materials published
              by Anjandri Foundation are intended solely for informational, educational, and
              non-commercial supporter awareness.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#162620]">3. Accuracy &amp; Placeholder Notice</h2>
            <p>
              During Phase 1 review, items marked as “Placeholder” or “Demo” represent sample
              structures awaiting final verification by Anjandri Foundation. Verified registration
              numbers, audited figures, and official documents will supersede all draft markers in
              Phase 2.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#162620]">4. Governing Law</h2>
            <p>
              These terms are governed by the laws of India. Verified jurisdictional city/court
              details will be inserted alongside registered office confirmation (
              {FOUNDATION_CONFIG.contact.registeredAddress.value}).
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
