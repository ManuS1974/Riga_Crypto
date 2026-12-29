/**
 * Playful, subtle ambient animation showing alternating trains/chains of tiny
 * storybook mushrooms and unmistakable right-facing reindeer entering from the left
 * and circulating slowly both horizontally (left-to-right) and vertically along
 * page margins across every section without hindering reading.
 */
function MiniMushroomSvg() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 14C4 7.8 8.5 4 14 4C19.5 4 24 7.8 24 14H4Z"
        fill="#8c2e26"
        stroke="#2b1f1a"
        strokeWidth="1.4"
      />
      <circle cx="9.5" cy="9.5" r="1.4" fill="#fdfbf7" />
      <circle cx="17" cy="8.2" r="1.6" fill="#fdfbf7" />
      <circle cx="14" cy="11.8" r="1" fill="#fdfbf7" />
      <path
        d="M10 14L9.2 22.5C9.1 23.6 10 24.5 11.2 24.5H16.8C18 24.5 18.9 23.6 18.8 22.5L18 14"
        fill="#f6efe0"
        stroke="#2b1f1a"
        strokeWidth="1.4"
      />
      <circle cx="12.2" cy="18.2" r="0.9" fill="#1e1c19" />
      <circle cx="16.2" cy="18.2" r="0.9" fill="#1e1c19" />
    </svg>
  );
}

/**
 * Unmistakable right-facing reindeer silhouette:
 * branched palmate antlers with brow tine, pointed ear, elongated muzzle,
 * cream winter chest ruff, arched neck/back, fluffy tail, and slender legs with hooves.
 */
function MiniReindeerSvg({
  carryingMushroom = false,
}: {
  carryingMushroom?: boolean;
}) {
  return (
    <svg
      width="36"
      height="32"
      viewBox="0 0 48 42"
      fill="none"
      aria-hidden="true"
    >
      {carryingMushroom && (
        <g transform="translate(12, 11) scale(0.46)">
          <path d="M4 14C4 7.8 8.5 4 14 4C19.5 4 24 7.8 24 14H4Z" fill="#8c2e26" stroke="#2b1f1a" strokeWidth="1.4" />
          <circle cx="10" cy="9.5" r="1.5" fill="#fdfbf7" />
          <circle cx="17" cy="8.5" r="1.6" fill="#fdfbf7" />
          <rect x="10" y="14" width="8" height="7" rx="2" fill="#f6efe0" stroke="#2b1f1a" strokeWidth="1.2" />
        </g>
      )}

      {/* Back antler */}
      <path
        d="M31 12.5C29.5 9 28 5.5 29.5 2.5M29 7.5L26 5.5"
        stroke="#5c3d22"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Far legs + hooves */}
      <path
        d="M14.5 28L12.5 38.5M25.5 27.5L27.5 38.5"
        stroke="#7c5633"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M11.6 38.5H13.6M26.6 38.5H28.8" stroke="#2b1f1a" strokeWidth="2" strokeLinecap="round" />

      {/* Fluffy upturned reindeer tail */}
      <path
        d="M10.5 22.5C8 21.5 7 19.5 8.5 18.5C10 18.2 11.5 19.6 11.8 21.4Z"
        fill="#f5ede0"
        stroke="#2b1f1a"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Body + arched neck + head silhouette facing RIGHT */}
      <path
        d="M11 23C10.8 19.8 13.8 18.4 18.5 18.6C22 18.8 24.5 18 26.5 15.2L28.5 11.5C29.3 10.2 30.8 9.8 32.5 10.3L38.2 12.1C39.8 12.6 40.3 14.3 38.9 15.3C37.6 16.2 35.4 16.3 33.4 16.2C32.4 18.4 31.6 21.8 30.5 25.5C29.8 27.8 27.2 28.5 23.5 28.2C19.5 27.9 16.2 28.5 13.2 28C11.4 27.7 10.9 25.4 11 23Z"
        fill="#b88454"
        stroke="#2b1f1a"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />

      {/* Cream winter chest ruff */}
      <path
        d="M28.2 17.2C30.4 18 31.4 21 30.3 24.2C29.1 25.6 27.2 25.8 26 24.3C26.5 21.8 27.2 19.4 28.2 17.2Z"
        fill="#f4ebdc"
        stroke="#2b1f1a"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Near legs + hooves */}
      <path
        d="M13 27.5L11.8 33L10.8 38.8M26.8 27.5L28 33L29.6 38.8"
        stroke="#9e6d41"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.8 39H12.1M28.6 39H31" stroke="#2b1f1a" strokeWidth="2.2" strokeLinecap="round" />

      {/* Ear */}
      <path
        d="M29.4 11.4C27.2 10.2 25.5 10.6 25.4 12.1C26.6 12.8 28.2 12.8 29.4 11.4Z"
        fill="#b88454"
        stroke="#2b1f1a"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />

      {/* Front branched reindeer antler */}
      <path
        d="M32 10.6C31.5 6.8 33 3.2 35.8 1.5M32.4 7.5L36.2 7.2M33.2 4.8L30.8 2.6M34.4 3.2L37.4 3.8"
        stroke="#4f331b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Eye & nose facing RIGHT */}
      <circle cx="33.8" cy="12.6" r="0.95" fill="#1e1c19" />
      <circle cx="39.3" cy="13.5" r="1.45" fill="#b91c1c" />
    </svg>
  );
}

