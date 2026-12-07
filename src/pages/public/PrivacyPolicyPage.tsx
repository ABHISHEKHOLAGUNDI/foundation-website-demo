import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { FOUNDATION_CONFIG } from '../../data/foundationConfig';

export function PrivacyPolicyPage() {
  return (
    <>
      <PageHead
        title="Privacy Policy"
        description="Draft privacy policy framework for Anjandri Foundation (Phase 1 template pending legal review)."
      />
      <PageHero
        eyebrow="Governance & Data Protection"
        title="Privacy Policy"
        description="How supporter, volunteer, and partner information is handled with care, consent, and strict data minimisation."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
        hasPlaceholderNote
        placeholderNote="Draft policy template — requires legal sign-off with verified foundation contact details"
      />

      <section className="py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm leading-relaxed text-[#4A5952]">
          <div className="rounded-lg border border-[#E2DDD2] bg-[#F3EFE6]/70 p-5">
            <PlaceholderBadge label="Phase 1 Notice: No live backend storage is active in this preview" />
            <p className="mt-2.5">
              In Phase 1, all forms (donation preview, volunteer application, CSR inquiry, and
              contact form) operate strictly inside your browser for demonstration and do not
              transmit or persist personal data to a server.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#162620]">1. Information We Collect (When Live in Phase 2)</h2>
            <p>
              When backend services are enabled in Phase 2, Anjandri Foundation will collect only
              information voluntarily submitted by donors, volunteers, CSR partners, or newsletter
              subscribers—such as name, email address, phone number, and optional address/PAN
              where required by Indian tax regulations for 80G/10BE compliance.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#162620]">2. Payment Data Security</h2>
            <p>
              Anjandri Foundation does not store credit/debit card numbers, CVVs, net-banking
              credentials, or UPI PINs on its own servers. Once Phase 2 goes live, payments will
              be handled exclusively through PCI-DSS compliant Indian payment gateways.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#162620]">3. Use of Information &amp; Non-Sharing Commitment</h2>
            <p>
              Supporter contact information is used solely for issuing statutory acknowledgements,
              sharing verified impact reports (only when opted in), and coordinating volunteer or
              CSR communications. We never sell, rent, or trade donor lists with third parties.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#162620]">4. Grievance &amp; Data Requests</h2>
            <p>
              To request correction or deletion of your records once live operations launch, please
              write to: <strong>{FOUNDATION_CONFIG.contact.primaryEmail.value}</strong>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
