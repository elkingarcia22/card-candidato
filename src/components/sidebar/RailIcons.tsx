/**
 * Rail glyphs drawn to match the reference capture. The UBITS product nav mixes
 * outlined and filled marks, so these are hand-built rather than pulled from a
 * single icon set.
 */

interface GlyphProps {
  size?: number;
}

const OUTLINE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

/** Aprendizaje — outlined card with a list inside. */
export function LearningIcon({ size = 22 }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.6" y="5.2" width="18.8" height="13.6" rx="2.6" {...OUTLINE} strokeWidth="1.9" />
      <rect x="6" y="8.6" width="2.2" height="2.2" rx="0.6" fill="currentColor" />
      <rect x="6" y="13.2" width="2.2" height="2.2" rx="0.6" fill="currentColor" />
      <path d="M10.4 9.7h7.2M10.4 14.3h7.2" {...OUTLINE} strokeWidth="1.7" />
    </svg>
  );
}

/** Serena IA — chat bubble with a sparkle. */
export function SerenaIcon({ size = 22 }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="11" cy="11.3" r="7.7" />
      <path d="M6.5 17.3a9 9 0 0 0 3.4 1.8l-4.7 2.7c-.7.4-1.5-.3-1.2-1.1z" />
      <path d="M19.6 2.1c.16 0 .3.11.34.27l.44 1.52c.05.19.2.34.39.39l1.52.44a.35.35 0 0 1 0 .68l-1.52.44a.58.58 0 0 0-.39.39l-.44 1.52a.35.35 0 0 1-.68 0l-.44-1.52a.58.58 0 0 0-.39-.39l-1.52-.44a.35.35 0 0 1 0-.68l1.52-.44a.58.58 0 0 0 .39-.39l.44-1.52a.35.35 0 0 1 .34-.27Z" />
    </svg>
  );
}

/** Analítica — three centred pill bars. */
export function AnalyticsIcon({ size = 22 }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="3.7" y="7.8" width="4" height="8.4" rx="2" />
      <rect x="10" y="3.6" width="4" height="16.8" rx="2" />
      <rect x="16.3" y="6.2" width="4" height="11.6" rx="2" />
    </svg>
  );
}

/** Datos — stacked discs with visible gaps. */
export function DataIcon({ size = 22 }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <ellipse cx="12" cy="6.1" rx="7.2" ry="2.35" />
      <ellipse cx="12" cy="12" rx="7.2" ry="2.35" />
      <ellipse cx="12" cy="17.9" rx="7.2" ry="2.35" />
    </svg>
  );
}

/** eNPS — rounded sheet with a circular badge. */
export function EnpsIcon({ size = 22 }: GlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4.4 5.2c0-1.2 1-2.2 2.2-2.2h7.2c.6 0 1.1.2 1.5.6l2.8 2.8c.4.4.6.9.6 1.5v3.5a5.9 5.9 0 0 0-7.4 7.4H6.6a2.2 2.2 0 0 1-2.2-2.2V5.2Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M17.6 13.2a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 0 0 0-8.8Zm-2.2 4.4a2.2 2.2 0 0 1 3.3-1.9l-2.5 2.5a2.2 2.2 0 0 1-.8-.6Zm2.2 2.2c-.3 0-.5 0-.8-.1l2.5-2.5c.4.7.3 1.5-.2 2a2.2 2.2 0 0 1-1.5.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function UbitsLogo() {
  return (
    <svg
      className="rail__logo"
      width="38"
      height="38"
      viewBox="0 0 32 32"
      fill="none"
      aria-label="UBITS"
    >
      <path
        d="M 16 15 V 22 A 5 5 0 0 0 26 22 V 7"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M 11 15 A 5 5 0 0 1 16 10" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M 6 15 A 10 10 0 0 1 16 5" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
    </svg>
  );
}
