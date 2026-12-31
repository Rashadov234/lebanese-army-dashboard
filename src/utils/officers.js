import OFFICER_DATA from '../data/officers.json';
import { CAZAS, cazaLabel } from '../data/places.js';
import PLACES from '../data/places.json';
import TERMS from '../data/terms.json';
import { OTHER_LANG, localize, localizeOther, t } from '../i18n.js';
import { formatDate, toDecimalYear, yearsBetween } from './dates.js';

/** Where the records come from: official list pages and the base of each profile address. */
export const SOURCE = OFFICER_DATA.source;

/** Time served by officers still in post is counted up to this date. */
const COUNTED_UNTIL = OFFICER_DATA.countedUntil;

export const FIRST_YEAR = Number(OFFICER_DATA.officers[0].startDate.slice(0, 4));
export const LAST_MOMENT = toDecimalYear(COUNTED_UNTIL);

/** The two posts, from terms.json: { commander: { label, plural }, chief: {…} }. */
export const POSTS = Object.fromEntries(
  Object.entries(TERMS.posts).map(([post, { label, plural }]) => [
    post,
    { label: localize(label), plural: localize(plural) },
  ]),
);

/** Shorter overlaps, in years (about a week), are only handover days. */
const MIN_SHARED_YEARS = 0.02;

const governorateByCaza = Object.fromEntries(CAZAS.map((caza) => [caza.id, caza.governorate]));

/**
 * First letters of the first and last words. The last word loses the locale's
 * initialsIgnorePrefix (the Arabic article), and a zero-width non-joiner keeps
 * Arabic letters from joining into one shape.
 */
function getInitials(name) {
  const words = name.split(' ');
  const last = words.at(-1).replace(new RegExp(`^${t('initialsIgnorePrefix')}`), '');
  return `${words[0][0]}\u200c${last[0]}`.toUpperCase();
}

/**
 * The records of officers.json plus everything the page works out from them.
 * Text fields are in the page's language; otherName and otherTown are in the
 * other one (otherLang), and searchText holds both, for the roster search.
 */
export const OFFICERS = OFFICER_DATA.officers.map((record) => {
  const lastDate = record.endDate ?? COUNTED_UNTIL;
  const yearsServed = yearsBetween(record.startDate, lastDate);
  const name = localize(record.name);
  const governorate = governorateByCaza[record.caza];

  return {
    ...record,
    name,
    otherName: localizeOther(record.name),
    town: localize(record.town),
    otherTown: localizeOther(record.town),
    otherLang: OTHER_LANG,
    rank: localize(TERMS.ranks[record.rank]),
    languages: record.languages.map((language) => localize(TERMS.languages[language])),
    degrees: localize(record.degrees),
    registeredIn: localize(record.registeredIn),
    cazaLabel: cazaLabel(record.caza),
    governorate,
    searchText: [
      ...Object.values(record.name),
      ...Object.values(record.town),
      ...Object.values(TERMS.ranks[record.rank]),
      ...Object.values(PLACES.cazas.find((caza) => caza.id === record.caza).name),
      ...Object.values(PLACES.governorates[governorate].name),
    ].join(' '),
    initials: getInitials(name),
    postLabel: POSTS[record.post].label,
    startMoment: toDecimalYear(record.startDate),
    endMoment: toDecimalYear(lastDate),
    yearsServed,
    yearsServedLabel: String(Math.round(yearsServed * 10) / 10),
  };
});

export const NEWEST_FIRST = [...OFFICERS].reverse();

export const LONGEST_TERM = Math.max(...OFFICERS.map((officer) => officer.yearsServed));

export function findOfficer(id) {
  return OFFICERS.find((officer) => officer.id === id);
}

/** The officer listed `step` places after this one, or undefined at the ends. */
export function getNeighbour(officer, step) {
  return OFFICERS[OFFICERS.indexOf(officer) + step];
}

/** Officers who held the other post during part of this officer's term. */
export function getCounterparts(officer) {
  return OFFICERS.filter((other) => {
    if (other.post === officer.post) return false;
    const sharedStart = Math.max(other.startMoment, officer.startMoment);
    const sharedEnd = Math.min(other.endMoment, officer.endMoment);
    return sharedEnd - sharedStart > MIN_SHARED_YEARS;
  });
}

/** '1958–1959', or '2025 → serving'. */
export function formatTermYears({ startDate, endDate }) {
  const start = startDate.slice(0, 4);
  return endDate ? t('termYears', { start, end: endDate.slice(0, 4) }) : t('termServing', { start });
}

export function formatEndDate({ endDate }) {
  return endDate ? formatDate(endDate) : t('serving');
}

export function countBy(officers, getKey) {
  const counts = new Map();
  officers.forEach((officer) => {
    const key = getKey(officer);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });
  return counts;
}
