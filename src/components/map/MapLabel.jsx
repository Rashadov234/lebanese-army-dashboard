import { buttonProps } from '../../utils/buttonProps.js';
import { getLabelBox } from './mapLayout.js';
import './MapLabel.css';

/** White box with a place name and its number of officers. */
export default function MapLabel({
  text,
  governorate,
  position,
  mapSize,
  highlighted,
  onClick,
}) {
  const { x, y, width } = getLabelBox(text, position, mapSize);

  return (
    <g
      className={`map-label ${highlighted ? 'map-label--highlighted' : ''}`}
      tabIndex={0}
      {...buttonProps(onClick)}
    >
      <rect
        x={x - width / 2}
        y={y - 15}
        width={width}
        height={30}
        rx={8}
        style={{ stroke: `var(--region-${governorate})` }}
      />
      <text x={x} y={y + 5}>
        {text}
      </text>
    </g>
  );
}
