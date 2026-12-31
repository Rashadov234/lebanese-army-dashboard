import { t } from '../../i18n.js';
import './SubPage.css';

/** A page opened from the dashboard, with the button that leads back to it. */
export default function SubPage({ hidden, onBack, children }) {
  return (
    <section className="sub-page" hidden={hidden}>
      <div className="sub-page__back">
        <button type="button" className="pill" onClick={onBack}>
          {t('backToDashboard')}
        </button>
      </div>
      {children}
    </section>
  );
}
