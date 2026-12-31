import { GOVERNORATES } from '../../data/places.js';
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
  { key: 'name', label: 'Name', sortValue: (o) => o.name, format: (o) => o.name },
  { key: 'rank', label: 'Rank', sortValue: (o) => o.rank, format: (o) => o.rank },
  { key: 'post', label: 'Post', sortValue: (o) => o.postLabel, format: (o) => o.postLabel },
  {
    key: 'startDate',
    label: 'Took post',
    isNumeric: true,
    sortValue: (o) => o.startDate,
    format: (o) => formatDate(o.startDate),
  },
  {
    key: 'endDate',
    label: 'Left',
    isNumeric: true,
    // Officers still serving sort after every date.
    sortValue: (o) => o.endDate ?? '9999',
    format: formatEndDate,
  },
  {
    key: 'yearsServed',
    label: 'Years',
    isNumeric: true,
    sortValue: (o) => o.yearsServed,
    format: (o) => o.yearsServedLabel,
  },
  { key: 'town', label: 'Birthplace', sortValue: (o) => o.town, format: (o) => o.town },
  { key: 'caza', label: 'Caza', sortValue: (o) => o.caza, format: (o) => o.caza },
];

function getDecade(officer) {
  return `${officer.startDate.slice(0, 3)}0s`;
}

/** Choices of each filter menu, as [value, number of officers] pairs. */
export const FILTER_OPTIONS = {
  post: [...countBy(OFFICERS, (officer) => officer.postLabel)],
  caza: [...countBy(OFFICERS, (officer) => officer.caza)].sort(
    ([, countA], [, countB]) => countB - countA,
  ),
  decade: [...countBy(OFFICERS, getDecade)].sort(([decadeA], [decadeB]) =>
    decadeA < decadeB ? -1 : 1,
  ),
};

function matchesSearch(officer, search) {
  const searchableText = [
    officer.name,
    officer.nameArabic,
    officer.rank,
    officer.town,
    officer.townArabic,
    officer.caza,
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
