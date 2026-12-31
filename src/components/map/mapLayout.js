import { CAZAS } from '../../data/places.js';

/**
 * Geometry of the map. Outlines and birthplaces share one set of coordinates;
 * a "view" { scale, x, y } turns them into pixels inside the SVG.
 */

const NARROW_WIDTH = 480;
const MAX_HEIGHT = 600;
const MAX_SCALE = 20;
const BADGE_RADIUS = 18;

/** Where each governorate's label sits, beside its area, in map coordinates. */
export const GOVERNORATE_LABEL_POSITIONS = {
  akkar: { x: 97, y: 13 },
  'mount-lebanon': { x: 48, y: 86 },
  beirut: { x: 42, y: 109 },
  bekaa: { x: 138, y: 137 },
  'south-lebanon': { x: 14, y: 184 },
  nabatieh: { x: 104, y: 192 },
};

const cazaPoints = Object.fromEntries(
  CAZAS.map(({ name, outline }) => [
    name,
    outline.split(' ').map((point) => {
      const [x, y] = point.split(',').map(Number);
      return { x, y };
    }),
  ]),
);

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export const isNarrow = (width) => width < NARROW_WIDTH;

export function getMapSize(width) {
  const height = isNarrow(width) ? Math.round(width * 1.32) : Math.min(MAX_HEIGHT, width);
  return { width, height };
}

/** True if something located in this governorate and caza is inside the place shown. */
export function isInPlace({ governorate, caza }, place) {
  if (place.caza) return caza === place.caza;
  if (place.governorate) return governorate === place.governorate;
  return true;
}

/** The view that centres the place shown and fills the map with it. */
export function getMapView(place, { width, height }) {
  const points = CAZAS.filter(({ name, governorate }) =>
    isInPlace({ governorate, caza: name }, place),
  ).flatMap(({ name }) => cazaPoints[name]);

  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  const left = Math.min(...xs);
  const right = Math.max(...xs);
  const top = Math.min(...ys);
  const bottom = Math.max(...ys);

  const margin = isNarrow(width) ? 10 : 26;
  const scale = Math.min(
    (width - 2 * margin) / (right - left),
    (height - 2 * margin) / (bottom - top),
    MAX_SCALE,
  );

  return {
    scale,
    x: width / 2 - ((left + right) / 2) * scale,
    y: height / 2 - ((top + bottom) / 2) * scale,
  };
}

export function toPixels({ x, y }, view) {
  return { x: x * view.scale + view.x, y: y * view.scale + view.y };
}

/** A caza's label goes 40px to the right of its area, at its average height. */
export function getCazaLabelPosition(cazaName, view) {
  const points = cazaPoints[cazaName];
  const right = Math.max(...points.map((point) => point.x));
  const averageY = points.reduce((sum, point) => sum + point.y, 0) / points.length;
  const position = toPixels({ x: right, y: averageY }, view);
  return { x: position.x + 40, y: position.y };
}

/** Size of a label's box, and its centre moved so the box stays inside the map. */
export function getLabelBox(text, position, size) {
  const width = text.length * 7.4 + 20;
  return {
    width,
    x: clamp(position.x, width / 2 + 2, size.width - width / 2 - 2),
    y: clamp(position.y, 17, size.height - 17),
  };
}

export function getBadgeScale(place, width) {
  if (place.caza) return 1.1;
  return isNarrow(width) ? 0.62 : 0.86;
}

/**
 * Puts a badge on each officer's birthplace, then pushes overlapping badges
 * apart while pulling each one gently back to its town.
 * Returns pixel positions by officer id.
 */
export function placeBadges(officers, place, view, size) {
  const radius = BADGE_RADIUS * getBadgeScale(place, size.width);
  // A single caza also shows town names, so its badges need more room,
  // mostly sideways.
  const showsTownNames = Boolean(place.caza);
  const minDistance = 2 * radius + (showsTownNames ? 28 : 4);
  const sidewaysWeight = showsTownNames ? 0.62 : 1;
  const sideMargin = showsTownNames ? 54 : radius + 4;

  const badges = officers.map((officer, index) => {
    const home = toPixels(officer.mapPosition, view);
    // The small offset lets badges from the same town move apart.
    return { id: officer.id, home, x: home.x + index * 0.7, y: home.y + (index % 2) };
  });

  for (let round = 0; round < 260; round++) {
    badges.forEach((badge, index) => {
      for (const other of badges.slice(0, index)) {
        const dx = badge.x - other.x;
        const dy = badge.y - other.y;
        const distance = Math.hypot(dx * sidewaysWeight, dy) || 0.1;
        if (distance < minDistance) {
          const push = (minDistance - distance) / distance / 2;
          badge.x += dx * push;
          badge.y += dy * push;
          other.x -= dx * push;
          other.y -= dy * push;
        }
      }
      badge.x = clamp(
        badge.x + (badge.home.x - badge.x) * 0.03,
        sideMargin,
        size.width - sideMargin,
      );
      badge.y = clamp(
        badge.y + (badge.home.y - badge.y) * 0.03,
        radius + 4,
        size.height - radius - 24,
      );
    });
  }

  return Object.fromEntries(badges.map(({ id, x, y }) => [id, { x, y }]));
}

/** Baseline of the town name written under a badge. */
export function getTownNameY(badgeY, place, width) {
  return badgeY + BADGE_RADIUS * getBadgeScale(place, width) + 17;
}
