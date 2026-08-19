import { useRef, useState } from 'react';
import { Popover } from '../ui/Popover';
import { RejectionPanel } from './RejectionPanel';
import { ScoreSummary } from './ScoreSummary';
import { ChevronDownIcon } from '../ui/LineIcons';
import type { Candidate } from '../../data/candidates';
import './candidate-card.css';

export function CandidateCard({ candidate }: { candidate: Candidate }) {
  const [open, setOpen] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const hasDetail = Boolean(candidate.detail);

  return (
    <article className="cand" ref={cardRef}>
      {/* Who — identity and its profile facts. */}
      <header className="cand__head">
        <h3 className="cand__name" title={candidate.name}>
          {candidate.name}
        </h3>
        <button type="button" className="cand__menu" aria-label="Más acciones">
          <span aria-hidden="true">•••</span>
        </button>
      </header>

      {/* What they scored comes first — it's the headline fact about this
          candidate; the profile line underneath is supporting context. */}
      {candidate.scores.length > 0 && (
        <ScoreSummary candidateName={candidate.name} scores={candidate.scores} />
      )}

      <p className="cand__meta">
        {candidate.experience} exp. <span aria-hidden="true">·</span> {candidate.applied}
      </p>

      {/* Outcome — a status fact, plus (when there is one) a separate action to view it. */}
      <footer className="cand__foot">
        <span className={`cand__status cand__status--${candidate.statusTone}`}>
          {candidate.statusTone !== 'rejected' && <span className="cand__status-dot" aria-hidden="true" />}
          {candidate.status}
        </span>

        {hasDetail && (
          <button
            type="button"
            className="cand__reason"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            Ver motivo
            <ChevronDownIcon size={13} className="cand__reason-icon" />
          </button>
        )}
      </footer>

      {candidate.detail && (
        <Popover
          anchorRef={cardRef}
          open={open}
          onClose={() => setOpen(false)}
          title={`Motivo de rechazo de ${candidate.name}`}
        >
          <RejectionPanel
            candidateName={candidate.name}
            detail={candidate.detail}
            onClose={() => setOpen(false)}
          />
        </Popover>
      )}
    </article>
  );
}
