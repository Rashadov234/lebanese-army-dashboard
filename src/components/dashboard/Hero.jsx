import { CARD_COLORS, PAGE_LINKS } from '../../data/figures.js';
import { t } from '../../i18n.js';
import { SOURCE } from '../../utils/officers.js';
import PageLinkCard from './PageLinkCard.jsx';
import './Hero.css';

export default function Hero({ onNavigate }) {
  return (
    <header className="hero">
      <div className="hero__content">
        <div>
          <h1 className="hero__title">{t('pageTitle')}</h1>
          <div className="hero__sources">
            <a className="pill" href={SOURCE.commandersUrl}>
              {t('sourceCommanders')}
            </a>
            <a className="pill" href={SOURCE.chiefsOfStaffUrl}>
              {t('sourceChiefs')}
            </a>
          </div>
        </div>

        <nav className="hero__pages" id="browse" aria-label={t('browseLabel')}>
          {PAGE_LINKS.map(({ page, title, text }, index) => (
            <PageLinkCard
              key={page}
              title={title}
              text={text}
              color={CARD_COLORS[index]}
              onClick={() => onNavigate(page)}
            />
          ))}
        </nav>
      </div>
    </header>
  );
}
