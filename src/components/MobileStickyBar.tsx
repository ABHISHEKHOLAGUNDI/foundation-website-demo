import { Link, useLocation } from 'react-router-dom';
import { Heart, FolderKanban, HandHeart } from 'lucide-react';

/**
 * Thumb-friendly sticky bottom action bar shown only on mobile viewports.
 */
export function MobileStickyBar() {
  const { pathname } = useLocation();
  if (pathname === '/donate' || pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E2DDD2] bg-[#FAF8F4]/95 px-2.5 py-2 backdrop-blur-md shadow-[0_-4px_20px_rgba(22,38,32,0.08)] md:hidden"
      role="region"
      aria-label="Mobile quick actions"
    >
      <div className="mx-auto flex max-w-md items-center gap-1.5">
        <Link
          to="/programmes"
          className="flex flex-1 min-w-0 items-center justify-center gap-1 rounded-md border border-[#E2DDD2] bg-white px-2 py-2.5 text-[11px] font-semibold text-[#162620] active:scale-[0.98]"
        >
          <FolderKanban className="h-3.5 w-3.5 shrink-0 text-[#1E4D3B]" />
          <span className="truncate">Programs</span>
        </Link>
        <Link
          to="/volunteer"
          className="flex flex-1 min-w-0 items-center justify-center gap-1 rounded-md border border-[#E2DDD2] bg-white px-2 py-2.5 text-[11px] font-semibold text-[#162620] active:scale-[0.98]"
        >
          <HandHeart className="h-3.5 w-3.5 shrink-0 text-[#1E4D3B]" />
          <span className="truncate">Volunteer</span>
        </Link>
        <Link
          to="/donate"
          className="flex-[1.25] min-w-0 flex items-center justify-center gap-1.5 rounded-md bg-[#C2592B] px-2.5 py-2.5 text-[11px] font-semibold text-white shadow-sm active:scale-[0.98]"
        >
          <Heart className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Donate Now</span>
        </Link>
      </div>
    </div>
  );
}
