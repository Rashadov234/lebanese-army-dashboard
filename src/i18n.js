import { TABLES } from './data/db.js';

/**
 * Language of the page, taken from the first part of the address: /en/ or /ar/.
 * It is fixed for the life of the page: the language switch loads the other address.
 * All text lives in the translations table: one row per key (and plural form),
 * with one column per language.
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

const pluralRules = new Intl.PluralRules(LANG);

/** key → text, or key → { pluralForm: text } for texts that depend on a number. */
const MESSAGES = {};
for (const row of TABLES.translations) {
  const text = row[LANG];
  if (text === null) continue;
  if (row.plural_form === null) MESSAGES[row.key] = text;
  else MESSAGES[row.key] = { ...MESSAGES[row.key], [row.plural_form]: text };
}

function lookUp(key) {
  return MESSAGES[key];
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

/** A row's column in the page's language: localize(row, 'name') reads name_en or name_ar. */
export function localize(row, column) {
  return row[`${column}_${LANG}`];
}

/** The same column in the other language. */
export function localizeOther(row, column) {
  return row[`${column}_${OTHER_LANG}`];
}

/** Address of the same page in the other language, keeping the section in the hash. */
export function otherLanguageHref() {
  return `/${OTHER_LANG}/${window.location.hash}`;
}
