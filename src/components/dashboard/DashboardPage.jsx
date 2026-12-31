import { useRef, useState } from 'react';
import { prefersReducedMotion } from '../../utils/motion.js';
import OriginSection from '../map/OriginSection.jsx';
import Hero from './Hero.jsx';
import KeyFigures from './KeyFigures.jsx';
import StoryFigures from './StoryFigures.jsx';

export default function DashboardPage({ hidden, onNavigate }) {
  // The place shown on the map: {} for all of Lebanon, { governorate },
  // or { governorate, caza }.
  const [place, setPlace] = useState({});
  const mapSection = useRef(null);

  function showOnMap(nextPlace) {
    setPlace(nextPlace);
    mapSection.current.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }

  return (
    <main hidden={hidden}>
      <Hero onNavigate={onNavigate} />
      <KeyFigures />
      <OriginSection ref={mapSection} place={place} onPlaceChange={setPlace} />
      <StoryFigures onNavigate={onNavigate} onShowOnMap={showOnMap} />
    </main>
  );
}
