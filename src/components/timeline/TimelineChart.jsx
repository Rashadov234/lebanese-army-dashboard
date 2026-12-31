import { GOVERNORATES } from '../../data/places.js';
import { FIRST_YEAR, OFFICERS, countBy } from '../../utils/officers.js';
import { t } from '../../i18n.js';
import TimelineRow from './TimelineRow.jsx';
import { DECADES, toPercent } from './timelineScale.js';
import './TimelineChart.css';

/** Governorates that have officers, the most represented first. */
const LEGEND_GOVERNORATES = [...countBy(OFFICERS, (officer) => officer.governorate)]
  .sort(([, countA], [, countB]) => countB - countA)
  .map(([governorate]) => governorate);

export default function TimelineChart({ officers }) {
  return (
    <div className="card">
      <div className="timeline-axis">
        <div className="timeline-axis__years ltr-time">
          {DECADES.map((year) => (
            <span
              key={year}
              // Every second decade is left out on phones.
              className={`timeline-axis__year ${year % 20 === 0 ? '' : 'timeline-axis__year--optional'}`}
              style={{ left: `${toPercent(year - FIRST_YEAR)}%` }}
            >
              {year}
            </span>
          ))}
        </div>
      </div>

      {officers.map((officer, index) => (
        <TimelineRow key={officer.id} officer={officer} index={index} />
      ))}

      <div className="timeline-legend">
        {t('bornIn')}{' '}
        {LEGEND_GOVERNORATES.map((governorate) => (
          <span key={governorate} className="timeline-legend__item">
            <span
              className="timeline-legend__swatch"
              style={{ background: `var(--region-${governorate})` }}
            />
            {GOVERNORATES[governorate].name}
          </span>
        ))}
      </div>
    </div>
  );
}
