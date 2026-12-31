import { pick } from '../i18n.js';

const DAY_IN_MS = 24 * 60 * 60 * 1000;
const DAYS_PER_YEAR = 365.25;

/** '1958-07-02' becomes 1958.5: the form used to place dates on a time axis. */
export function toDecimalYear(isoDate) {
  const year = Number(isoDate.slice(0, 4));
  const yearStart = Date.UTC(year, 0, 1);
  const nextYearStart = Date.UTC(year + 1, 0, 1);
  return year + (Date.parse(isoDate) - yearStart) / (nextYearStart - yearStart);
}

export function yearsBetween(startIsoDate, endIsoDate) {
  return (Date.parse(endIsoDate) - Date.parse(startIsoDate)) / DAY_IN_MS / DAYS_PER_YEAR;
}

/** '1958-07-02' becomes '2 Jul 1958', or '2 تموز 1958' in Arabic (Lebanese months, Western digits). */
export function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString(pick('en-GB', 'ar-LB-u-nu-latn'), {
    day: 'numeric',
    month: pick('short', 'long'),
    year: 'numeric',
    timeZone: 'UTC',
  });
}
