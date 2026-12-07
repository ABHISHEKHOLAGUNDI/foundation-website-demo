import { Info } from 'lucide-react';
import { useReviewMode } from './ReviewModeContext';

interface PlaceholderBadgeProps {
  label?: string;
  compact?: boolean;
  alwaysShow?: boolean;
}

/**
 * Marks unverified or demonstration content.
 * Shown across all cards when Client Review Mode is toggled on,
 * or always shown where explicitly required (e.g. /donate, /admin, /transparency).
 */
export function PlaceholderBadge({
  label = 'Placeholder — Pending Verification',
  compact = false,
  alwaysShow = false,
}: PlaceholderBadgeProps) {
  const { reviewMode } = useReviewMode();

  if (!alwaysShow && !reviewMode) {
    return null;
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border border-[#C98A1B]/35 bg-[#C98A1B]/10 font-mono text-[#7C520B] ${
        compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[11px]'
      }`}
    >
      <Info className="h-3 w-3 shrink-0" />
      <span>{label}</span>
    </span>
  );
}
