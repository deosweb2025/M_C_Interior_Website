interface BrandLogoProps {
  size?: number;
  className?: string;
}

export default function BrandLogo({ size = 44, className = '' }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="M . C . INTERIOR Logo"
      className={className}
    >
      <defs>
        <linearGradient id="mcCrimson" x1="12" y1="12" x2="88" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D64943" />
          <stop offset="100%" stopColor="#962925" />
        </linearGradient>
      </defs>

      {/* Deep Espresso Architectural Medallion */}
      <rect
        x="4"
        y="4"
        width="92"
        height="92"
        rx="18"
        fill="#161212"
        stroke="url(#mcCrimson)"
        strokeWidth="3.5"
      />

      {/* Inner Fine Hairline Frame */}
      <rect
        x="11"
        y="11"
        width="78"
        height="78"
        rx="12"
        stroke="#FAF8F5"
        strokeOpacity="0.16"
        strokeWidth="1.2"
      />

      {/* Architectural Keystone Accent */}
      <path d="M50 18L53.5 22H46.5L50 18Z" fill="#E05A53" />

      {/* Precision Geometric 'M' */}
      <path
        d="M23 73V31H30.5L46 53.5L61.5 31H69V73H61.5V43.5L48.2 62.5H43.8L30.5 43.5V73H23Z"
        fill="#FAF8F5"
      />

      {/* Interlocking Crimson Architectural 'C' */}
      <path
        d="M78.5 38.5C75.5 33.8 70.5 31 64.5 31C54.8 31 48 39.2 48 52C48 64.8 54.8 73 64.5 73C70.5 73 75.5 70.2 78.5 65.5"
        stroke="url(#mcCrimson)"
        strokeWidth="6.5"
        strokeLinecap="round"
      />

      {/* Subtle Base Architectural Datum Line */}
      <line
        x1="28"
        y1="81"
        x2="72"
        y2="81"
        stroke="#E05A53"
        strokeOpacity="0.55"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
