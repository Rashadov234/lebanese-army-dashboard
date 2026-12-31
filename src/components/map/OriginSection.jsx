import { useState } from 'react';
import { hasText, t } from '../../i18n.js';
import LebanonMap from './LebanonMap.jsx';
import MapBreadcrumb from './MapBreadcrumb.jsx';
import PlaceList from './PlaceList.jsx';
import './OriginSection.css';

/**
 * The note under the map, from mapNotes in the locale: "all" for the whole country,
 * then "caza:<id>" or "governorate:<id>" if there is one for the place shown, else "default".
 */
function getMapNote({ governorate, caza }) {
  if (!governorate) return t('mapNotes.all');
  const key = [`caza:${caza}`, `governorate:${governorate}`]
    .map((name) => `mapNotes.${name}`)
    .find(hasText);
  return t(key ?? 'mapNotes.default');
}

/** The birthplace map and, beside it, the list of places or officers it shows. */
export default function OriginSection({ ref, place, onPlaceChange }) {
  // The area under the pointer: { name, source: 'map' | 'list' } or null.
  // `name` is a governorate id on the full map, and a caza name after that.
  const [hoveredArea, setHoveredArea] = useState(null);

  function changePlace(nextPlace) {
    setHoveredArea(null);
    onPlaceChange(nextPlace);
  }

  return (
    <section ref={ref}>
      <h2>{t('mapTitle')}</h2>
      <p>{t('mapIntro')}</p>

      <div className="origin__columns">
        <div className="card">
          <MapBreadcrumb place={place} onPlaceChange={changePlace} />
          <LebanonMap
            place={place}
            onPlaceChange={changePlace}
            hoveredArea={hoveredArea}
            onAreaHover={setHoveredArea}
          />
          <p className="origin__note">{getMapNote(place)}</p>
        </div>

        <div className="card">
          <PlaceList
            place={place}
            onPlaceChange={changePlace}
            hoveredArea={hoveredArea}
            onAreaHover={setHoveredArea}
          />
        </div>
      </div>
    </section>
  );
}
