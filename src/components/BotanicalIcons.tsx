interface BotanicalIconProps {
  className?: string;
}

/**
 * Refined botanical mushroom linework emblem used exclusively on the Cover Page
 * to flank the centered subtitle text.
 */
export function MushroomEmblem({ className = 'w-6 h-6' }: BotanicalIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 17C5 10.2 9.9 5 16 5C22.1 5 27 10.2 27 17H5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path
        d="M12.5 17L11.5 25.5C11.4 26.6 12.2 27.5 13.3 27.5H18.7C19.8 27.5 20.6 26.6 20.5 25.5L19.5 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="11.5" cy="11.5" r="1.2" fill="currentColor" fillOpacity="0.7" />
      <circle cx="18.5" cy="10" r="1.4" fill="currentColor" fillOpacity="0.7" />
      <circle cx="16" cy="13.8" r="0.9" fill="currentColor" fillOpacity="0.7" />
      <path d="M9 17C11 19 21 19 23 17" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.5" />
    </svg>
  );
}

/**
 * Minimal symmetrical divider ornament separating sections on the monograph canvas.
 */
export function HairlineOrnament() {
  return (
    <div className="flex items-center justify-center gap-4 my-8" aria-hidden="true">
      <span className="h-px flex-1 max-w-28 bg-[var(--rule)]" />
      <span className="w-1.5 h-1.5 rotate-45 border border-[var(--accent)] opacity-75" />
      <span className="h-px flex-1 max-w-28 bg-[var(--rule)]" />
    </div>
  );
}
