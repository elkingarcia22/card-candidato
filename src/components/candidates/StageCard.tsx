import { StageGroup } from './StageGroup';
import { candidatesFor } from '../../data/candidates';
import type { Stage } from '../../data/vacancy';

interface StageCardProps {
  stage: Stage;
}

export function StageCard({ stage }: StageCardProps) {
  const active = candidatesFor(stage.id, 'active');
  const rejected = candidatesFor(stage.id, 'rejected');

  return (
    <section className="stage">
      <header className="stage__head">
        <h2 className="stage__title">
          {stage.name}: {active.length + rejected.length}
        </h2>
        {stage.badge && (
          <span className={`stage__badge stage__badge--${stage.badge.tone}`}>{stage.badge.text}</span>
        )}
      </header>

      <div className="stage__body">
        <StageGroup stageId={stage.id} group="active" label="Activos" count={active.length} />
        <StageGroup stageId={stage.id} group="rejected" label="Rechazados" count={rejected.length} />
      </div>
    </section>
  );
}
