import { pick } from '../i18n.js';

/** Text of the dashboard cards, in both languages. Update it by hand if the roster changes. */

/** Accent colours, given to the cards of a group in this order. */
export const CARD_COLORS = ['#0c9fc1', '#dfa02e', '#1e3a5f', '#5f8420', '#b94f4f', '#7a64bb'];

export const PAGE_LINKS = [
  {
    page: 'timeline',
    title: pick('Time served', 'مدة الخدمة'),
    text: pick(
      "A timeline of every tenure since 1945, with each officer's name and length of service.",
      'خط زمني لكل ولاية منذ عام 1945، مع اسم كل ضابط ومدة خدمته.',
    ),
  },
  {
    page: 'roster',
    title: pick('The full roster', 'اللائحة الكاملة'),
    text: pick(
      'All thirty officers, as cards or as a table: search, filter and open any profile.',
      'الضباط الثلاثون كبطاقات أو كجدول: ابحث وصفِّ وافتح أي ملف شخصي.',
    ),
  },
];

export const KEY_FIGURES = [
  {
    value: '30',
    label: pick('Officers in both rosters', 'ضابطاً في اللائحتين'),
    text: pick('Commanders and chiefs combined', 'القادة ورؤساء الأركان معاً'),
  },
  {
    value: '15',
    label: pick('Army commanders', 'قائداً للجيش'),
    text: pick('Since 1945', 'منذ عام 1945'),
  },
  {
    value: '15',
    label: pick('Chiefs of staff', 'رئيساً للأركان'),
    text: pick('Since 1945', 'منذ عام 1945'),
  },
  {
    value: '13',
    label: pick('Cazas they came from', 'قضاءً تحدّروا منها'),
    text: pick("Of Lebanon's 26 cazas", 'من أصل 26 قضاءً في لبنان'),
  },
  {
    value: '82',
    label: pick('Years of command', 'سنة من القيادة'),
    text: pick('From 1945 to today', 'من 1945 حتى اليوم'),
  },
  {
    value: '13.4',
    label: pick('Longest tenure, in years', 'أطول ولاية، بالسنوات'),
    text: pick('Toufic Salem', 'توفيق سالم'),
  },
];

/** Each story card opens one thing: a profile, a place on the map, or a page. */
export const STORY_FIGURES = [
  {
    value: pick('13.4 years', '13.4 سنة'),
    label: pick('Longest tenure', 'أطول ولاية'),
    text: pick(
      'Toufic Salem, chief of staff from 1945 to 1958.',
      'توفيق سالم، رئيس الأركان من 1945 إلى 1958.',
    ),
    opens: { officerId: 'toufic-salem-chief' },
  },
  {
    value: pick('0.3 years', '0.3 سنة'),
    label: pick('Shortest tenure', 'أقصر ولاية'),
    text: pick(
      'Toufic Salem, army commander from 1958 to 1959.',
      'توفيق سالم، قائد الجيش من 1958 إلى 1959.',
    ),
    opens: { officerId: 'toufic-salem-commander' },
  },
  {
    value: pick('Mount Lebanon', 'جبل لبنان'),
    label: pick('Most represented governorate', 'المحافظة الأكثر تمثيلاً'),
    text: pick(
      '19 of 30 officers were born here, 63% of both rosters.',
      'وُلد فيها 19 ضابطاً من أصل 30، أي 63% من اللائحتين.',
    ),
    opens: { place: { governorate: 'mount-lebanon' } },
  },
  {
    value: pick('Chouf', 'الشوف'),
    label: pick('Most represented caza', 'القضاء الأكثر تمثيلاً'),
    text: pick(
      '8 officers, more than any other caza in Lebanon.',
      '8 ضباط، أكثر من أي قضاء آخر في لبنان.',
    ),
    opens: { place: { governorate: 'mount-lebanon', caza: 'Chouf' } },
  },
  {
    value: pick('1 officer', 'ضابط واحد'),
    label: pick('Chief of staff, then commander', 'رئيس للأركان ثم قائد للجيش'),
    text: pick('Toufic Salem held both posts.', 'تولّى توفيق سالم المنصبين.'),
    opens: { officerId: 'toufic-salem-commander' },
  },
  {
    value: pick('3 towns', '3 بلدات'),
    label: pick('Towns that recur', 'بلدات تتكرر'),
    text: pick(
      'Beirut, Amchit and Tyre each appear more than once.',
      'بيروت وعمشيت وصور، تتكرر كل منها أكثر من مرة.',
    ),
    opens: { page: 'table' },
  },
];
