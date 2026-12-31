import { localize } from '../i18n.js';
import PLACES from './places.json';

/**
 * Governorates and cazas of Lebanon, from places.json, with names in the page's language.
 * Each governorate id has a matching --region-<id> colour in styles/tokens.css.
 */
export const GOVERNORATES = Object.fromEntries(
  Object.entries(PLACES.governorates).map(([id, governorate]) => [
    id,
    { ...governorate, name: localize(governorate.name) },
  ]),
);

/** Cazas, with their map outline as the "x,y" points of an SVG polygon. */
export const CAZAS = PLACES.cazas.map((caza) => ({ ...caza, name: localize(caza.name) }));

const cazaNames = Object.fromEntries(CAZAS.map((caza) => [caza.id, caza.name]));

/** A caza's name in the page's language, from its id. */
export function cazaLabel(id) {
  return cazaNames[id];
}
