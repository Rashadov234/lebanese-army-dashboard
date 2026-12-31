import { TABLES, indexBy, setting } from '../data/db.js';
import { CAZAS, cazaLabel } from '../data/places.js';
import { LANG, OTHER_LANG, localize, localizeOther, t } from '../i18n.js';
import { formatDate, toDecimalYear, yearsBetween } from './dates.js';

/** Official list pages and the base of each profile address, from the settings table. */
export const SOURCE = {
  commandersUrl: setting('commanders_url'),
  chiefsOfStaffUrl: setting('chiefs_of_staff_url'),
  profileUrlBase: setting('profile_url_base'),
};

/** Time served by officers still in post is counted up to this date. */
const COUNTED_UNTIL = setting('counted_until');

const officerRows = [...TABLES.officers].sort((a, b) => (a.start_date < b.start_date ? -1 : 1));

export const FIRST_YEAR = Number(officerRows[0].start_date.slice(0, 4));
export const LAST_MOMENT = toDecimalYear(COUNTED_UNTIL);

/** The two posts, from the posts table: { commander: { label, plural }, chief: {…} }. */
export const POSTS = Object.fromEntries(
  TABLES.posts.map((row) => [
    row.id,
    { label: localize(row, 'label'), plural: localize(row, 'plural') },
  ]),
);

/** Shorter overlaps, in years (about a week), are only handover days. */
const MIN_SHARED_YEARS = 0.02;

const ranks = indexBy(TABLES.ranks);
const languages = indexBy(TABLES.languages);
const cazaRows = indexBy(TABLES.cazas);
const governorateRows = indexBy(TABLES.governorates);
const governorateByCaza = Object.fromEntries(CAZAS.map((caza) => [caza.id, caza.governorate]));

/** Each officer's language ids, in the order of officer_languages.sort_order. */
const languageIdsByOfficer = Object.groupBy(
  [...TABLES.officerLanguages].sort((a, b) => a.sort_order - b.sort_order),
  (row) => row.officer_id,
);

/**
 * First letters of the first and last words. In Arabic the last word loses the
 * article (the arabic_initials_ignore_prefix setting), and a zero-width non-joiner
 * keeps the two letters from joining into one shape.
 */
function getInitials(name) {
  const words = name.split(' ');
  if (LANG !== 'ar') return (words[0][0] + words.at(-1)[0]).toUpperCase();
  const prefix = setting('arabic_initials_ignore_prefix');
  const last = words.at(-1).startsWith(prefix) ? words.at(-1).slice(prefix.length) : words.at(-1);
  return `${words[0][0]}\u200c${last[0]}`;
}

/**
 * Officer rows joined with their rank, caza, governorate and languages, plus
 * everything the page works out from them. Text is in the page's language;
 * otherName and otherTown are in the other one (otherLang), and searchText
 * holds both languages, for the roster search.
 */
export const OFFICERS = officerRows.map((row) => {
  const lastDate = row.end_date ?? COUNTED_UNTIL;
  const yearsServed = yearsBetween(row.start_date, lastDate);
  const name = localize(row, 'name');
  const governorate = governorateByCaza[row.caza_id];
  const rank = ranks[row.rank_id];

  return {
    id: row.id,
    post: row.post_id,
    caza: row.caza_id,
    governorate,
    name,
    otherName: localizeOther(row, 'name'),
    town: localize(row, 'town'),
    otherTown: localizeOther(row, 'town'),
    otherLang: OTHER_LANG,
    rank: localize(rank, 'name'),
    languages: (languageIdsByOfficer[row.id] ?? []).map((link) =>
      localize(languages[link.language_id], 'name'),
    ),
    degrees: localize(row, 'degrees'),
    registeredIn: localize(row, 'registered_in'),
    birthYear: row.birth_year,
    children: row.children,
    startDate: row.start_date,
    endDate: row.end_date,
    mapPosition: { x: row.map_x, y: row.map_y },
    armyPage: row.army_page,
    cazaLabel: cazaLabel(row.caza_id),
    searchText: [
      row.name_en,
      row.name_ar,
      row.town_en,
      row.town_ar,
      rank.name_en,
      rank.name_ar,
      cazaRows[row.caza_id].name_en,
      cazaRows[row.caza_id].name_ar,
      governorateRows[governorate].name_en,
      governorateRows[governorate].name_ar,
    ].join(' '),
    initials: getInitials(name),
    postLabel: POSTS[row.post_id].label,
    startMoment: toDecimalYear(row.start_date),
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
