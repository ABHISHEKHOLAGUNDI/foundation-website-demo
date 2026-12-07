interface LogoMarkProps {
  inverted?: boolean;
}

/**
 * Distinct, bespoke geometric leaf-arch emblem for Anjandri Foundation.
 * Marked as an editorial concept pending final brand mark approval.
 */
export function LogoMark({ inverted = false }: LogoMarkProps) {
  return (
    <div className="flex items-center gap-3">
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="8"
          fill={inverted ? '#FAF8F4' : '#1E4D3B'}
        />
        {/* Rising sun / hill arch */}
        <path
          d="M9 28C11.5 21 15.8 16.5 20 16.5C24.2 16.5 28.5 21 31 28"
          stroke={inverted ? '#1E4D3B' : '#FAF8F4'}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Sprouting banyan leaf */}
        <path
          d="M20 10C20 10 24.5 12.5 24.5 16.8C24.5 19.3 22.5 21 20 21C17.5 21 15.5 19.3 15.5 16.8C15.5 12.5 20 10 20 10Z"
          fill="#C2592B"
        />
        <path
          d="M12 28H28"
          stroke={inverted ? '#1E4D3B' : '#FAF8F4'}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <div className="leading-tight">
        <span
          className={`block font-serif text-lg font-semibold tracking-tight ${
            inverted ? 'text-[#FAF8F4]' : 'text-[#162620]'
          }`}
        >
          Anjandri Foundation
        </span>
        <span
          className={`block font-mono text-[10px] uppercase tracking-widest ${
            inverted ? 'text-[#FAF8F4]/70' : 'text-[#4A5952]'
          }`}
        >
          Dignity · Care · Learning
        </span>
      </div>
    </div>
  );
}
