import { useState } from 'react';
import { RichText } from '../../lib/richText';
import { BellIcon, ClockIcon, UserIcon } from '../ui/LineIcons';
import type { RejectionDetail } from '../../data/candidates';
import './rejection-panel.css';

interface RejectionPanelProps {
  candidateName: string;
  detail: RejectionDetail;
  onClose: () => void;
}

export function RejectionPanel({ candidateName, detail, onClose }: RejectionPanelProps) {
  const [sent, setSent] = useState(false);

  return (
    <>
      <header className="rp__head">
        <div className="rp__head-text">
          <span className="rp__stage">{detail.stage}</span>
          <h4 className="rp__title">{detail.reason}</h4>
          <p className="rp__subject">{candidateName}</p>
        </div>
        <button type="button" className="rp__close" onClick={onClose} aria-label="Cerrar">
          <span aria-hidden="true">×</span>
        </button>
      </header>

      <div className="rp__body">
        <RichText value={detail.feedback} />
      </div>

      <div className="rp__bottom">
        <dl className="rp__facts">
          <div className="rp__fact">
            <dt>
              <UserIcon size={13} className="rp__fact-icon" />
              Rechazado por
            </dt>
            <dd>{detail.by}</dd>
          </div>
          <div className="rp__fact">
            <dt>
              <ClockIcon size={13} className="rp__fact-icon" />
              Fecha de rechazo
            </dt>
            <dd>{detail.when}</dd>
          </div>
          <div className="rp__fact">
            <dt>
              <BellIcon size={13} className="rp__fact-icon" />
              Notificación
            </dt>
            <dd>{detail.notified}</dd>
          </div>
        </dl>

        {/* Only rendered for recoverable outcomes — see the field's comment
            in data/candidates.ts. A plain text button, no icon. */}
        {detail.action && (
          <div className="rp__action">
            <button
              type="button"
              className="rp__action-button"
              disabled={sent}
              onClick={() => setSent(true)}
            >
              {sent ? 'Invitación reenviada' : detail.action.label}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
