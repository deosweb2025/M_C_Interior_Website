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
      {/* Circular Brand Red Badge */}
      <circle cx="50" cy="50" r="47" fill="#B93732" stroke="#FAF8F5" strokeOpacity="0.25" strokeWidth="2" />

      {/* Left Crescent Swoop */}
      <path
        d="M44.5 19C26.5 19.5 15.5 34.5 16.5 52.5C17.4 68.5 28.2 79 39.5 80.5H28.5C17.5 73.5 12 60.5 12 47C12 28.5 25.5 16.5 44.5 19Z"
        fill="#FAF8F5"
      />

      {/* Bold Central M */}
      <path
        d="M31.5 79.5V34.5H42.5L51.5 56.5L60.5 34.5H71.5V79.5H62V52.5L54.2 70.5H48.8L41 52.5V79.5H31.5Z"
        fill="#FAF8F5"
      />

      {/* Top Curved Wing (F upper bar) */}
      <path
        d="M65.5 34.5H75.5C82.5 34.5 88.5 30.5 91.5 24.5C90.5 35.5 83.5 43.5 72.5 43.5H65.5V34.5Z"
        fill="#FAF8F5"
      />

      {/* Middle Curved Wing (F lower bar) */}
      <path
        d="M65.5 51H74.5C80.5 51 85.5 48 88 43C87 52.5 81 59 71.5 59H65.5V51Z"
        fill="#FAF8F5"
      />
    </svg>
  );
}
