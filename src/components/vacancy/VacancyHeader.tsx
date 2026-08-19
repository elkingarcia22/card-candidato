import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faPencil, faShareNodes, faTrashCan } from '@fortawesome/free-solid-svg-icons';
import { ChevronDownIcon, LinkIcon } from '../ui/LineIcons';
import { CreditsPanel } from './CreditsPanel';
import type { Vacancy } from '../../data/vacancy';
import './vacancy.css';

const ICON_ACTIONS = [
  { id: 'preview', label: 'Previsualizar', icon: faEye },
  { id: 'edit', label: 'Editar', icon: faPencil },
  { id: 'share', label: 'Compartir', icon: faShareNodes },
] as const;

interface VacancyHeaderProps {
  vacancy: Vacancy;
}

export function VacancyHeader({ vacancy }: VacancyHeaderProps) {
  return (
    <header>
      <div className="vacancy-head">
        <div className="vacancy-head__left">
          <h1 className="vacancy-head__title">{vacancy.title}</h1>

          <span className="status-select">
            <select className="status-select__field" defaultValue={vacancy.status} aria-label="Estado de la vacante">
              <option value="Publicada">Publicada</option>
              <option value="Borrador">Borrador</option>
              <option value="Cerrada">Cerrada</option>
            </select>
            <ChevronDownIcon size={14} className="status-select__chevron" />
          </span>

          <div className="vacancy-actions">
            {ICON_ACTIONS.map((action) => (
              <button key={action.id} type="button" className="icon-action" aria-label={action.label}>
                <FontAwesomeIcon icon={action.icon} />
              </button>
            ))}
            <button type="button" className="icon-action icon-action--danger" aria-label="Eliminar">
              <FontAwesomeIcon icon={faTrashCan} />
            </button>
          </div>
        </div>

        <CreditsPanel label={vacancy.creditsLabel} amount={vacancy.credits} />
      </div>

      <div className="vacancy-link-row">
        <button type="button" className="ghost-button ghost-button--wide">
          <LinkIcon size={13} className="ghost-button__icon" />
          Ir a la vacante
        </button>
      </div>

      <div className="vacancy-tags">
        {vacancy.tags.map((tag) => (
          <span key={tag} className="tag-pill">
            {tag}
          </span>
        ))}
      </div>

      <div className="applications">
        <p className="applications__count">
          <span className="applications__number">{vacancy.applications}</span>
          <span className="applications__label">Aplicaciones</span>
        </p>
        <p className="applications__note">{vacancy.weeklyNote}</p>
      </div>
    </header>
  );
}
