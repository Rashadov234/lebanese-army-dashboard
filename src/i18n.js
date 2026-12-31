import ar from './locales/ar.json';
import en from './locales/en.json';

/**
 * Language of the page, taken from the first part of the address: /en/ or /ar/.
 * It is fixed for the life of the page: the language switch loads the other address.
 * All text lives in locales/<language>.json.
 */
const MESSAGES = { en, ar };
export const LANGUAGES = Object.keys(MESSAGES);
export const DEFAULT_LANGUAGE = 'en';

const firstPathPart = window.location.pathname.split('/')[1];
export const HAS_LANGUAGE_IN_PATH = LANGUAGES.includes(firstPathPart);
export const LANG = HAS_LANGUAGE_IN_PATH ? firstPathPart : DEFAULT_LANGUAGE;
export const OTHER_LANG = LANG === 'ar' ? 'en' : 'ar';
export const IS_RTL = LANG === 'ar';

/** 1 in English, -1 in Arabic: flips sideways movement so it follows the reading direction. */
export const INLINE_SIGN = IS_RTL ? -1 : 1;

const pluralRules = new Intl.PluralRules(LANG);

function lookUp(key) {
  return key.split('.').reduce((node, part) => node?.[part], MESSAGES[LANG]);
}

/**
 * A message is a string, or an object of plural forms chosen by params.count:
 * an exact "=0" form first, then the language's category (one, two, few, many), then "other".
 */
function choosePluralForm(forms, count) {
  return forms[`=${count}`] ?? forms[pluralRules.select(count)] ?? forms.other;
}

/** The page's text for a key such as "columns.name", with {placeholders} filled in. */
export function t(key, params = {}) {
  let message = lookUp(key);
  if (message === undefined) throw new Error(`Missing ${LANG} text: ${key}`);
  if (typeof message === 'object') message = choosePluralForm(message, params.count);
  return message.replace(/\{(\w+)\}/g, (match, name) => params[name] ?? match);
}

/** True if the locale has text for this key. */
export function hasText(key) {
  return lookUp(key) !== undefined;
}

/** Picks the page's language from a data value written as { "en": …, "ar": … }. */
export function localize(value) {
  return value?.[LANG];
}

/** The same value in the other language. */
export function localizeOther(value) {
  return value?.[OTHER_LANG];
}

/** Address of the same page in the other language, keeping the section in the hash. */
export function otherLanguageHref() {
  return `/${OTHER_LANG}/${window.location.hash}`;
}
