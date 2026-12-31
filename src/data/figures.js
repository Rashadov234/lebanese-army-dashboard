import { localize } from '../i18n.js';
import { TABLES } from './db.js';

/** Dashboard cards, from the cards table, in the page's language and in their sort order. */

function cardsOf(group) {
  return TABLES.cards
    .filter((row) => row.card_group === group)
    .sort((a, b) => a.sort_order - b.sort_order);
}

/** What a card opens: a profile, a place on the map, or a page. */
function getOpens(row) {
  if (row.opens_officer_id) return { officerId: row.opens_officer_id };
  if (row.opens_governorate_id) {
    const place = { governorate: row.opens_governorate_id };
    if (row.opens_caza_id) place.caza = row.opens_caza_id;
    return { place };
  }
  return { page: row.opens_page };
}

/** Header cards that open the timeline or the roster. */
export const PAGE_LINKS = cardsOf('page_link').map((row) => ({
  id: row.id,
  page: row.opens_page,
  title: localize(row, 'label'),
  text: localize(row, 'text'),
  color: row.color,
}));

export const KEY_FIGURES = cardsOf('key_figure').map((row) => ({
  id: row.id,
  value: localize(row, 'value'),
  label: localize(row, 'label'),
  text: localize(row, 'text'),
  color: row.color,
}));

export const STORY_FIGURES = cardsOf('story').map((row) => ({
  id: row.id,
  value: localize(row, 'value'),
  label: localize(row, 'label'),
  text: localize(row, 'text'),
  color: row.color,
  opens: getOpens(row),
}));
