import { useState } from 'react';
import { ChevronDownIcon } from '../ui/LineIcons';
import { CandidateCard } from './CandidateCard';
import { candidatesFor } from '../../data/candidates';

interface StageGroupProps {
  stageId: string;
  group: 'active' | 'rejected';
  label: string;
  count: number;
}

const TONE = { active: 'positive', rejected: 'negative' } as const;

export function StageGroup({ stageId, group, label, count }: StageGroupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const candidates = candidatesFor(stageId, group);

  return (
    <div className="stage-group" data-open={isOpen || undefined}>
      <button
        type="button"
        className={`stage-group__toggle stage-group__toggle--${TONE[group]}`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span>
          {label} : {count}
        </span>
        <ChevronDownIcon size={19} className="stage-group__chevron" />
      </button>

      {isOpen && (
        <div className="stage-group__list">
          {candidates.length > 0 ? (
            candidates.map((candidate) => (
              <CandidateCard key={candidate.id} candidate={candidate} />
            ))
          ) : (
            <p className="stage-group__empty">No hay candidatos en este grupo.</p>
          )}
        </div>
      )}
    </div>
  );
}
