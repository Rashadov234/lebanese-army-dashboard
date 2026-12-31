import { useState } from 'react';
import { t } from '../../i18n.js';
import LebanonMap from './LebanonMap.jsx';
import MapBreadcrumb from './MapBreadcrumb.jsx';
import PlaceList from './PlaceList.jsx';
import './OriginSection.css';

function getMapNote({ governorate, caza }) {
  if (!governorate) {
    return t.noteAll;
  }
  if (caza === 'Chouf') {
    return t.noteChouf;
  }
  if (governorate === 'beirut') {
    return t.noteBeirut;
  }
  return t.noteDefault;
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
      <h2>{t.mapTitle}</h2>
      <p>{t.mapIntro}</p>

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
