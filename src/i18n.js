/**
 * Language of the page, taken from the first part of the address: /en/ or /ar/.
 * It is fixed for the life of the page: the language switch loads the other address.
 */
export const LANGUAGES = ['en', 'ar'];
export const DEFAULT_LANGUAGE = 'en';

const firstPathPart = window.location.pathname.split('/')[1];
export const HAS_LANGUAGE_IN_PATH = LANGUAGES.includes(firstPathPart);
export const LANG = HAS_LANGUAGE_IN_PATH ? firstPathPart : DEFAULT_LANGUAGE;
export const OTHER_LANG = LANG === 'ar' ? 'en' : 'ar';
export const IS_RTL = LANG === 'ar';

/** 1 in English, -1 in Arabic: flips sideways movement so it follows the reading direction. */
export const INLINE_SIGN = IS_RTL ? -1 : 1;

/** Returns the English or the Arabic value, whichever matches the page. */
export function pick(english, arabic) {
  return LANG === 'ar' ? arabic : english;
}

/**
 * Arabic counted nouns: 1 → "ضابط واحد", 2 → "ضابطان", 3–10 → "5 ضباط", 11+ → "15 ضابطاً".
 */
function arabicCount(count, { one, two, few, many }) {
  if (count === 1) return one;
  if (count === 2) return two;
  const mod100 = count % 100;
  if (mod100 >= 3 && mod100 <= 10) return `${count} ${few}`;
  return `${count} ${many}`;
}

function englishCount(count, singular, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}

const EN = {
  pageTitle: 'Commanders and Chiefs of Staff of the Lebanese Army',
  pageDescription:
    'An interactive dashboard of every commander and chief of staff of the Lebanese Army since 1945.',
  switchLanguage: 'العربية',

  // Dashboard
  sourceCommanders: 'Army commanders, official site ↗',
  sourceChiefs: 'Chiefs of staff, official site ↗',
  browseLabel: 'Browse the roster',
  openPage: 'Open page',
  keyFigures: 'Key figures',
  storyTitle: 'Figures that tell the story',
  backToDashboard: '← Back to the dashboard',

  // Timeline
  timeServed: 'Time served',
  timelineIntro:
    'Each bar is one tenure, and the number is its length in years. Click a bar to open the profile.',
  post: 'Post',
  officers: (count) => englishCount(count, 'officer'),
  bornIn: 'Born in:',
  serving: 'serving',
  termYears: (start, end) => (end ? `${start}–${end}` : `${start} → serving`),

  // Map
  mapTitle: "Where the army's leaders came from",
  mapIntro:
    "Click a governorate, then a caza, to reach the towns. Click a badge to open the officer's profile.",
  mapLabel: 'Map of Lebanon by governorate',
  lebanon: 'Lebanon',
  breadcrumbSeparator: '›',
  southShort: 'South',
  areaOfficers: (count) => (count ? englishCount(count, 'officer') : 'no officers'),
  noteAll:
    'The map follows the place of birth the army states in each profile. North Lebanon and Baalbek-Hermel, in grey, have no officer on either roster.',
  noteChouf: 'Eight officers from eight different towns. All of them were chiefs of staff.',
  noteBeirut:
    'Rodolphe Haykal is registered in Aaqtanit, Sidon, but placed here on his birthplace like everyone else. The source names a quarter only for Amin El Erem.',
  noteDefault: 'Round badges are army commanders and square ones are chiefs of staff.',
  officersHere: 'Officers and their birthplaces. Click to open a profile.',
  yearsShort: (years) => `${years} yrs`,
  governorates: 'Governorates',
  cazasOf: (governorate) => `Cazas of ${governorate}`,
  officersFromEach: (listsCazas) =>
    `Officers from each ${listsCazas ? 'caza' : 'governorate'}. Click to enter.`,
  postsBreakdown: (commanders, chiefs) =>
    `${englishCount(commanders, 'commander')}, ${englishCount(chiefs, 'chief')} of staff`,

  // Roster
  fullRoster: 'The full roster',
  rosterIntro:
    'Search in English or Arabic, or filter, then click an officer to open his profile.',
  entries: (count, total) =>
    count === total ? `${total} entries` : `${count} of ${total} entries`,
  noMatch: 'No officer matches. Reset the filters to see all 30.',
  search: 'Search',
  searchPlaceholder: 'Name, town, rank…',
  caza: 'Caza',
  tookPostIn: 'Took post in',
  all: 'All',
  reset: 'Reset',
  decade: (decade) => `${decade}s`,
  viewAs: 'View as',
  cards: 'Cards',
  table: 'Table',
  columns: {
    name: 'Name',
    rank: 'Rank',
    post: 'Post',
    startDate: 'Took post',
    endDate: 'Left',
    yearsServed: 'Years',
    town: 'Birthplace',
    caza: 'Caza',
  },
  servingCapital: 'Serving',

  // Profile
  close: 'Close',
  years: (years) => `${years} years`,
  soFarServing: 'so far, still serving',
  inThePost: 'in the post',
  tookThePost: 'took the post',
  noEndDate: 'no end date',
  leftThePost: 'left the post',
  born: 'Born',
  registered: 'Registered',
  languages: 'Languages',
  degrees: 'Degrees',
  family: 'Family',
  married: (children) =>
    `Married, ${children === 0 ? 'no children' : children === 1 ? 'one child' : `${children} children`}`,
  hisChiefs: 'His chiefs of staff:',
  servedUnder: 'Served under:',
  himself: 'Himself',
  noOverlap: 'no overlapping entry',
  armySiteLink: "Photo and record on the army's site ↗",
  previous: 'Previous',
  nextOfficer: 'Next officer',
  profileAxis: 'Commanders above, chiefs below',
};

