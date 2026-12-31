import { OFFICER_RECORDS } from '../data/officers.js';
import { CAZAS, cazaLabel } from '../data/places.js';
import { LANG, pick, t } from '../i18n.js';
import { formatDate, toDecimalYear, yearsBetween } from './dates.js';

/** Time served by officers still in post is counted up to this date. */
const COUNTED_UNTIL = '2026-12-01';

export const FIRST_YEAR = 1945;
export const LAST_MOMENT = toDecimalYear(COUNTED_UNTIL);

export const POSTS = {
  commander: {
    label: pick('Army commander', 'قائد الجيش'),
    plural: pick('Army commanders', 'قادة الجيش'),
  },
  chief: {
    label: pick('Chief of staff', 'رئيس الأركان'),
    plural: pick('Chiefs of staff', 'رؤساء الأركان'),
  },
};

const ARABIC_RANKS = {
  General: 'عماد',
  'Major General': 'لواء',
  'Major General P.S.C': 'لواء ركن',
  'Brigadier General': 'عميد',
};

const ARABIC_LANGUAGES = {
  English: 'الإنكليزية',
  French: 'الفرنسية',
  German: 'الألمانية',
  Italian: 'الإيطالية',
  Spanish: 'الإسبانية',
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

/**
 * First letters of the first and last Arabic words, leaving out the article "ال".
 * A zero-width non-joiner keeps the two letters from joining into one shape.
 */
function getArabicInitials(name) {
  const words = name.split(' ');
  const last = words.at(-1).replace(/^ال/, '');
  return `${words[0][0]}\u200c${last[0]}`;
}

/**
 * The published records plus everything the page works out from them.
 * name, town, rank, languages, degrees and registeredIn are in the page's language;
 * otherName and otherTown are in the other language, with otherLang for their lang attribute.
 * nameEnglish and townEnglish keep the original spelling, for searching.
 */
export const OFFICERS = OFFICER_RECORDS.map((record) => {
  const lastDate = record.endDate ?? COUNTED_UNTIL;
  const yearsServed = yearsBetween(record.startDate, lastDate);
  const inArabic = LANG === 'ar';

  return {
    ...record,
    name: inArabic ? record.nameArabic : record.name,
    nameEnglish: record.name,
    otherName: inArabic ? record.name : record.nameArabic,
    town: inArabic ? record.townArabic : record.town,
    townEnglish: record.town,
    otherTown: inArabic ? record.town : record.townArabic,
    otherLang: inArabic ? 'en' : 'ar',
    rank: inArabic ? ARABIC_RANKS[record.rank] : record.rank,
    rankEnglish: record.rank,
    languages: inArabic
      ? record.languages.map((language) => ARABIC_LANGUAGES[language])
      : record.languages,
    degrees: inArabic ? record.degreesArabic : record.degrees,
    registeredIn: inArabic ? record.registeredInArabic : record.registeredIn,
    cazaLabel: cazaLabel(record.caza),
    governorate: governorateByCaza[record.caza],
    initials: inArabic ? getArabicInitials(record.nameArabic) : getInitials(record.name),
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
  return t.termYears(startDate.slice(0, 4), endDate?.slice(0, 4));
}

export function formatEndDate({ endDate }) {
  return endDate ? formatDate(endDate) : t.servingCapital;
}

export function countBy(officers, getKey) {
  const counts = new Map();
  officers.forEach((officer) => {
    const key = getKey(officer);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });
  return counts;
}
