import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { FOUNDATION_CONFIG } from '../../data/foundationConfig';

export function RefundPolicyPage() {
  return (
    <>
      <PageHead
        title="Donation & Refund Policy"
        description="Transparent donation acceptance, cancellation, and refund policy framework for Anjandri Foundation."
      />
      <PageHero
        eyebrow="Donor Stewardship"
        title="Donation &amp; Refund Policy"
        description="Clear guidelines on voluntary contributions, erroneous transaction reversals, and tax receipt issuance."
        breadcrumbs={[{ label: 'Donation & Refund Policy' }]}
        hasPlaceholderNote
        placeholderNote="Draft donor policy — confirm exact timelines & 80G details before live payment integration"
      />

      <section className="py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm leading-relaxed text-[#4A5952]">
          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#162620]">1. Voluntary Contributions &amp; Phase 1 Status</h2>
            <p>
              All contributions to Anjandri Foundation are voluntary charitable donations used to
              advance education, healthcare, nutrition, care, and community livelihood programmes.
              <strong> Note:</strong> In Phase 1, no real payments are collected or processed on
              this website.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#162620]">2. Refund &amp; Cancellation Policy (Once Live in Phase 2)</h2>
            <p>
              As charitable donations are promptly allocated to ongoing welfare programmes, routine
              cancellations are generally not permitted once a receipt is issued. However, if a
              duplicate transaction or erroneous amount was debited due to a technical fault,
              donors may submit a written refund request within <strong>7–10 working days</strong>{' '}
              with transaction reference details. Verified refunds are returned to the original
              payment source within 10–14 business days.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#162620]">3. Tax Receipts (Section 80G / Form 10BE)</h2>
            <p>
              Upon confirmation of Section 80G registration in Phase 2, eligible Indian donors
              providing valid PAN and address details will receive official donation receipts and
              applicable Form 10BE statements.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#162620]">4. Donor Support Contact</h2>
            <p>
              For donation inquiries once live, contact:{' '}
              <strong>{FOUNDATION_CONFIG.contact.primaryEmail.value}</strong> or{' '}
              <strong>{FOUNDATION_CONFIG.contact.phoneSecondary.value}</strong>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