const AR = {
  pageTitle: 'قادة الجيش اللبناني ورؤساء أركانه',
  pageDescription: 'لوحة بيانات تفاعلية لجميع قادة الجيش اللبناني ورؤساء أركانه منذ عام 1945.',
  switchLanguage: 'English',

  // Dashboard
  sourceCommanders: 'قادة الجيش، الموقع الرسمي ↖',
  sourceChiefs: 'رؤساء الأركان، الموقع الرسمي ↖',
  browseLabel: 'تصفّح اللائحة',
  openPage: 'افتح الصفحة',
  keyFigures: 'أرقام أساسية',
  storyTitle: 'أرقام تروي القصة',
  backToDashboard: '→ العودة إلى لوحة البيانات',

  // Timeline
  timeServed: 'مدة الخدمة',
  timelineIntro:
    'كل شريط يمثّل ولاية واحدة، والرقم مدتها بالسنوات. انقر على شريط لفتح الملف الشخصي.',
  post: 'المنصب',
  officers: (count) =>
    arabicCount(count, { one: 'ضابط واحد', two: 'ضابطان', few: 'ضباط', many: 'ضابطاً' }),
  bornIn: 'مكان الولادة:',
  serving: 'في الخدمة',
  termYears: (start, end) => (end ? `${start}–${end}` : `${start} – حتى الآن`),

  // Map
  mapTitle: 'من أين أتى قادة الجيش',
  mapIntro:
    'انقر على محافظة، ثم على قضاء، للوصول إلى البلدات. انقر على شارة لفتح الملف الشخصي للضابط.',
  mapLabel: 'خريطة لبنان حسب المحافظات',
  lebanon: 'لبنان',
  breadcrumbSeparator: '‹',
  southShort: 'الجنوب',
  areaOfficers: (count) =>
    count
      ? arabicCount(count, { one: 'ضابط واحد', two: 'ضابطان', few: 'ضباط', many: 'ضابطاً' })
      : 'لا ضباط',
  noteAll:
    'تعتمد الخريطة مكان الولادة الذي يذكره الجيش في كل ملف. محافظتا الشمال وبعلبك-الهرمل، باللون الرمادي، لا ضابط منهما في أيٍّ من اللائحتين.',
  noteChouf: 'ثمانية ضباط من ثماني بلدات مختلفة، وجميعهم رؤساء أركان.',
  noteBeirut:
    'رودولف هيكل مسجّل في عقتنيت، صيدا، لكنه وُضع هنا في مكان ولادته كسائر الضباط. لا يذكر المصدر الحيّ إلا لأمين العرم.',
  noteDefault: 'الشارات المستديرة لقادة الجيش، والمربّعة لرؤساء الأركان.',
  officersHere: 'الضباط وأماكن ولادتهم. انقر لفتح الملف الشخصي.',
  yearsShort: (years) => `${years} سنة`,
  governorates: 'المحافظات',
  cazasOf: (governorate) => `أقضية ${governorate}`,
  officersFromEach: (listsCazas) =>
    `عدد الضباط من كل ${listsCazas ? 'قضاء' : 'محافظة'}. انقر للدخول.`,
  postsBreakdown: (commanders, chiefs) => `قادة: ${commanders}، رؤساء أركان: ${chiefs}`,

  // Roster
  fullRoster: 'اللائحة الكاملة',
  rosterIntro: 'ابحث بالعربية أو بالإنكليزية، أو استخدم الفلاتر، ثم انقر على ضابط لفتح ملفه.',
  entries: (count, total) =>
    count === total ? `${total} ضابطاً` : `${count} من أصل ${total}`,
  noMatch: 'لا ضابط يطابق البحث. أعد ضبط الفلاتر لرؤية الضباط الثلاثين.',
  search: 'بحث',
  searchPlaceholder: 'الاسم، البلدة، الرتبة…',
  caza: 'القضاء',
  tookPostIn: 'تولّى المنصب في',
  all: 'الكل',
  reset: 'إعادة ضبط',
  decade: (decade) => `${decade}–${Number(decade) + 9}`,
  viewAs: 'طريقة العرض',
  cards: 'بطاقات',
  table: 'جدول',
  columns: {
    name: 'الاسم',
    rank: 'الرتبة',
    post: 'المنصب',
    startDate: 'تولّى المنصب',
    endDate: 'غادره',
    yearsServed: 'السنوات',
    town: 'مكان الولادة',
    caza: 'القضاء',
  },
  servingCapital: 'في الخدمة',

  // Profile
  close: 'إغلاق',
  years: (years) => `${years} سنة`,
  soFarServing: 'حتى الآن، ولا يزال في الخدمة',
  inThePost: 'في المنصب',
  tookThePost: 'تولّى المنصب',
  noEndDate: 'لا تاريخ انتهاء',
  leftThePost: 'غادر المنصب',
  born: 'الولادة',
  registered: 'مكان القيد',
  languages: 'اللغات',
  degrees: 'الشهادات',
  family: 'العائلة',
  married: (children) =>
    `متأهّل، ${
      children === 0
        ? 'بلا أولاد'
        : arabicCount(children, { one: 'ولد واحد', two: 'ولدان', few: 'أولاد', many: 'ولداً' })
    }`,
  hisChiefs: 'رؤساء أركانه:',
  servedUnder: 'خدم في عهد:',
  himself: 'هو نفسه',
  noOverlap: 'لا ولاية متزامنة',
  armySiteLink: 'الصورة والسجل على موقع الجيش (بالإنكليزية) ↖',
  previous: 'السابق',
  nextOfficer: 'الضابط التالي',
  profileAxis: 'القادة في الأعلى، رؤساء الأركان في الأسفل',
};

/** The page's text in its language. */
export const t = LANG === 'ar' ? AR : EN;

/** Address of the same page in the other language, keeping the section in the hash. */
export function otherLanguageHref() {
  return `/${OTHER_LANG}/${window.location.hash}`;
}
