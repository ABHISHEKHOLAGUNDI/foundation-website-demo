import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Heart, MapPin, Target, Users } from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { CtaBand } from '../../components/CtaBand';
import { PROGRAMMES } from '../../data/programmes';

export function ProgrammeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const programme = PROGRAMMES.find((p) => p.slug === slug);

  if (!programme) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 text-center">
        <PageHead title="Programme Not Found" />
        <h1 className="font-serif text-3xl font-semibold text-[#162620]">Programme Not Found</h1>
        <p className="mt-3 text-sm text-[#4A5952]">
          The programme detail page you requested could not be located.
        </p>
        <Link
          to="/programmes"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#1E4D3B] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Programmes</span>
        </Link>
      </section>
    );
  }

  const otherProgrammes = PROGRAMMES.filter((p) => p.slug !== programme.slug).slice(0, 3);

  return (
    <>
      <PageHead title={programme.title} description={programme.summary} />

      <section className="border-b border-[#E2DDD2] bg-[#F3EFE6]/65 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Our Programmes', to: '/programmes' },
              { label: programme.title },
            ]}
          />

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-[#1E4D3B] px-2.5 py-1 text-xs font-semibold text-white">
                  {programme.category}
                </span>
                <PlaceholderBadge compact label="Demo Programme Template" />
              </div>
              <h1 className="font-serif text-3xl font-semibold leading-tight text-[#162620] sm:text-4xl">
                {programme.title}
              </h1>
              <p className="text-base leading-relaxed text-[#4A5952] sm:text-lg">
                {programme.tagline}
              </p>

              <div className="flex flex-wrap gap-5 pt-2 text-xs text-[#4A5952]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#C2592B]" />
                  {programme.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-[#1E4D3B]" />
                  {programme.beneficiaryFocus}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#E2DDD2] bg-[#E2DDD2]">
                <img
                  src={programme.image}
                  alt={programme.title}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="mt-2 text-xs text-[#4A5952]">{programme.imageNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Support Sidebar */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8 space-y-10">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#162620]">
                Programme Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A5952]">{programme.overview}</p>
            </div>

            {/* Demo Metrics */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif text-2xl font-semibold text-[#162620]">
                  Tracked Indicators
                </h2>
                <PlaceholderBadge compact label="Demo Placeholders" />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {programme.demoMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-[#E2DDD2] bg-[#F3EFE6]/60 p-4"
                  >
                    <p className="font-serif text-2xl font-semibold text-[#1E4D3B]">{m.value}</p>
                    <p className="mt-1 text-xs font-semibold text-[#162620]">{m.label}</p>
                    <p className="mt-0.5 text-[11px] text-[#4A5952]">{m.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Objectives & Activities */}
            <div className="grid gap-8 sm:grid-cols-2">
              <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6">
                <div className="flex items-center gap-2 font-serif text-lg font-semibold text-[#162620]">
                  <Target className="h-5 w-5 text-[#C2592B]" />
                  <span>Core Objectives</span>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-[#4A5952]">
                  {programme.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4D3B]" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-6">
                <h3 className="font-serif text-lg font-semibold text-[#162620]">
                  On-Ground Activities
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-[#4A5952]">
                  {programme.keyActivities.map((act) => (
                    <li key={act} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2592B]" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CSR & SDG Alignment */}
            <div className="rounded-lg border border-[#E2DDD2] bg-[#F3EFE6]/70 p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                Institutional &amp; CSR Alignment
              </p>
              <p className="mt-2 text-sm font-medium text-[#162620]">{programme.csrScheduleVII}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {programme.sdgGoals.map((sdg) => (
                  <span
                    key={sdg}
                    className="rounded border border-[#1E4D3B]/25 bg-[#FAF8F4] px-3 py-1 text-xs font-medium text-[#1E4D3B]"
                  >
                    {sdg}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar: Support Units */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-[#E2DDD2] bg-[#F3EFE6]/80 p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">
                Direct Programme Support
              </p>
              <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#162620]">
                Illustrative Support Units
              </h3>
              <p className="mt-2 text-xs text-[#4A5952]">
                Select an illustrative unit below to preview the Phase 1 donation interface.
              </p>

              <div className="mt-5 space-y-3">
                {programme.supportUnits.map((unit) => (
                  <Link
                    key={unit.label}
                    to={`/donate?amount=${unit.amount}&purpose=${encodeURIComponent(programme.title)}`}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-3.5 hover:border-[#C2592B] transition-colors"
                  >
                    <div>
                      <p className="font-serif text-lg font-semibold text-[#162620]">
                        ₹{unit.amount.toLocaleString('en-IN')}
                      </p>
                      <p className="text-xs text-[#4A5952]">{unit.label}</p>
                    </div>
                    <Heart className="h-4 w-4 shrink-0 text-[#C2592B]" />
                  </Link>
                ))}
              </div>

              <Link
                to="/csr"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1E4D3B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#15382A]"
              >
                <span>Discuss CSR Adoption</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Programmes */}
      <section className="border-t border-[#E2DDD2] bg-[#F3EFE6]/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-semibold text-[#162620]">
              Explore Other Programmes
            </h2>
            <Link to="/programmes" className="text-sm font-semibold text-[#1E4D3B] hover:underline">
              View All →
            </Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {otherProgrammes.map((p) => (
              <Link
                key={p.id}
                to={`/programmes/${p.slug}`}
                className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-5 hover:border-[#1E4D3B]/40 transition-colors"
              >
                <span className="text-xs font-semibold text-[#C2592B]">{p.category}</span>
                <h3 className="mt-1 font-serif text-lg font-semibold text-[#162620]">{p.title}</h3>
                <p className="mt-2 text-xs text-[#4A5952]">{p.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
