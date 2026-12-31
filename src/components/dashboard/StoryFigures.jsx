import { STORY_FIGURES } from '../../data/figures.js';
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
        {STORY_FIGURES.map(({ id, opens, ...figure }) => (
          <FigureCard
            key={id}
            {...figure}
            onClick={(event) => handleClick(opens, event.currentTarget)}
          />
        ))}
      </div>
    </section>
  );
}
