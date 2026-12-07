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
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E2DDD2] bg-[#FAF8F4]/95 px-3 py-2.5 backdrop-blur-md shadow-[0_-4px_20px_rgba(22,38,32,0.08)] md:hidden"
      role="region"
      aria-label="Mobile quick actions"
    >
      <div className="mx-auto flex max-w-md items-center gap-2">
        <Link
          to="/programmes"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-[#E2DDD2] bg-white py-2.5 text-xs font-semibold text-[#162620] active:scale-[0.98]"
        >
          <FolderKanban className="h-3.5 w-3.5 text-[#1E4D3B]" />
          <span>Programmes</span>
        </Link>
        <Link
          to="/volunteer"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-[#E2DDD2] bg-white py-2.5 text-xs font-semibold text-[#162620] active:scale-[0.98]"
        >
          <HandHeart className="h-3.5 w-3.5 text-[#1E4D3B]" />
          <span>Volunteer</span>
        </Link>
        <Link
          to="/donate"
          className="flex-[1.35] flex items-center justify-center gap-1.5 rounded-md bg-[#C2592B] py-2.5 px-3 text-xs font-semibold text-white shadow-sm active:scale-[0.98]"
        >
          <Heart className="h-3.5 w-3.5" />
          <span>Donate Now</span>
        </Link>
      </div>
    </div>
  );
}
