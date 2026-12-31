import { t } from '../i18n.js';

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

/**
 * '1958-07-02' becomes '2 Jul 1958', or '2 تموز 1958' in Arabic.
 * The locale and month style are the dateLocale and dateMonth rows of the translations table.
 */
export function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString(t('dateLocale'), {
    day: 'numeric',
    month: t('dateMonth'),
    year: 'numeric',
    timeZone: 'UTC',
  });
}
