import { GOVERNORATES, cazaLabel } from '../../data/places.js';
import { t } from '../../i18n.js';
import {
  LONGEST_TERM,
  NEWEST_FIRST,
  OFFICERS,
  countBy,
} from '../../utils/officers.js';
import { useOpenProfile } from '../profile/ProfileContext.js';
import PlaceListRow from './PlaceListRow.jsx';
import { isInPlace } from './mapLayout.js';
import './PlaceList.css';

/**
 * Lists what the map shows: governorates, then cazas, then officers.
 * A governorate whose officers all come from one caza goes straight to officers.
 */
export default function PlaceList({ place, onPlaceChange, hoveredArea, onAreaHover }) {
  const { governorate, caza } = place;
  const officersHere = OFFICERS.filter((officer) => isInPlace(officer, place));
  const cazaCount = countBy(officersHere, (officer) => officer.caza).size;
  const showsOfficers = Boolean(caza) || (Boolean(governorate) && cazaCount === 1);

  if (showsOfficers) return <OfficerRows place={place} />;

  return (
    <AreaRows
      governorate={governorate}
      officers={officersHere}
      onPlaceChange={onPlaceChange}
      hoveredArea={hoveredArea}
      onAreaHover={onAreaHover}
    />
  );
}

function OfficerRows({ place }) {
  const openProfile = useOpenProfile();
  const title = place.caza ? cazaLabel(place.caza) : GOVERNORATES[place.governorate].name;

  return (
    <>
      <h3 className="place-list__title">{title}</h3>
      <small>{t('officersHere')}</small>
      <div className="place-list__rows">
        {NEWEST_FIRST.filter((officer) => isInPlace(officer, place)).map((officer) => (
          <PlaceListRow
            key={officer.id}
            title={officer.name}
            value={t('yearsShort', { years: officer.yearsServedLabel })}
            note={officer.town}
            valueNote={officer.postLabel}
            governorate={officer.governorate}
            barPercent={(officer.yearsServed / LONGEST_TERM) * 100}
            onClick={(event) => openProfile(officer, event.currentTarget)}
          />
        ))}
      </div>
    </>
  );
}

function AreaRows({ governorate, officers, onPlaceChange, hoveredArea, onAreaHover }) {
  const listsCazas = Boolean(governorate);
  const counts = countBy(officers, (officer) =>
    listsCazas ? officer.caza : officer.governorate,
  );
  const areas = [...counts].sort(([, countA], [, countB]) => countB - countA);
  const highestCount = areas[0][1];

  function describePosts(area) {
    const commanders = officers.filter(
      (officer) =>
        officer.post === 'commander' &&
        (listsCazas ? officer.caza : officer.governorate) === area,
    ).length;
    const chiefs = counts.get(area) - commanders;
    return t('postsBreakdown', {
      commanders: t('commanderCount', { count: commanders }),
      chiefs: t('chiefCount', { count: chiefs }),
    });
  }

  return (
    <>
      <h3 className="place-list__title">
        {listsCazas ? t('cazasOf', { governorate: GOVERNORATES[governorate].name }) : t('governorates')}
      </h3>
      <small>{t(listsCazas ? 'officersFromEachCaza' : 'officersFromEachGovernorate')}</small>
      <div className="place-list__rows">
        {areas.map(([area, count]) => (
          <PlaceListRow
            key={area}
            title={listsCazas ? cazaLabel(area) : GOVERNORATES[area].name}
            value={count}
            note={describePosts(area)}
            valueNote={`${Math.round((count / OFFICERS.length) * 100)}%`}
            governorate={listsCazas ? governorate : area}
            barPercent={(count / highestCount) * 100}
            highlighted={hoveredArea?.name === area}
            onClick={() =>
              onPlaceChange(listsCazas ? { governorate, caza: area } : { governorate: area })
            }
            onMouseEnter={() => onAreaHover({ name: area, source: 'list' })}
            onMouseLeave={() => onAreaHover(null)}
          />
        ))}
      </div>
    </>
  );
}
