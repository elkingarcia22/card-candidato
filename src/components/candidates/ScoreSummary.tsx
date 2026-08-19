import { useEffect, useRef, useState } from 'react';
import { Popover } from '../ui/Popover';
import { ScoresPanel } from './ScoresPanel';
import { averagePct } from '../../lib/scores';
import type { Score } from '../../data/candidates';
import './score-summary.css';

const OPEN_DELAY = 120;
const CLOSE_DELAY = 180;

interface ScoreSummaryProps {
  candidateName: string;
  scores: readonly Score[];
}

export function ScoreSummary({ candidateName, scores }: ScoreSummaryProps) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (!scores.length) return null;

  const average = averagePct(scores);
  const countLabel = `${scores.length} ${scores.length === 1 ? 'evaluación' : 'evaluaciones'}`;

  const schedule = (next: boolean, delay: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(next), delay);
  };

  const close = () => {
    window.clearTimeout(timer.current);
    setOpen(false);
    setPinned(false);
  };

  const togglePinned = () => {
    window.clearTimeout(timer.current);
    const next = !pinned;
    setPinned(next);
    setOpen(next);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="scores"
        aria-expanded={open}
        aria-label={`${countLabel}, promedio ${average}. Ver detalle de ${candidateName}`}
        title={countLabel}
        onMouseEnter={() => schedule(true, OPEN_DELAY)}
        onMouseLeave={() => { if (!pinned) schedule(false, CLOSE_DELAY); }}
        onFocus={() => setOpen(true)}
        onBlur={() => { if (!pinned) close(); }}
        onClick={togglePinned}
      >
        <span className="scores__value">{average}</span>
        <span className="scores__unit">promedio</span>
        <span className="scores__count">· {countLabel}</span>
      </button>

      <Popover
        anchorRef={triggerRef}
        open={open}
        onClose={close}
        title={`Evaluaciones de ${candidateName}`}
        onMouseEnter={() => window.clearTimeout(timer.current)}
        onMouseLeave={() => { if (!pinned) schedule(false, CLOSE_DELAY); }}
      >
        <ScoresPanel candidateName={candidateName} scores={scores} average={average} />
      </Popover>
    </>
  );
}
