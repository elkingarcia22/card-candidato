import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCoins } from '@fortawesome/free-solid-svg-icons';
import { ClockIcon, SlidersIcon } from '../ui/LineIcons';

interface CreditsPanelProps {
  label: string;
  amount: string;
}

export function CreditsPanel({ label, amount }: CreditsPanelProps) {
  return (
    <div className="credits">
      <span className="credits__badge" aria-hidden="true">
        <FontAwesomeIcon icon={faCoins} />
      </span>

      <div className="credits__meta">
        <span className="credits__label">{label}</span>
        <span className="credits__amount">
          <span className="credits__value">{amount}</span>
          <span className="credits__unit">créd.</span>
        </span>
      </div>

      <button type="button" className="ghost-button">
        <ClockIcon className="ghost-button__icon" />
        Histórico
      </button>

      <button type="button" className="ghost-button">
        <SlidersIcon className="ghost-button__icon" />
        Asignar
      </button>
    </div>
  );
}
