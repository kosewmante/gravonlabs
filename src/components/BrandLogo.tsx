interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
  showTagline?: boolean;
}

export const BrandLogo = ({
  variant = 'light',
  size = 'md',
  showTagline = false,
}: BrandLogoProps) => {
  const strokeColor = variant === 'dark' ? '#FFFFFF' : '#0D1117';
  const textColor = variant === 'dark' ? '#FFFFFF' : '#0D1117';
  const markSize = size === 'sm' ? 24 : 28;

  return (
    <span className="brand-lockup">
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="brand-mark"
      >
        <path
          d="M38 8 H15 Q8 8 8 15 V33 Q8 40 15 40 H33 Q40 40 40 33 V25"
          stroke={strokeColor}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="23" y="20" width="10" height="6" rx="1.5" fill="#14B8A6" />
      </svg>
      <span className="brand-wordmark" style={{ color: textColor }}>
        <strong>Gravon</strong>
        <span className="brand-wordmark-light">Labs</span>
      </span>
      {showTagline && (
        <span className="brand-tagline" aria-hidden="true">
          — AI first thinking
        </span>
      )}
    </span>
  );
};
