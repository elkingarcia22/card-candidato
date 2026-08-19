import { pctFor, toneFor, toneForPct } from '../../lib/scores';
import type { Score } from '../../data/candidates';
import './scores-panel.css';

interface ScoresPanelProps {
  candidateName: string;
  scores: readonly Score[];
  average: number;
}

export function ScoresPanel({ candidateName, scores, average }: ScoresPanelProps) {
  return (
    <>
      <header className="sp__head">
        <span className="sp__stage">Evaluaciones</span>
        <h4 className="sp__name">{candidateName}</h4>
      </header>

      <ul className="sp__list">
        {scores.map((score) => (
          <li key={score.id} className="sp__row">
            <span className="sp__label">{score.label}</span>
            <span className="sp__meter" aria-hidden="true">
              <span
                className={`sp__meter-fill sp__meter-fill--${toneFor(score)}`}
                style={{ width: `${pctFor(score)}%` }}
              />
            </span>
            <span className="sp__number">
              <strong className="sp__number-value">{score.value}</strong>
              <span className="sp__number-max">/{score.max}</span>
            </span>
          </li>
        ))}
      </ul>

      <footer className="sp__foot">
        <span className="sp__foot-label">Promedio</span>
        <span className={`sp__foot-pill sp__foot-pill--${toneForPct(average)}`}>{average}</span>
      </footer>
    </>
  );
}
