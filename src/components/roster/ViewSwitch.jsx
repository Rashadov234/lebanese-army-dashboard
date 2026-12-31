import './ViewSwitch.css';

const VIEWS = [
  {
    key: 'cards',
    label: 'Cards',
    icon: 'M1 1h7v7H1zM10 1h7v7h-7zM1 10h7v7H1zM10 10h7v7h-7z',
  },
  {
    key: 'table',
    label: 'Table',
    icon: 'M1 2h16v3H1zM1 7.5h16v3H1zM1 13h16v3H1z',
  },
];

export default function ViewSwitch({ view, onChange }) {
  return (
    <div className="view-switch" role="group" aria-label="View as">
      {VIEWS.map(({ key, label, icon }) => (
        <button
          key={key}
          type="button"
          className="view-switch__option"
          aria-pressed={key === view}
          onClick={() => onChange(key)}
        >
          <svg className="view-switch__icon" viewBox="0 0 18 18" aria-hidden="true">
            <path d={icon} />
          </svg>
          {label}
        </button>
      ))}
    </div>
  );
}
