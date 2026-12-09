export function SnowCrystalSvg({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g
        stroke="#D9F0FF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Main 3 crystalline axes */}
        <line x1="32" y1="4" x2="32" y2="60" />
        <line x1="7.75" y1="18" x2="56.25" y2="46" />
        <line x1="56.25" y1="18" x2="7.75" y2="46" />

        {/* Outer V-branches */}
        <polyline points="25,11 32,17 39,11" />
        <polyline points="25,53 32,47 39,53" />

        <polyline points="12.5,25.5 19.5,24.8 17,17.8" />
        <polyline points="47,46.2 44.5,39.2 51.5,38.5" />

        <polyline points="47,17.8 44.5,24.8 51.5,25.5" />
        <polyline points="12.5,38.5 19.5,39.2 17,46.2" />

        {/* Inner secondary facets (adds detail for ~80px flakes) */}
        <polyline points="27.5,20 32,24 36.5,20" strokeWidth="1.8" />
        <polyline points="27.5,44 32,40 36.5,44" strokeWidth="1.8" />
        <polyline points="20.5,28.5 25.5,28.2 24,23.4" strokeWidth="1.8" />
        <polyline points="40,40.6 38.5,35.8 43.5,35.5" strokeWidth="1.8" />
        <polyline points="40,23.4 38.5,28.2 43.5,28.5" strokeWidth="1.8" />
        <polyline points="20.5,35.5 25.5,35.8 24,40.6" strokeWidth="1.8" />

        {/* Center crystalline hexagon */}
        <polygon
          points="32,25 38,28.5 38,35.5 32,39 26,35.5 26,28.5"
          fill="#D9F0FF"
          fillOpacity="0.32"
        />
        <circle cx="32" cy="32" r="2.2" fill="#D9F0FF" />
      </g>
    </svg>
  );
}

export function BaubleOrnament({
  color = '#B91C2C',
  accent = '#FDE68A',
  className = 'h-16 w-12',
}) {
  return (
    <svg viewBox="0 0 48 68" fill="none" aria-hidden="true" className={className}>
      <line x1="24" y1="0" x2="24" y2="14" stroke="#E5E7EB" strokeWidth="1.5" />
      <rect x="19" y="14" width="10" height="6" rx="2" fill={accent} />
      <circle cx="24" cy="40" r="19" fill={color} />
      <path
        d="M8 38C14 34 20 34 24 38C28 42 34 42 40 38"
        stroke="white"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="17" cy="31" r="3" fill="white" fillOpacity="0.3" />
    </svg>
  );
}

export function WreathOrnament({ className = 'h-14 w-14' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <circle cx="32" cy="34" r="20" stroke="#176B45" strokeWidth="10" />
      <circle
        cx="32"
        cy="34"
        r="20"
        stroke="#104B32"
        strokeWidth="10"
        strokeDasharray="6 6"
      />
      {/* Holly berries */}
      <circle cx="17" cy="24" r="2.6" fill="#B91C2C" />
      <circle cx="47" cy="24" r="2.6" fill="#B91C2C" />
      <circle cx="21" cy="49" r="2.6" fill="#B91C2C" />
      <circle cx="43" cy="49" r="2.6" fill="#B91C2C" />
      {/* Red bow at top */}
      <path
        d="M32 14C26 8 19 10 21 16C23 19 29 17 32 15C35 17 41 19 43 16C45 10 38 8 32 14Z"
        fill="#B91C2C"
      />
      <path d="M29 16L25 25M35 16L39 25" stroke="#B91C2C" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="14" r="3" fill="#991B1B" />
    </svg>
  );
}

