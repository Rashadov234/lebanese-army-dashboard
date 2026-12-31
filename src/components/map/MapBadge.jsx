import { GOVERNORATES } from '../../data/places.js';
import { buttonProps } from '../../utils/buttonProps.js';
import './MapBadge.css';

/** An officer on the map. A scale of 0 hides him on his birthplace. */
export default function MapBadge({ officer, position, scale, onOpen }) {
  const isVisible = scale > 0;
  const fill = `var(--region-${officer.governorate})`;

  return (
    <g
      className={`map-badge ${isVisible ? '' : 'map-badge--hidden'}`}
      style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${scale})` }}
      aria-label={`${officer.name} · ${officer.postLabel}`}
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : undefined}
      {...buttonProps((event) => onOpen(officer, event.currentTarget))}
    >
      {/* Invisible, wider than the badge, so it is easy to tap on a phone. */}
      <circle className="map-badge__hit-area" r={26} />
      {officer.post === 'commander' ? (
        <circle className="map-badge__shape" r={18} style={{ fill }} />
      ) : (
        <rect
          className="map-badge__shape"
          x={-17}
          y={-17}
          width={34}
          height={34}
          rx={9}
          style={{ fill }}
        />
      )}
      <text y={5} style={{ fill: GOVERNORATES[officer.governorate].textColor }}>
        {officer.initials}
      </text>
      <title>{`${officer.name} · ${officer.postLabel} · ${officer.town}`}</title>
    </g>
  );
}
