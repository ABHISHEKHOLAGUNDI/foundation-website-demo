import { Link } from 'react-router-dom';
import { Heart, Users } from 'lucide-react';
import type { Campaign } from '../data/campaigns';
import { PlaceholderBadge } from './PlaceholderBadge';

export function CampaignCard({ campaign }: { campaign: Campaign }) {
  const pct = Math.min(100, Math.round((campaign.raisedAmount / campaign.goalAmount) * 100));

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#E2DDD2]">
        <img
          src={campaign.image}
          alt={campaign.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded bg-[#162620]/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
            {campaign.category}
          </span>
          {campaign.status === 'Urgent' && (
            <span className="rounded bg-[#C2592B] px-2.5 py-1 text-[11px] font-semibold text-white">
              Priority Appeal
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-1.5">
          <PlaceholderBadge compact label="Sample Campaign Data" />
        </div>
        <h3 className="font-serif text-lg font-semibold leading-snug text-[#162620]">
          {campaign.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4A5952]">{campaign.summary}</p>

        {/* Progress Bar */}
        <div className="mt-5 space-y-2">
          <div className="flex items-baseline justify-between text-xs">
            <span className="font-semibold text-[#162620]">
              ₹{campaign.raisedAmount.toLocaleString('en-IN')}{' '}
              <span className="font-normal text-[#4A5952]">raised</span>
            </span>
            <span className="font-mono text-[#4A5952]">
              Goal: ₹{campaign.goalAmount.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#E2DDD2]">
            <div
              className="h-full rounded-full bg-[#1E4D3B] transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-[#4A5952]">
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              {campaign.supportersCount} supporters
            </span>
            <span className="font-semibold text-[#1E4D3B]">{pct}% funded</span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E2DDD2] pt-4">
          <span className="text-xs font-medium text-[#4A5952]">{campaign.unitBreakdown}</span>
          <Link
            to={`/donate?campaign=${encodeURIComponent(campaign.slug)}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#C2592B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#A2471F] transition-colors"
          >
            <Heart className="h-3.5 w-3.5" />
            <span>Support</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
