import './FigureCard.css';

/** A large value with a label and a line of text. It is a button if onClick is given. */
export default function FigureCard({ value, label, text, color, onClick }) {
  const Element = onClick ? 'button' : 'div';

  return (
    <Element
      type={onClick && 'button'}
      className="figure-card"
      style={{ '--accent': color }}
      onClick={onClick}
    >
      <b className="figure-card__value">{value}</b>
      <strong className="figure-card__label">{label}</strong>
      {text}
    </Element>
  );
}
