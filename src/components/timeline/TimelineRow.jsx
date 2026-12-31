import { useRef } from 'react';
import { FIRST_YEAR, formatTermYears } from '../../utils/officers.js';
import { useOpenProfile } from '../profile/ProfileContext.js';
import { DECADES, toPercent } from './timelineScale.js';
import './TimelineRow.css';

export default function TimelineRow({ officer, index }) {
  const openProfile = useOpenProfile();
  const barRef = useRef(null);

  const start = toPercent(officer.startMoment - FIRST_YEAR);
  const end = toPercent(officer.endMoment - FIRST_YEAR);

  return (
    <button
      type="button"
      className={`timeline-row ${index % 2 === 0 ? 'timeline-row--tinted' : ''}`}
      onClick={() => openProfile(officer, barRef.current)}
    >
      <span className="timeline-row__officer">
        <b className="timeline-row__name">{officer.name}</b>
        {officer.rank} · <span className="timeline-row__term">{formatTermYears(officer)}</span>
      </span>

      <span className="timeline-row__lane ltr-time">
        {DECADES.map((year) => (
          <span
            key={year}
            className="timeline-row__gridline"
            style={{ left: `${toPercent(year - FIRST_YEAR)}%` }}
          />
        ))}
        <span
          ref={barRef}
          className="timeline-row__bar"
          style={{
            left: `${start}%`,
            width: `${end - start}%`,
            background: `var(--region-${officer.governorate})`,
            animationDelay: `${index * 45}ms`,
          }}
        />
        <span className="timeline-row__years" style={{ left: `${end}%` }}>
          {officer.yearsServedLabel}
        </span>
      </span>
    </button>
  );
}
