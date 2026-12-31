import { t } from '../../i18n.js';
import '../shared/FigureCard.css';
import './PageLinkCard.css';

/** Hero card that opens the timeline or the roster. */
export default function PageLinkCard({ title, text, color, onClick }) {
  return (
    <button
      type="button"
      className="figure-card page-link-card"
      style={{ '--accent': color }}
      onClick={onClick}
    >
      <span>
        <b className="page-link-card__title">{title}</b>
        {text}
      </span>
      <span className="page-link-card__action">{t('openPage')}</span>
    </button>
  );
}
