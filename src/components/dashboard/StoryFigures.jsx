import { CARD_COLORS, STORY_FIGURES } from '../../data/figures.js';
import { t } from '../../i18n.js';
import { findOfficer } from '../../utils/officers.js';
import { useOpenProfile } from '../profile/ProfileContext.js';
import FigureCard from '../shared/FigureCard.jsx';
import './StoryFigures.css';

export default function StoryFigures({ onNavigate, onShowOnMap }) {
  const openProfile = useOpenProfile();

  function handleClick({ officerId, place, page }, cardElement) {
    if (officerId) openProfile(findOfficer(officerId), cardElement);
    else if (place) onShowOnMap(place);
    else onNavigate(page);
  }

  return (
    <section>
      <h2>{t('storyTitle')}</h2>
      <div className="story-figures__grid">
        {STORY_FIGURES.map(({ opens, ...figure }, index) => (
          <FigureCard
            key={figure.label}
            {...figure}
            color={CARD_COLORS[index]}
            onClick={(event) => handleClick(opens, event.currentTarget)}
          />
        ))}
      </div>
    </section>
  );
}
