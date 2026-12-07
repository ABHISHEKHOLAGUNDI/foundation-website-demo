import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Programme } from '../data/programmes';
import { PlaceholderBadge } from './PlaceholderBadge';

export function ProgrammeCard({ programme }: { programme: Programme }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1E4D3B]/40 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E2DDD2]">
        <img
          src={programme.image}
          alt={programme.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#162620]/45 to-transparent" />
        <span className="absolute left-3.5 top-3.5 rounded bg-[#FAF8F4]/95 px-2.5 py-1 text-[11px] font-semibold text-[#1E4D3B] shadow-sm">
          {programme.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-serif text-xl font-semibold leading-snug text-[#162620]">
          {programme.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#4A5952] flex-1">
          {programme.summary}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-[#E2DDD2] pt-4">
          <Link
            to={`/programmes/${programme.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2592B] hover:text-[#A2471F]"
          >
            <span>Explore Programme</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <PlaceholderBadge compact label="Demo Spec" />
        </div>
      </div>
    </article>
  );
}
