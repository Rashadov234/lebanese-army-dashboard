import { GOVERNORATES } from '../../data/places.js';
import { t } from '../../i18n.js';
import { OFFICERS, countBy, formatEndDate } from '../../utils/officers.js';
import { formatDate } from '../../utils/dates.js';

/** Searching, filtering and sorting of the roster. */

export const EMPTY_FILTERS = { search: '', post: '', caza: '', decade: '' };
export const DEFAULT_SORT = { column: 'startDate', direction: -1 };

/**
 * Table columns, in order.
 * - sortValue: what the column is sorted by
 * - format:    the text shown in the cell
 */
export const COLUMNS = [
  { key: 'name', label: t.columns.name, sortValue: (o) => o.name, format: (o) => o.name },
  { key: 'rank', label: t.columns.rank, sortValue: (o) => o.rank, format: (o) => o.rank },
  { key: 'post', label: t.columns.post, sortValue: (o) => o.postLabel, format: (o) => o.postLabel },
  {
    key: 'startDate',
    label: t.columns.startDate,
    isNumeric: true,
    sortValue: (o) => o.startDate,
    format: (o) => formatDate(o.startDate),
  },
  {
    key: 'endDate',
    label: t.columns.endDate,
    isNumeric: true,
    // Officers still serving sort after every date.
    sortValue: (o) => o.endDate ?? '9999',
    format: formatEndDate,
  },
  {
    key: 'yearsServed',
    label: t.columns.yearsServed,
    isNumeric: true,
    sortValue: (o) => o.yearsServed,
    format: (o) => o.yearsServedLabel,
  },
  { key: 'town', label: t.columns.town, sortValue: (o) => o.town, format: (o) => o.town },
  { key: 'caza', label: t.columns.caza, sortValue: (o) => o.cazaLabel, format: (o) => o.cazaLabel },
];

/** '1958-10-09' becomes '1950'. */
function getDecade(officer) {
  return `${officer.startDate.slice(0, 3)}0`;
}

/** [value, count] pairs become { value, label, count } menu choices. */
function toOptions(counts, getLabel) {
  return [...counts].map(([value, count]) => ({ value, label: getLabel(value), count }));
}

/** Choices of each filter menu, with their number of officers. */
export const FILTER_OPTIONS = {
  post: toOptions(countBy(OFFICERS, (officer) => officer.postLabel), (label) => label),
  caza: toOptions(countBy(OFFICERS, (officer) => officer.caza), (caza) =>
    OFFICERS.find((officer) => officer.caza === caza).cazaLabel,
  ).sort((a, b) => b.count - a.count),
  decade: toOptions(countBy(OFFICERS, getDecade), t.decade).sort((a, b) =>
    a.value < b.value ? -1 : 1,
  ),
};

function matchesSearch(officer, search) {
  const searchableText = [
    officer.nameEnglish,
    officer.nameArabic,
    officer.rank,
    officer.rankEnglish,
    officer.townEnglish,
    officer.townArabic,
    officer.caza,
    officer.cazaLabel,
    GOVERNORATES[officer.governorate].name,
  ].join(' ');
  return searchableText.toLowerCase().includes(search.trim().toLowerCase());
}

export function queryRoster(filters, sort) {
  const { sortValue } = COLUMNS.find((column) => column.key === sort.column);

  return OFFICERS.filter(
    (officer) =>
      (!filters.post || officer.postLabel === filters.post) &&
      (!filters.caza || officer.caza === filters.caza) &&
      (!filters.decade || getDecade(officer) === filters.decade) &&
      matchesSearch(officer, filters.search),
  ).sort((officerA, officerB) => {
    const a = sortValue(officerA);
    const b = sortValue(officerB);
    if (a === b) return 0;
    return (a < b ? -1 : 1) * sort.direction;
  });
}
