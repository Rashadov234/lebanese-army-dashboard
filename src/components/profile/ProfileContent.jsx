import { GOVERNORATES } from '../../data/places.js';
import { formatDate } from '../../utils/dates.js';
import { formatEndDate, getCounterparts, getNeighbour } from '../../utils/officers.js';
import OfficerBadge from '../shared/OfficerBadge.jsx';
import ProfileTimeline from './ProfileTimeline.jsx';
import './ProfileContent.css';

function describeChildren(count) {
  if (count === 0) return 'no children';
  if (count === 1) return 'one child';
  return `${count} children`;
}

function describeCaza({ caza, governorate }) {
  const governorateName = GOVERNORATES[governorate].name;
  // Beirut and Akkar are both a caza and a governorate.
  return caza === governorateName ? caza : `${caza}, ${governorateName}`;
}

export default function ProfileContent({ officer, onShowOfficer }) {
  const isServing = !officer.endDate;

  return (
    <div className="profile">
      <div className="profile__identity">
        <OfficerBadge officer={officer} className="profile__badge" />
        <div>
          <h3 className="profile__name" id="profile-name">
            {officer.name}{' '}
            <span className="profile__name-arabic" lang="ar" dir="rtl">
              {officer.nameArabic}
            </span>
          </h3>
          <p>
            {officer.rank} · {officer.postLabel}
          </p>
        </div>
      </div>

      <div className="profile__figures">
        <Figure
          value={`${officer.yearsServedLabel} years`}
          label={isServing ? 'so far, still serving' : 'in the post'}
        />
        <Figure value={formatDate(officer.startDate)} label="took the post" />
        <Figure
          value={formatEndDate(officer)}
          label={isServing ? 'no end date' : 'left the post'}
        />
      </div>

      <ProfileTimeline officer={officer} />

      <dl className="profile__details">
        <dt>Born</dt>
        <dd>
          {officer.birthYear}, {officer.town} <span lang="ar">{officer.townArabic}</span>
        </dd>
        <dt>Caza</dt>
        <dd>{describeCaza(officer)}</dd>
        {officer.registeredIn && (
          <>
            <dt>Registered</dt>
            <dd>{officer.registeredIn}</dd>
          </>
        )}
        <dt>Languages</dt>
        <dd>{officer.languages.join(', ')}</dd>
        {officer.degrees && (
          <>
            <dt>Degrees</dt>
            <dd>{officer.degrees}</dd>
          </>
        )}
        <dt>Family</dt>
        <dd>Married, {describeChildren(officer.children)}</dd>
      </dl>

      <Counterparts officer={officer} onShowOfficer={onShowOfficer} />

      <div className="profile__row profile__row--footer">
        <a href={`https://www.lebarmy.gov.lb/en/content/${officer.armyPage}`}>
          Photo and record on the army's site ↗
        </a>
        <span className="profile__row">
          <StepButton officer={officer} step={-1} onShowOfficer={onShowOfficer}>
            Previous
          </StepButton>
          <StepButton officer={officer} step={1} onShowOfficer={onShowOfficer}>
            Next officer
          </StepButton>
        </span>
      </div>
    </div>
  );
}

function Figure({ value, label }) {
  return (
    <div className="profile__figure">
      <b className="profile__figure-value">{value}</b>
      {label}
    </div>
  );
}

/** Links to the officers who held the other post at the same time. */
function Counterparts({ officer, onShowOfficer }) {
  const counterparts = getCounterparts(officer);

  return (
    <div className="profile__row">
      <span>{officer.post === 'commander' ? 'His chiefs of staff:' : 'Served under:'}</span>
      {counterparts.map((other) => (
        <button
          key={other.id}
          type="button"
          className="pill"
          onClick={() => onShowOfficer(other)}
        >
          {/* Toufic Salem briefly held both posts. */}
          {other.name === officer.name ? 'Himself' : other.name}
        </button>
      ))}
      {counterparts.length === 0 && <b>no overlapping entry</b>}
    </div>
  );
}

/** Goes to the previous (-1) or next (1) officer. ProfileDialog finds it by data-step. */
function StepButton({ officer, step, onShowOfficer, children }) {
  const neighbour = getNeighbour(officer, step);

  return (
    <button
      type="button"
      className={`pill ${step === 1 ? 'pill--primary' : ''}`}
      data-step={step}
      disabled={!neighbour}
      onClick={() => onShowOfficer(neighbour)}
    >
      {children}
    </button>
  );
}
