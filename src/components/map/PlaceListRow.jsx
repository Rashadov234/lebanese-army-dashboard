import './PlaceListRow.css';

/** A place or an officer: two lines of text above a bar. */
export default function PlaceListRow({
  title,
  value,
  note,
  valueNote,
  governorate,
  barPercent,
  highlighted = false,
  ...buttonEvents
}) {
  return (
    <button
      type="button"
      className={`place-row ${highlighted ? 'place-row--highlighted' : ''}`}
      {...buttonEvents}
    >
      <b>{title}</b>
      <b className="place-row__value">{value}</b>
      <small>{note}</small>
      <small className="place-row__value">{valueNote}</small>
      <span className="place-row__track">
        <span
          className="place-row__bar"
          style={{ width: `${barPercent}%`, background: `var(--region-${governorate})` }}
        />
      </span>
    </button>
  );
}
