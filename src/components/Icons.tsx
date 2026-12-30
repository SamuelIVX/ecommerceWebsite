/**
 * Minimal unified inline SVG icon set (18px, 1.5px stroke, currentColor).
 * Replaces mismatched raster PNG icons with zero runtime dependencies.
 */

type IconProps = {
  className?: string;
};

const baseProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

/** Magnifying glass search icon. */
export const SearchIcon = ({ className }: IconProps) => (
  <svg {...baseProps} className={className}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

/** User account icon. */
export const UserIcon = ({ className }: IconProps) => (
  <svg {...baseProps} className={className}>
    <circle cx="12" cy="8" r="4" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </svg>
);

/** Notifications bell icon. */
export const BellIcon = ({ className }: IconProps) => (
  <svg {...baseProps} className={className}>
    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

/** Shopping bag icon. */
export const BagIcon = ({ className }: IconProps) => (
  <svg {...baseProps} className={className}>
    <path d="M6 8h12l1 12H5L6 8Z" />
    <path d="M9 8a3 3 0 0 1 6 0" />
  </svg>
);

/** Hamburger menu icon. */
export const MenuIcon = ({ className }: IconProps) => (
  <svg {...baseProps} className={className}>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h16" />
  </svg>
);

/** Close / dismiss icon. */
export const CloseIcon = ({ className }: IconProps) => (
  <svg {...baseProps} className={className}>
    <path d="M6 6l12 12" />
    <path d="M18 6 6 18" />
  </svg>
);

/** Left chevron icon. */
export const ChevronLeftIcon = ({ className }: IconProps) => (
  <svg {...baseProps} className={className}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);

/** Right chevron icon. */
export const ChevronRightIcon = ({ className }: IconProps) => (
  <svg {...baseProps} className={className}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);

/** Right directional arrow icon. */
export const ArrowRightIcon = ({ className }: IconProps) => (
  <svg {...baseProps} className={className}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

/** Minus stepper icon. */
export const MinusIcon = ({ className }: IconProps) => (
  <svg {...baseProps} className={className}>
    <path d="M5 12h14" />
  </svg>
);

/** Plus stepper icon. */
export const PlusIcon = ({ className }: IconProps) => (
  <svg {...baseProps} className={className}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </svg>
);
