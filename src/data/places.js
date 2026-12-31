import { localize } from '../i18n.js';
import { TABLES } from './db.js';

/**
 * Governorates by id, from the governorates table, with names in the page's language.
 * Each id has a matching --region-<id> colour in styles/tokens.css.
 */
export const GOVERNORATES = Object.fromEntries(
  TABLES.governorates.map((row) => [
    row.id,
    {
      name: localize(row, 'name'),
      textColor: row.text_color,
      labelPosition: row.label_x === null ? null : { x: row.label_x, y: row.label_y },
    },
  ]),
);

/** Cazas, from the cazas table, with their map outline as the "x,y" points of an SVG polygon. */
export const CAZAS = TABLES.cazas.map((row) => ({
  id: row.id,
  name: localize(row, 'name'),
  governorate: row.governorate_id,
  outline: row.outline,
}));

const cazaNames = Object.fromEntries(CAZAS.map((caza) => [caza.id, caza.name]));

/** A caza's name in the page's language, from its id. */
export function cazaLabel(id) {
  return cazaNames[id];
}