export function ForestCrittersOverlay() {
  return (
    <div
      className="critters-overlay pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {/* 1. Bottom horizontal alternating procession (6 critters): left -> right at slow pace */}
      <div className="critter-parade-lr fixed bottom-1.5 left-0 flex items-end gap-7">
        <div className="critter-hop">
          <MiniMushroomSvg />
        </div>
        <div className="critter-trot">
          <MiniReindeerSvg />
        </div>
        <div className="critter-hop" style={{ animationDelay: '0.35s' }}>
          <MiniMushroomSvg />
        </div>
        <div className="critter-trot" style={{ animationDelay: '0.45s' }}>
          <MiniReindeerSvg carryingMushroom />
        </div>
        <div className="critter-hop" style={{ animationDelay: '0.7s' }}>
          <MiniMushroomSvg />
        </div>
        <div className="critter-trot" style={{ animationDelay: '0.2s' }}>
          <MiniReindeerSvg />
        </div>
      </div>

      {/* 2. Left-margin alternating vertical column (5 critters): enters from left, climbs slowly */}
      <div className="critter-vertical-up fixed top-0 left-0 flex flex-col items-center gap-4">
        <div className="critter-hop">
          <MiniMushroomSvg />
        </div>
        <div className="critter-trot">
          <MiniReindeerSvg />
        </div>
        <div className="critter-hop" style={{ animationDelay: '0.4s' }}>
          <MiniMushroomSvg />
        </div>
        <div className="critter-trot" style={{ animationDelay: '0.6s' }}>
          <MiniReindeerSvg carryingMushroom />
        </div>
        <div className="critter-hop" style={{ animationDelay: '0.2s' }}>
          <MiniMushroomSvg />
        </div>
      </div>

      {/* 3. Right-margin alternating vertical descent (5 critters): glides gently left -> right then descends vertically */}
      <div className="critter-vertical-down fixed top-0 left-0 flex flex-col items-center gap-4">
        <div className="critter-trot">
          <MiniReindeerSvg />
        </div>
        <div className="critter-hop" style={{ animationDelay: '0.3s' }}>
          <MiniMushroomSvg />
        </div>
        <div className="critter-trot" style={{ animationDelay: '0.55s' }}>
          <MiniReindeerSvg carryingMushroom />
        </div>
        <div className="critter-hop" style={{ animationDelay: '0.15s' }}>
          <MiniMushroomSvg />
        </div>
        <div className="critter-trot" style={{ animationDelay: '0.4s' }}>
          <MiniReindeerSvg />
        </div>
      </div>

      {/* 4. Mid-left peeking mini-line (4 alternating critters) sliding left -> right with gentle vertical wave */}
      <div className="critter-peek-lr fixed top-[44%] left-0 flex items-end gap-4">
        <div className="critter-hop">
          <MiniMushroomSvg />
        </div>
        <div className="critter-trot">
          <MiniReindeerSvg />
        </div>
        <div className="critter-hop" style={{ animationDelay: '0.45s' }}>
          <MiniMushroomSvg />
        </div>
        <div className="critter-trot" style={{ animationDelay: '0.3s' }}>
          <MiniReindeerSvg />
        </div>
      </div>
    </div>
  );
}