export function SantaOrnament({ className = 'h-14 w-14' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      {/* Hat */}
      <path d="M16 28C18 14 34 8 47 16L52 24H16V28Z" fill="#B91C2C" />
      <circle cx="52" cy="22" r="4.5" fill="#FFFFFF" />
      <rect x="14" y="24" width="34" height="7" rx="3.5" fill="#FFFFFF" />
      {/* Face */}
      <circle cx="31" cy="36" r="11" fill="#FDE2C8" />
      {/* Eyes */}
      <circle cx="27" cy="34" r="1.5" fill="#252525" />
      <circle cx="35" cy="34" r="1.5" fill="#252525" />
      {/* Nose */}
      <circle cx="31" cy="37.5" r="2.3" fill="#B91C2C" />
      {/* Beard */}
      <path
        d="M19 38C19 48 24 55 31 55C38 55 43 48 43 38C39 40 35 41 31 41C27 41 23 40 19 38Z"
        fill="#FFFFFF"
      />
      {/* Mustache */}
      <path
        d="M23 39C26 37 29 38 31 39.5C33 38 36 37 39 39"
        stroke="#E5E7EB"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StockingOrnament({ className = 'h-12 w-12' }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" className={className}>
      <path
        d="M22 14H38V34C38 40.5 33 45 26 45H17C13 45 10 42 10 38C10 34 13 31 17 31H22V14Z"
        fill="#B91C2C"
      />
      <path d="M17 31C19 34 19 41 17 45" stroke="#176B45" strokeWidth="3" />
      <rect x="19" y="8" width="22" height="8" rx="3" fill="#FFFFFF" />
      <circle cx="38" cy="10" r="2.2" fill="#176B45" />
    </svg>
  );
}

export function BellsOrnament({ className = 'h-12 w-12' }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" className={className}>
      <g transform="rotate(-14 22 28)">
        <path
          d="M14 34C14 24 18 18 23 18C28 18 32 24 32 34L35 38H11L14 34Z"
          fill="#FBBF24"
        />
        <circle cx="23" cy="39" r="3" fill="#D97706" />
      </g>
      <g transform="rotate(14 35 28)">
        <path
          d="M25 34C25 24 29 18 34 18C39 18 43 24 43 34L46 38H22L25 34Z"
          fill="#F59E0B"
        />
        <circle cx="34" cy="39" r="3" fill="#B45309" />
      </g>
      {/* Red ribbon bow */}
      <path
        d="M28 15C23 10 18 12 20 17C22 19 26 17 28 16C30 17 34 19 36 17C38 12 33 10 28 15Z"
        fill="#B91C2C"
      />
      <circle cx="28" cy="15" r="2.5" fill="#176B45" />
    </svg>
  );
}

export function CandyCaneOrnament({ className = 'h-12 w-12' }) {
  return (
    <svg viewBox="0 0 48 56" fill="none" aria-hidden="true" className={className}>
      <path
        d="M18 20C18 13.5 23 9 29 9C35 9 39 13.5 39 19.5V46C39 48.2 37.2 50 35 50C32.8 50 31 48.2 31 46V19.5C31 18 29.8 17 28.5 17C27.2 17 26 18 26 19.5V22C26 24.2 24.2 26 22 26C19.8 26 18 24.2 18 22V20Z"
        fill="#FFFFFF"
        stroke="#B91C2C"
        strokeWidth="2"
      />
      <path d="M31 24L39 20M31 33L39 29M31 42L39 38" stroke="#B91C2C" strokeWidth="3.5" />
      <path d="M23 11L27 17" stroke="#176B45" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function GiftBoxOrnament({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <rect x="8" y="19" width="32" height="22" rx="3" fill="#B91C2C" />
      <rect x="6" y="14" width="36" height="6" rx="2" fill="#991B1B" />
      <rect x="21" y="14" width="6" height="27" fill="#FFFFFF" />
      <path
        d="M24 14C19 9 14 10 15 14C16 16 21 15 24 14ZM24 14C29 9 34 10 33 14C32 16 27 15 24 14Z"
        fill="#176B45"
      />
    </svg>
  );
}

export function FestiveStarOrnament({
  color = '#FDE68A',
  className = 'h-6 w-6',
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 2L14.4 8.6L21 11L14.4 13.4L12 20L9.6 13.4L3 11L9.6 8.6L12 2Z"
        fill={color}
      />
    </svg>
  );
}
