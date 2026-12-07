import { FOUNDATION_CONFIG } from '../data/foundationConfig';
import { PlaceholderBadge } from './PlaceholderBadge';
import { AnimatedCounter } from './AnimatedCounter';

export function ImpactStatsBand({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`rounded-xl border p-5 sm:p-10 ${
        dark
          ? 'border-[#FAF8F4]/15 bg-[#162620] text-[#FAF8F4]'
          : 'border-[#E2DDD2] bg-[#F3EFE6]/85 text-[#162620]'
      }`}
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
        <div>
          <p
            className={`font-mono text-xs uppercase tracking-widest ${
              dark ? 'text-[#E8B85C]' : 'text-[#C2592B]'
            }`}
          >
            Our Footprint
          </p>
          <h3 className="mt-1 font-serif text-2xl font-semibold sm:text-3xl">
            Every Number Represents a Shared Milestone
          </h3>
        </div>
        <PlaceholderBadge label="Placeholder Metrics — Confirm Before Launch" />
      </div>

      {/* 2x2 crisp grid on mobile, 4 columns on desktop */}
      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
        {FOUNDATION_CONFIG.impactStats.map((stat) => (
          <div
            key={stat.id}
            className={`rounded-lg border p-3.5 sm:p-5 ${
              dark ? 'border-[#FAF8F4]/15 bg-[#FAF8F4]/5' : 'border-[#E2DDD2] bg-[#FAF8F4]'
            }`}
          >
            <p
              className={`font-serif text-2xl font-semibold tracking-tight sm:text-4xl ${
                dark ? 'text-[#E8B85C]' : 'text-[#1E4D3B]'
              }`}
            >
              <AnimatedCounter value={stat.value} />
            </p>
            <p className="mt-1.5 text-xs font-semibold leading-snug sm:mt-2 sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <p
        className={`mt-4 text-[11px] sm:mt-5 sm:text-xs ${
          dark ? 'text-[#FAF8F4]/60' : 'text-[#4A5952]'
        }`}
      >
        * Illustrative Phase 1 sample metrics displayed for layout preview; audited foundation figures will replace these prior to public launch.
      </p>
    </div>
  );
}
