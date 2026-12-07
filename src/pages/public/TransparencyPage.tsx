import { useState } from 'react';
import { CheckCircle2, Eye, FileText, ShieldCheck } from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { Modal } from '../../components/Modal';
import { CtaBand } from '../../components/CtaBand';
import {
  COMPLIANCE_DOCUMENTS,
  DEMO_FUND_ALLOCATION,
  type ComplianceDoc,
} from '../../data/transparency';
import { FOUNDATION_CONFIG } from '../../data/foundationConfig';

const DOC_CATS = ['All', 'Statutory Registration', 'Tax Exemption', 'Annual Report', 'Governance Policy'] as const;

export function TransparencyPage() {
  const [cat, setCat] = useState<string>('All');
  const [previewDoc, setPreviewDoc] = useState<ComplianceDoc | null>(null);

  const visibleDocs =
    cat === 'All'
      ? COMPLIANCE_DOCUMENTS
      : COMPLIANCE_DOCUMENTS.filter((d) => d.category === cat);

  return (
    <>
      <PageHead
        title="Annual Reports & Transparency"
        description="Public governance directory, statutory registrations, financial allocation model, and policies for Anjandri Foundation."
      />
      <PageHero
        eyebrow="Public Accountability"
        title="Annual Reports &amp; Transparency"
        description="Trust begins with openness. This hub centralises statutory registrations, annual audited financials, and institutional safeguarding policies."
        breadcrumbs={[{ label: 'Annual Reports & Transparency' }]}
        hasPlaceholderNote
        placeholderNote="Awaiting client PDF uploads for 12A, 80G, CSR-1, and audited balance sheets"
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Fund Allocation + Audit Promise */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-xl border border-[#E2DDD2] bg-[#F3EFE6]/75 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-2xl font-semibold text-[#162620]">
                  Annual Expenditure Breakdown (Illustrative Model)
                </h2>
                <PlaceholderBadge compact label="Sample Figures" />
              </div>
              <p className="mt-2 text-sm text-[#4A5952]">
                Demonstrates how audited programme vs. governance ratios are presented to donors and
                CSR partners once verified financial statements are uploaded.
              </p>
              <div className="mt-6 space-y-4">
                {DEMO_FUND_ALLOCATION.map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-xs font-semibold text-[#162620]">
                      <span>{row.label}</span>
                      <span className="font-mono">{row.percentage}%</span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#E2DDD2]">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${row.percentage}%`, backgroundColor: row.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-[#E2DDD2] bg-[#FAF8F4] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-[#1E4D3B]">
                <ShieldCheck className="h-5 w-5" />
                <h2 className="font-serif text-xl font-semibold text-[#162620]">
                  Client Confirmation Checklist
                </h2>
              </div>
              <p className="text-xs text-[#4A5952]">
                Items required from Anjandri Foundation before Phase 2 public launch:
              </p>
              <ul className="space-y-2 text-xs text-[#162620]">
                {FOUNDATION_CONFIG.clientConfirmationChecklist.slice(0, 6).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C2592B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Statutory & Policy Documents Directory */}
          <div>
            <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD2] pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                  Compliance Repository
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#162620] sm:text-3xl">
                  Certificates, Reports &amp; Governance Policies
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {DOC_CATS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCat(c)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      cat === c
                        ? 'bg-[#1E4D3B] text-white'
                        : 'border border-[#E2DDD2] bg-[#FAF8F4] text-[#4A5952] hover:bg-[#F3EFE6]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {visibleDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col justify-between gap-4 rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#C2592B]">
                        {doc.category}
                      </span>
                      <span className="rounded bg-[#F3EFE6] px-2 py-0.5 font-mono text-[10px] text-[#7C520B]">
                        {doc.referenceCode}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#162620]">{doc.title}</h3>
                    <p className="text-xs text-[#4A5952]">{doc.description}</p>
                    <p className="pt-1 font-mono text-[11px] text-[#4A5952]">Status: {doc.status}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(doc)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#1E4D3B]/30 px-3.5 py-2 text-xs font-semibold text-[#1E4D3B] hover:bg-[#1E4D3B] hover:text-white transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Preview Slot</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        title={previewDoc?.title ?? ''}
        subtitle={previewDoc ? `${previewDoc.category} · ${previewDoc.referenceCode}` : ''}
      >
        {previewDoc && (
          <div className="space-y-4">
            <PlaceholderBadge label={previewDoc.status} />
            <p className="text-sm text-[#4A5952]">{previewDoc.description}</p>
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#E2DDD2] bg-[#F3EFE6]/60 p-10 text-center">
              <FileText className="h-10 w-10 text-[#1E4D3B]" />
              <p className="mt-3 font-serif text-base font-semibold text-[#162620]">
                PDF Document Viewer Slot Ready
              </p>
              <p className="mt-1 max-w-md text-xs text-[#4A5952]">
                Once Anjandri Foundation provides the signed PDF certificate or audited annual
                report, it will link here for direct view and download.
              </p>
            </div>
          </div>
        )}
      </Modal>

      <CtaBand />
    </>
  );
}
