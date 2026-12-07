import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, CheckCircle2, Globe2, MapPin } from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { ImpactStatsBand } from '../../components/ImpactStatsBand';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { CtaBand } from '../../components/CtaBand';
import { PROGRAMMES } from '../../data/programmes';
import { DEMO_FUND_ALLOCATION } from '../../data/transparency';

export function ImpactPage() {
  return (
    <>
      <PageHead
        title="Our Impact"
        description="Impact measurement methodology, SDG alignment, and demonstration outcome indicators for Anjandri Foundation."
      />
      <PageHero
        eyebrow="Outcomes & Accountability"
        title="Our Impact &amp; Measurement Framework"
        description="Tracking real human progress across learning retention, health recovery, child safeguarding, and household economic resilience."
        breadcrumbs={[{ label: 'Our Impact' }]}
        hasPlaceholderNote
        placeholderNote="All numerical figures and reach counts are placeholders awaiting verified baseline & audit data"
      />

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <ImpactStatsBand />

          {/* Programme-level Outcomes Table */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                  Programme-Wise Tracking
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#162620] sm:text-3xl">
                  Key Outcome Indicators Across Initiatives
                </h2>
              </div>
              <PlaceholderBadge compact label="Demo Metrics Structure" />
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PROGRAMMES.map((prog) => (
                <div
                  key={prog.id}
                  className="flex flex-col justify-between rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6"
                >
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#C2592B]">
                      {prog.category}
                    </span>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-[#162620]">
                      {prog.title}
                    </h3>
                    <div className="mt-4 space-y-2.5">
                      {prog.demoMetrics.map((m) => (
                        <div
                          key={m.label}
                          className="flex items-center justify-between border-b border-[#E2DDD2] pb-2 text-xs"
                        >
                          <span className="text-[#4A5952]">{m.label}</span>
                          <span className="font-mono font-semibold text-[#1E4D3B]">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Link
                    to={`/programmes/${prog.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E4D3B] hover:underline"
                  >
                    <span>Programme Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Resource Stewardship & SDG Alignment */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-[#E2DDD2] bg-[#F3EFE6]/70 p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-[#1E4D3B]" />
                  <h3 className="font-serif text-xl font-semibold text-[#162620]">
                    Illustrative Fund Allocation Model
                  </h3>
                </div>
                <PlaceholderBadge compact label="Sample Split" />
              </div>
              <p className="mt-2 text-sm text-[#4A5952]">
                Template breakdown showing how verified annual audited expenditure will be visualised.
              </p>
              <div className="mt-6 space-y-4">
                {DEMO_FUND_ALLOCATION.map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-xs font-medium text-[#162620]">
                      <span>{row.label}</span>
                      <span className="font-mono">{row.percentage}% (Demo)</span>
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

            <div className="rounded-xl border border-[#E2DDD2] bg-[#FAF8F4] p-6 sm:p-8 lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2">
                <Globe2 className="h-5 w-5 text-[#C2592B]" />
                <h3 className="font-serif text-xl font-semibold text-[#162620]">
                  Geographic Reach &amp; UN SDGs
                </h3>
              </div>
              <div className="rounded-lg border border-dashed border-[#1E4D3B]/35 bg-[#F3EFE6]/60 p-4 text-xs text-[#4A5952]">
                <p className="flex items-center gap-1.5 font-semibold text-[#162620]">
                  <MapPin className="h-4 w-4 text-[#C2592B]" />
                  <span>Target Districts &amp; Clusters [Pending Client Mapping]</span>
                </p>
                <p className="mt-1.5">
                  Replace this block with verified district names, care-centre locations, and
                  partner government schools.
                </p>
              </div>
              <ul className="space-y-2.5 text-sm text-[#4A5952]">
                {[
                  'SDG 1 & 2: Poverty Alleviation & Child Nutrition',
                  'SDG 3: Good Health & Preventive Care',
                  'SDG 4: Inclusive & Equitable Quality Education',
                  'SDG 5 & 8: Women Empowerment & Decent Work',
                ].map((sdg) => (
                  <li key={sdg} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E4D3B]" />
                    <span>{sdg}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
