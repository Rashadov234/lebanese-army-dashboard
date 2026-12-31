/**
 * The page's database: one JSON file per table in ./tables, each an array of rows.
 * Columns, types and links between tables are described in ./model.json and
 * checked by scripts/check-data.mjs before every build.
 */
import cards from './tables/cards.json';
import cazas from './tables/cazas.json';
import governorates from './tables/governorates.json';
import languages from './tables/languages.json';
import officerLanguages from './tables/officer_languages.json';
import officers from './tables/officers.json';
import posts from './tables/posts.json';
import ranks from './tables/ranks.json';
import settings from './tables/settings.json';
import translations from './tables/translations.json';

export const TABLES = {
  cards,
  cazas,
  governorates,
  languages,
  officerLanguages,
  officers,
  posts,
  ranks,
  settings,
  translations,
};

/** Rows of a table indexed by a column, by default its id. */
export function indexBy(rows, column = 'id') {
  return Object.fromEntries(rows.map((row) => [row[column], row]));
}

const settingsByKey = indexBy(settings, 'key');

/** The value of a row in the settings table. */
export function setting(key) {
  const row = settingsByKey[key];
  if (!row) throw new Error(`Missing setting: ${key}`);
  return row.value;
}
