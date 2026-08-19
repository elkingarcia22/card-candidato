import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRightFromBracket, faSitemap, faUsers } from '@fortawesome/free-solid-svg-icons';
import {
  AnalyticsIcon,
  DataIcon,
  EnpsIcon,
  LearningIcon,
  SerenaIcon,
  UbitsLogo,
} from './RailIcons';
import './sidebar.css';

const NAV_ITEMS = [
  { id: 'aprendizaje', label: 'Aprendizaje', icon: <LearningIcon /> },
  { id: 'organigrama', label: 'Organigrama', icon: <FontAwesomeIcon icon={faSitemap} /> },
  { id: 'colaboradores', label: 'Colaboradores', icon: <FontAwesomeIcon icon={faUsers} /> },
  { id: 'serena', label: 'Serena IA', icon: <SerenaIcon /> },
  { id: 'analitica', label: 'Analítica', icon: <AnalyticsIcon /> },
  { id: 'datos', label: 'Datos', icon: <DataIcon /> },
  { id: 'enps', label: 'eNPS', icon: <EnpsIcon /> },
] as const;

export function Sidebar() {
  return (
    <nav className="rail" aria-label="Navegación principal">
      <UbitsLogo />

      <ul className="rail__nav">
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <button type="button" className="rail__item" aria-label={item.label} title={item.label}>
              {item.icon}
            </button>
          </li>
        ))}
      </ul>

      <span className="rail__spacer" />

      <button type="button" className="rail__logout" aria-label="Cerrar sesión">
        <FontAwesomeIcon icon={faRightFromBracket} />
      </button>

      <div className="rail__version">
        <span className="rail__version-name">UBITS</span>
        <span>1.4.0</span>
      </div>
    </nav>
  );
}
