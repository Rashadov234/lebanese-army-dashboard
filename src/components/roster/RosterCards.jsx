import { formatTermYears } from '../../utils/officers.js';
import { useOpenProfile } from '../profile/ProfileContext.js';
import OfficerBadge from '../shared/OfficerBadge.jsx';
import './RosterCards.css';

export default function RosterCards({ ref, officers }) {
  const openProfile = useOpenProfile();

  return (
    <div ref={ref} className="roster-cards">
      {officers.map((officer) => (
        <button
          key={officer.id}
          type="button"
          className="roster-card"
          onClick={(event) => {
            const badge = event.currentTarget.querySelector('.officer-badge');
            openProfile(officer, badge);
          }}
        >
          <OfficerBadge officer={officer} className="roster-card__badge" />
          <b className="roster-card__name">{officer.name}</b>
          <span>{officer.rank}</span>
          <span>{formatTermYears(officer)}</span>
          <span className={`roster-card__post roster-card__post--${officer.post}`}>
            {officer.postLabel}
          </span>
        </button>
      ))}

      {officers.length === 0 && (
        <p className="roster-cards__empty">
          No officer matches. Reset the filters to see all 30.
        </p>
      )}
    </div>
  );
}
