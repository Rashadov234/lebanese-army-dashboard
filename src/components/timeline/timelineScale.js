/** The axis runs from 1945 to 2027. */
const YEARS_SHOWN = 82;

export const DECADES = [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020];

/** Width of a number of years, as a percentage of the axis. */
export function toPercent(years) {
  return (years / YEARS_SHOWN) * 100;
}
