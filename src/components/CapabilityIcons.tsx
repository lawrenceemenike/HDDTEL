import type { CapabilityIconKey } from '@/content/homepage';

interface CapabilityIconProps {
  iconKey: CapabilityIconKey;
  className?: string;
}

export function CapabilityIcon({ iconKey, className }: CapabilityIconProps) {
  const common = {
    width: 32,
    height: 32,
    viewBox: '0 0 32 32',
    fill: 'none',
    'aria-hidden': true as const,
    className,
  };

  switch (iconKey) {
    case 'hdd':
      return (
        <svg {...common}>
          <path
            d="M3 10H14L18 22H29"
            stroke="#101820"
            strokeWidth="1.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M3 14H11.5L15.5 26H29"
            stroke="#00D1DF"
            strokeWidth="1.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M25 6L29 10M29 10L25 14M29 10H19"
            stroke="#101820"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>
      );
    case 'pipeline':
      return (
        <svg {...common}>
          <rect
            x="8"
            y="12"
            width="16"
            height="8"
            stroke="#101820"
            strokeWidth="1.5"
          />
          <path
            d="M3 16H8M24 16H29"
            stroke="#101820"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <path
            d="M16 6V12M12 6H20"
            stroke="#00D1DF"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <path
            d="M8 9V23M24 9V23"
            stroke="#101820"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>
      );
    case 'geotechnical':
      return (
        <svg {...common}>
          <path
            d="M16 7L8 27M16 7L24 27M16 7V25"
            stroke="#101820"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <path
            d="M11 19H21"
            stroke="#101820"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <rect
            x="13"
            y="4"
            width="6"
            height="4"
            stroke="#00D1DF"
            strokeWidth="1.5"
          />
          <path
            d="M5 27H27"
            stroke="#00D1DF"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>
      );
    case 'dredging':
      return (
        <svg {...common}>
          <path
            d="M4 22H20L24 18H6L4 22Z"
            stroke="#101820"
            strokeWidth="1.5"
            strokeLinejoin="miter"
          />
          <path
            d="M14 18V9L25 13L27 21"
            stroke="#101820"
            strokeWidth="1.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M3 26C6 24.5 9 24.5 12 26C15 27.5 18 27.5 21 26C24 24.5 27 24.5 29 26"
            stroke="#00D1DF"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>
      );
    case 'fabrication':
      return (
        <svg {...common}>
          <path
            d="M4 26V12L14 7V26M14 13H28V26"
            stroke="#101820"
            strokeWidth="1.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M3 26H29"
            stroke="#101820"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <path
            d="M18 18V26M23 18V26M18 18H23"
            stroke="#00D1DF"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>
      );
    case 'equipment':
      return (
        <svg {...common}>
          <path
            d="M16 4V10M16 10L8 16H24L16 10Z"
            stroke="#00D1DF"
            strokeWidth="1.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <rect
            x="6"
            y="16"
            width="20"
            height="10"
            stroke="#101820"
            strokeWidth="1.5"
          />
          <path
            d="M11 19V23M16 19V23M21 19V23"
            stroke="#101820"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>
      );
  }
}

export function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
