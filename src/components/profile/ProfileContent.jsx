import { GOVERNORATES } from '../../data/places.js';
import { t } from '../../i18n.js';
import { formatDate } from '../../utils/dates.js';
import { SOURCE, formatEndDate, getCounterparts, getNeighbour } from '../../utils/officers.js';
import OfficerBadge from '../shared/OfficerBadge.jsx';
import ProfileTimeline from './ProfileTimeline.jsx';
import './ProfileContent.css';

function describeCaza({ cazaLabel, governorate }) {
  const governorateName = GOVERNORATES[governorate].name;
  const comma = t('comma');
  // Beirut and Akkar are both a caza and a governorate.
  return cazaLabel === governorateName ? cazaLabel : `${cazaLabel}${comma} ${governorateName}`;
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
            <span className="profile__name-other" lang={officer.otherLang} dir="auto">
              {officer.otherName}
            </span>
          </h3>
          <p>
            {officer.rank} · {officer.postLabel}
          </p>
        </div>
      </div>

      <div className="profile__figures">
        <Figure
          value={t('years', { years: officer.yearsServedLabel })}
          label={isServing ? t('soFarServing') : t('inThePost')}
        />
        <Figure value={formatDate(officer.startDate)} label={t('tookThePost')} />
        <Figure
          value={formatEndDate(officer)}
          label={isServing ? t('noEndDate') : t('leftThePost')}
        />
      </div>

      <ProfileTimeline officer={officer} />

      <dl className="profile__details">
        <dt>{t('born')}</dt>
        <dd>
          {officer.birthYear}
          {t('comma')} {officer.town}{' '}
          <span lang={officer.otherLang}>{officer.otherTown}</span>
        </dd>
        <dt>{t('caza')}</dt>
        <dd>{describeCaza(officer)}</dd>
        {officer.registeredIn && (
          <>
            <dt>{t('registered')}</dt>
            <dd>{officer.registeredIn}</dd>
          </>
        )}
        <dt>{t('languages')}</dt>
        <dd>{officer.languages.join(t('listSeparator'))}</dd>
        {officer.degrees && (
          <>
            <dt>{t('degrees')}</dt>
            <dd>{officer.degrees}</dd>
          </>
        )}
        <dt>{t('family')}</dt>
        <dd>{t('married', { children: t('children', { count: officer.children }) })}</dd>
      </dl>

      <Counterparts officer={officer} onShowOfficer={onShowOfficer} />

      <div className="profile__row profile__row--footer">
        <a href={SOURCE.profileUrlBase + officer.armyPage}>
          {t('armySiteLink')}
        </a>
        <span className="profile__row">
          <StepButton officer={officer} step={-1} onShowOfficer={onShowOfficer}>
            {t('previous')}
          </StepButton>
          <StepButton officer={officer} step={1} onShowOfficer={onShowOfficer}>
            {t('nextOfficer')}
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
      <span>{officer.post === 'commander' ? t('hisChiefs') : t('servedUnder')}</span>
      {counterparts.map((other) => (
        <button
          key={other.id}
          type="button"
          className="pill"
          onClick={() => onShowOfficer(other)}
        >
          {/* Toufic Salem briefly held both posts. */}
          {other.name === officer.name ? t('himself') : other.name}
        </button>
      ))}
      {counterparts.length === 0 && <b>{t('noOverlap')}</b>}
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
