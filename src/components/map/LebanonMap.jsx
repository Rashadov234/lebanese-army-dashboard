import { useMemo } from 'react';
import { CAZAS, GOVERNORATES, cazaLabel } from '../../data/places.js';
import useElementWidth from '../../hooks/useElementWidth.js';
import { t } from '../../i18n.js';
import { OFFICERS, countBy } from '../../utils/officers.js';
import { useOpenProfile } from '../profile/ProfileContext.js';
import MapBadge from './MapBadge.jsx';
import MapLabel from './MapLabel.jsx';
import {
  GOVERNORATE_LABEL_POSITIONS,
  getBadgeScale,
  getCazaLabelPosition,
  getMapSize,
  getMapView,
  getTownNameY,
  isInPlace,
  isNarrow,
  placeBadges,
  toPixels,
} from './mapLayout.js';
import './LebanonMap.css';

const officersByGovernorate = countBy(OFFICERS, (officer) => officer.governorate);
const officersByCaza = countBy(OFFICERS, (officer) => officer.caza);

/** Labels are shown for governorates on the full map, then for cazas. */
function getLabels(place, view, width) {
  if (place.caza) return [];

  if (!place.governorate) {
    return Object.entries(GOVERNORATE_LABEL_POSITIONS).map(([governorate, position]) => {
      const shortenName = isNarrow(width) && governorate === 'south-lebanon';
      const name = shortenName ? t.southShort : GOVERNORATES[governorate].name;
      return {
        area: governorate,
        text: `${name} ${officersByGovernorate.get(governorate)}`,
        governorate,
        position: toPixels(position, view),
        opens: { governorate },
      };
    });
  }

  const { governorate } = place;
  const cazasWithOfficers = CAZAS.filter(
    (caza) => caza.governorate === governorate && officersByCaza.has(caza.name),
  );
  if (cazasWithOfficers.length === 1) return [];

  return cazasWithOfficers.map(({ name }) => ({
    area: name,
    text: `${cazaLabel(name)} ${officersByCaza.get(name)}`,
    governorate,
    position: getCazaLabelPosition(name, view),
    opens: { governorate, caza: name },
  }));
}

export default function LebanonMap({ place, onPlaceChange, hoveredArea, onAreaHover }) {
  const openProfile = useOpenProfile();
  const [svgRef, width] = useElementWidth();

  const { size, view, badgePositions } = useMemo(() => {
    const size = getMapSize(width);
    const view = getMapView(place, size);
    // The full map shows counts only; badges appear inside a governorate.
    const visibleOfficers = place.governorate
      ? OFFICERS.filter((officer) => isInPlace(officer, place))
      : [];
    return { size, view, badgePositions: placeBadges(visibleOfficers, place, view, size) };
  }, [place, width]);

  /** The first click opens the governorate, the next one the caza. */
  function openArea({ name, governorate }) {
    const isGovernorateOpen = place.governorate === governorate;
    const opensCaza = isGovernorateOpen && officersByCaza.has(name);
    onPlaceChange(opensCaza ? { governorate, caza: name } : { governorate });
  }

  function isHighlighted({ name, governorate }) {
    if (!hoveredArea) return false;
    if (!place.governorate) return hoveredArea.name === governorate;
    return place.governorate === governorate && hoveredArea.name === name;
  }

  function renderCaza(caza) {
    const officerCount = officersByGovernorate.get(caza.governorate) ?? 0;
    const governorateName = GOVERNORATES[caza.governorate].name;
    const isInsidePlace = isInPlace({ governorate: caza.governorate, caza: caza.name }, place);

    const classNames = ['lebanon-map__caza'];
    if (officerCount) classNames.push('lebanon-map__caza--clickable');
    if (!isInsidePlace) classNames.push('lebanon-map__caza--faded');
    if (isHighlighted(caza)) classNames.push('lebanon-map__caza--highlighted');

    const pointerHandlers = officerCount && {
      onClick: () => openArea(caza),
      onMouseEnter: () =>
        onAreaHover({
          name: place.governorate ? caza.name : caza.governorate,
          source: 'map',
        }),
      onMouseLeave: () => onAreaHover(null),
    };

    return (
      <polygon
        key={caza.name}
        className={classNames.join(' ')}
        points={caza.outline}
        style={{ fill: `var(--region-${officerCount ? caza.governorate : 'none'})` }}
        {...pointerHandlers}
      >
        <title>{`${governorateName}: ${t.areaOfficers(officerCount)}`}</title>
      </polygon>
    );
  }

  const badgeScale = getBadgeScale(place, width);

  return (
    <svg
      ref={svgRef}
      className="lebanon-map"
      role="group"
      aria-label={t.mapLabel}
      viewBox={`0 0 ${size.width} ${size.height}`}
      style={{ height: size.height }}
    >
      {/* Nothing can be placed until the width has been measured. */}
      {width > 0 && (
        <>
          <g
            className="lebanon-map__areas"
            style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
          >
            {CAZAS.map(renderCaza)}
          </g>

          {getLabels(place, view, width).map((label) => (
            <MapLabel
              key={label.area}
              text={label.text}
              governorate={label.governorate}
              position={label.position}
              mapSize={size}
              highlighted={hoveredArea?.source === 'map' && hoveredArea.name === label.area}
              onClick={() => onPlaceChange(label.opens)}
            />
          ))}

          {place.caza &&
            OFFICERS.filter((officer) => badgePositions[officer.id]).map((officer) => (
              <text
                key={officer.id}
                className="lebanon-map__town"
                x={badgePositions[officer.id].x}
                y={getTownNameY(badgePositions[officer.id].y, place, width)}
              >
                {officer.town.replace(', Beirut', '')}
              </text>
            ))}

          {/* Every badge stays in the drawing, so it can grow out of its town. */}
          {OFFICERS.map((officer) => {
            const position = badgePositions[officer.id];
            return (
              <MapBadge
                key={officer.id}
                officer={officer}
                position={position ?? toPixels(officer.mapPosition, view)}
                scale={position ? badgeScale : 0}
                onOpen={openProfile}
              />
            );
          })}
        </>
      )}
    </svg>
  );
}
