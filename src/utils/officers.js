import { OFFICER_RECORDS } from '../data/officers.js';
import { CAZAS } from '../data/places.js';
import { formatDate, toDecimalYear, yearsBetween } from './dates.js';

/** Time served by officers still in post is counted up to this date. */
const COUNTED_UNTIL = '2026-12-01';

export const FIRST_YEAR = 1945;
export const LAST_MOMENT = toDecimalYear(COUNTED_UNTIL);

export const POSTS = {
  commander: { label: 'Army commander', plural: 'Army commanders' },
  chief: { label: 'Chief of staff', plural: 'Chiefs of staff' },
};

/** Shorter overlaps, in years (about a week), are only handover days. */
const MIN_SHARED_YEARS = 0.02;

const governorateByCaza = Object.fromEntries(
  CAZAS.map((caza) => [caza.name, caza.governorate]),
);

function getInitials(name) {
  const words = name.split(' ');
  return (words[0][0] + words.at(-1)[0]).toUpperCase();
}

/** The published records plus everything the page works out from them. */
export const OFFICERS = OFFICER_RECORDS.map((record) => {
  const lastDate = record.endDate ?? COUNTED_UNTIL;
  const yearsServed = yearsBetween(record.startDate, lastDate);

  return {
    ...record,
    governorate: governorateByCaza[record.caza],
    initials: getInitials(record.name),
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
  const startYear = startDate.slice(0, 4);
  return endDate ? `${startYear}–${endDate.slice(0, 4)}` : `${startYear} → serving`;
}

export function formatEndDate({ endDate }) {
  return endDate ? formatDate(endDate) : 'Serving';
}

export function countBy(officers, getKey) {
  const counts = new Map();
  officers.forEach((officer) => {
    const key = getKey(officer);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });
  return counts;
}

export function pluralize(count, singular, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}
