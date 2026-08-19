import type { Score } from '../data/candidates';

export type ScoreTone = 'high' | 'mid' | 'low';

export function toneForPct(pct: number): ScoreTone {
  if (pct >= 70) return 'high';
  if (pct >= 40) return 'mid';
  return 'low';
}

export function toneFor(score: Score): ScoreTone {
  return toneForPct(pctFor(score));
}

export function pctFor(score: Score) {
  return Math.max(0, Math.min(100, (score.value / score.max) * 100));
}

/**
 * Card-level headline. This is a plain mean of the normalised scores — if the
 * product later exposes a real weighted match score, swap this one function and
 * both the card and the panel follow.
 */
export function averagePct(scores: readonly Score[]) {
  if (!scores.length) return 0;
  return Math.round(scores.reduce((sum, s) => sum + pctFor(s), 0) / scores.length);
}
