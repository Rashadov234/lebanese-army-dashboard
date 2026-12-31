import { CARD_COLORS, KEY_FIGURES } from '../../data/figures.js';
import { t } from '../../i18n.js';
import FigureCard from '../shared/FigureCard.jsx';
import './KeyFigures.css';

export default function KeyFigures() {
  return (
    <section className="key-figures" aria-label={t('keyFigures')}>
      <div className="key-figures__grid">
        {KEY_FIGURES.map((figure, index) => (
          <FigureCard key={figure.label} {...figure} color={CARD_COLORS[index]} />
        ))}
      </div>
    </section>
  );
}
