import { t } from '../../i18n.js';
import { FIRST_YEAR, LAST_MOMENT, OFFICERS, POSTS } from '../../utils/officers.js';
import './ProfileTimeline.css';

const YEARS_SHOWN = LAST_MOMENT - FIRST_YEAR;

function getSegmentStyle({ startMoment, endMoment }) {
  return {
    left: `${((startMoment - FIRST_YEAR) / YEARS_SHOWN) * 100}%`,
    width: `${((endMoment - startMoment) / YEARS_SHOWN) * 100}%`,
  };
}

/** Two strips, commanders above chiefs, with this officer's term coloured in. */
export default function ProfileTimeline({ officer }) {
  const currentColor = `var(--region-${officer.governorate})`;

  return (
    <div className="ltr-time">
      {Object.keys(POSTS).map((post) => (
        <div key={post} className="profile-timeline__strip">
          {OFFICERS.filter((other) => other.post === post).map((other) => {
            const isCurrent = other === officer;
            return (
              <span
                key={other.id}
                className={`profile-timeline__term ${isCurrent ? 'profile-timeline__term--current' : ''}`}
                title={other.name}
                style={{
                  ...getSegmentStyle(other),
                  background: isCurrent ? currentColor : undefined,
                }}
              />
            );
          })}
        </div>
      ))}
      <div className="profile-timeline__axis">
        <span>1945</span>
        <span>{t('profileAxis')}</span>
        <span>2026</span>
      </div>
    </div>
  );
}
