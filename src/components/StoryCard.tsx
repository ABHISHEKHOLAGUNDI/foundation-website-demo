import { ArrowUpRight } from 'lucide-react';
import type { StoryItem } from '../data/stories';
import { PlaceholderBadge } from './PlaceholderBadge';

interface StoryCardProps {
  story: StoryItem;
  onReadMore?: (story: StoryItem) => void;
}

export function StoryCard({ story, onReadMore }: StoryCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E2DDD2]">
        <img
          src={story.image}
          alt={story.title}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#1E4D3B]">
            {story.programme}
          </span>
          {story.isDemo && <PlaceholderBadge compact label="Demo Story" />}
        </div>
        <h3 className="mt-2.5 font-serif text-xl font-semibold leading-snug text-[#162620]">
          {story.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-[#4A5952]">
          {story.beneficiaryName} · {story.ageOrRole}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4A5952]">{story.excerpt}</p>
        <div className="mt-4 rounded bg-[#F3EFE6] px-3.5 py-2.5 text-xs font-medium text-[#1E4D3B]">
          {story.outcomeHighlight}
        </div>
        {onReadMore && (
          <button
            type="button"
            onClick={() => onReadMore(story)}
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#C2592B] hover:text-[#A2471F]"
          >
            <span>Read Full Story</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </article>
  );
}
