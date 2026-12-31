/** Text of the dashboard cards. Update it by hand if the roster changes. */

/** Accent colours, given to the cards of a group in this order. */
export const CARD_COLORS = ['#0c9fc1', '#dfa02e', '#1e3a5f', '#5f8420', '#b94f4f', '#7a64bb'];

export const PAGE_LINKS = [
  {
    page: 'timeline',
    title: 'Time served',
    text: "A timeline of every tenure since 1945, with each officer's name and length of service.",
  },
  {
    page: 'roster',
    title: 'The full roster',
    text: 'All thirty officers, as cards or as a table: search, filter and open any profile.',
  },
];

export const KEY_FIGURES = [
  { value: '30', label: 'Officers in both rosters', text: 'Commanders and chiefs combined' },
  { value: '15', label: 'Army commanders', text: 'Since 1945' },
  { value: '15', label: 'Chiefs of staff', text: 'Since 1945' },
  { value: '13', label: 'Cazas they came from', text: "Of Lebanon's 26 cazas" },
  { value: '82', label: 'Years of command', text: 'From 1945 to today' },
  { value: '13.4', label: 'Longest tenure, in years', text: 'Toufic Salem' },
];

/** Each story card opens one thing: a profile, a place on the map, or a page. */
export const STORY_FIGURES = [
  {
    value: '13.4 years',
    label: 'Longest tenure',
    text: 'Toufic Salem, chief of staff from 1945 to 1958.',
    opens: { officerId: 'toufic-salem-chief' },
  },
  {
    value: '0.3 years',
    label: 'Shortest tenure',
    text: 'Toufic Salem, army commander from 1958 to 1959.',
    opens: { officerId: 'toufic-salem-commander' },
  },
  {
    value: 'Mount Lebanon',
    label: 'Most represented governorate',
    text: '19 of 30 officers were born here, 63% of both rosters.',
    opens: { place: { governorate: 'mount-lebanon' } },
  },
  {
    value: 'Chouf',
    label: 'Most represented caza',
    text: '8 officers, more than any other caza in Lebanon.',
    opens: { place: { governorate: 'mount-lebanon', caza: 'Chouf' } },
  },
  {
    value: '1 officer',
    label: 'Chief of staff, then commander',
    text: 'Toufic Salem held both posts.',
    opens: { officerId: 'toufic-salem-commander' },
  },
  {
    value: '3 towns',
    label: 'Towns that recur',
    text: 'Beirut, Amchit and Tyre each appear more than once.',
    opens: { page: 'table' },
  },
];
