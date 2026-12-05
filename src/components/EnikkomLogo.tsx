interface EnikkomLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Geometric vector + typographic representation of the HDDTEL brand mark.
 * Replace with the official company-supplied SVG logo if a master file is provided.
 */
export function EnikkomLogo({ variant = 'light', className }: EnikkomLogoProps) {
  const isDark = variant === 'dark';
  const dotColor = isDark ? '#FFFFFF' : '#101820';
  const telColor = isDark ? '#FFFFFF' : '#101820';
  const hddColor = isDark ? '#00D1DF' : '#008C9B';

  return (
    <span
      role="img"
      aria-label="HDDTEL — HDD Thailand–Enikkom"
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        lineHeight: 1,
      }}
    >
      <svg
        viewBox="0 0 40 40"
        width="32"
        height="32"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        {/* 4 connected cardinal nodes + ring */}
        <circle cx="20" cy="20" r="9.6" stroke="#00D1DF" strokeWidth="3.6" fill="none" />
        <circle cx="20" cy="6.2" r="3.9" fill="#00D1DF" />
        <circle cx="33.8" cy="20" r="3.9" fill="#00D1DF" />
        <circle cx="20" cy="33.8" r="3.9" fill="#00D1DF" />
        <circle cx="6.2" cy="20" r="3.9" fill="#00D1DF" />
        {/* Center + 4 diagonal corner dots */}
        <g fill={dotColor}>
          <circle cx="20" cy="20" r="3.1" />
          <circle cx="10.2" cy="10.2" r="2.9" />
          <circle cx="29.8" cy="10.2" r="2.9" />
          <circle cx="10.2" cy="29.8" r="2.9" />
          <circle cx="29.8" cy="29.8" r="2.9" />
        </g>
      </svg>

      <span
        aria-hidden="true"
        style={{
          display: 'inline-flex',
          alignItems: 'baseline',
          fontFamily: "var(--font-display-family), 'Arial Narrow', sans-serif",
          fontSize: '1.6875rem',
          fontWeight: 800,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
        }}
      >
        <span style={{ color: hddColor }}>HDD</span>
        <span style={{ color: telColor }}>TEL</span>
      </span>
    </span>
  );
}
