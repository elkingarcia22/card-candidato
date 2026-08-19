/**
 * Light stroked glyphs used for UI chrome (navigation, inputs, ghost buttons).
 * Solid Font Awesome marks are reserved for the rail and the destructive /
 * brand actions, mirroring the reference screen.
 */

interface LineIconProps {
  size?: number;
  className?: string;
}

const STROKE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export function ArrowLeftIcon({ size = 16, className }: LineIconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M16.5 10H3.9M8.6 4.8 3.4 10l5.2 5.2" {...STROKE} />
    </svg>
  );
}

export function ChevronDownIcon({ size = 18, className }: LineIconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <path d="m4.8 7.6 5.2 5 5.2-5" {...STROKE} strokeWidth={2} />
    </svg>
  );
}

export function SearchIcon({ size = 17, className }: LineIconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="8.7" cy="8.7" r="5.6" {...STROKE} />
      <path d="m12.9 12.9 4 4" {...STROKE} />
    </svg>
  );
}

export function LinkIcon({ size = 14, className }: LineIconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
        {...STROKE}
        strokeWidth={2.1}
      />
      <path
        d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
        {...STROKE}
        strokeWidth={2.1}
      />
    </svg>
  );
}

export function ClockIcon({ size = 14, className }: LineIconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="7.2" {...STROKE} />
      <path d="M10 6.1V10l2.8 1.9" {...STROKE} />
    </svg>
  );
}

export function SlidersIcon({ size = 14, className }: LineIconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 6h11M17 6h-1M3 14h4M17 14h-6" {...STROKE} />
      <circle cx="15.4" cy="6" r="1.9" {...STROKE} />
      <circle cx="9" cy="14" r="1.9" {...STROKE} />
    </svg>
  );
}

export function UserIcon({ size = 14, className }: LineIconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="6.6" r="3" {...STROKE} />
      <path d="M4.2 16.4c0-3.4 2.6-5.3 5.8-5.3s5.8 1.9 5.8 5.3" {...STROKE} />
    </svg>
  );
}

export function BellIcon({ size = 14, className }: LineIconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5.6 14.3V9.1a4.4 4.4 0 0 1 8.8 0v5.2M4.2 14.3h11.6" {...STROKE} />
      <path d="M8.5 16.9a1.5 1.5 0 0 0 3 0" {...STROKE} />
    </svg>
  );
}
