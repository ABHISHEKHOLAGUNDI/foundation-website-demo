import type { ReactNode } from 'react';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';
import { PlaceholderBadge } from './PlaceholderBadge';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  hasPlaceholderNote?: boolean;
  placeholderNote?: string;
  aside?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  hasPlaceholderNote = false,
  placeholderNote,
  aside,
}: PageHeroProps) {
  return (
    <section className="border-b border-[#E2DDD2] bg-[#F3EFE6]/65 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className={aside ? 'lg:col-span-8' : 'lg:col-span-9'}>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#C2592B]">
              {eyebrow}
            </p>
            <h1 className="mt-2.5 font-serif text-3xl font-semibold leading-tight text-[#162620] sm:text-4xl lg:text-[2.75rem]">
              {title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4A5952] sm:text-lg">
              {description}
            </p>
            {hasPlaceholderNote && (
              <div className="mt-4">
                <PlaceholderBadge label={placeholderNote || 'Includes Demo / Placeholder Fields Pending Client Verification'} />
              </div>
            )}
          </div>
          {aside && <div className="lg:col-span-4">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
