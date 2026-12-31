import { useState } from 'react';
import LebanonMap from './LebanonMap.jsx';
import MapBreadcrumb from './MapBreadcrumb.jsx';
import PlaceList from './PlaceList.jsx';
import './OriginSection.css';

function getMapNote({ governorate, caza }) {
  if (!governorate) {
    return 'The map follows the place of birth the army states in each profile. North Lebanon and Baalbek-Hermel, in grey, have no officer on either roster.';
  }
  if (caza === 'Chouf') {
    return 'Eight officers from eight different towns. All of them were chiefs of staff.';
  }
  if (governorate === 'beirut') {
    return 'Rodolphe Haykal is registered in Aaqtanit, Sidon, but placed here on his birthplace like everyone else. The source names a quarter only for Amin El Erem.';
  }
  return 'Round badges are army commanders and square ones are chiefs of staff.';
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
      <h2>Where the army's leaders came from</h2>
      <p>
        Click a governorate, then a caza, to reach the towns. Click a badge to open the officer's
        profile.
      </p>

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
