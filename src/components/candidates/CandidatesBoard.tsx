import { ChevronDownIcon, SearchIcon } from '../ui/LineIcons';
import { StageCard } from './StageCard';
import type { Stage } from '../../data/vacancy';

interface CandidatesBoardProps {
  stages: readonly Stage[];
}

export function CandidatesBoard({ stages }: CandidatesBoardProps) {
  return (
    <div className="board">
      <label className="board__search">
        <SearchIcon className="board__search-icon" />
        <input className="board__search-input" type="search" placeholder="Buscar" aria-label="Buscar" />
      </label>

      <div className="board__filter">
        <label className="board__filter-label" htmlFor="previous-employee">
          Candidatos que han trabajado en la compañía anteriormente:
        </label>

        <span className="board__filter-select">
          <select id="previous-employee" className="board__filter-field" defaultValue="">
            <option value="">Selecciona una opción</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
          <ChevronDownIcon size={15} className="board__filter-chevron" />
        </span>
      </div>

      <div className="stages">
        {stages.map((stage) => (
          <StageCard key={stage.id} stage={stage} />
        ))}
      </div>
    </div>
  );
}
