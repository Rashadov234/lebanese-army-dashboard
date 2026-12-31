import { localize } from '../i18n.js';
import FIGURES from './figures.json';

/** Text of the dashboard cards, from figures.json, in the page's language. */

function localizeCard({ title, value, label, text, ...rest }) {
  return {
    ...rest,
    ...(title && { title: localize(title) }),
    ...(value && { value: localize(value) }),
    ...(label && { label: localize(label) }),
    text: localize(text),
  };
}

/** Accent colours, given to the cards of a group in this order. */
export const CARD_COLORS = FIGURES.cardColors;

export const PAGE_LINKS = FIGURES.pageLinks.map(localizeCard);
export const KEY_FIGURES = FIGURES.keyFigures.map(localizeCard);

/** Each story card opens one thing: a profile, a place on the map, or a page. */
export const STORY_FIGURES = FIGURES.storyFigures.map(localizeCard);
