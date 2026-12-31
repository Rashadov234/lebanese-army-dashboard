import { GOVERNORATES } from '../../data/places.js';
import './OfficerBadge.css';

/** Initials on the governorate's colour: round for commanders, square for chiefs. */
export default function OfficerBadge({ officer, className = '' }) {
  return (
    <span
      className={`officer-badge officer-badge--${officer.post} ${className}`}
      style={{
        background: `var(--region-${officer.governorate})`,
        color: GOVERNORATES[officer.governorate].textColor,
      }}
    >
      {officer.initials}
    </span>
  );
}
