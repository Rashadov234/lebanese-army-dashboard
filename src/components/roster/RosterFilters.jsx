import { FILTER_OPTIONS } from './rosterQuery.js';
import './RosterFilters.css';

const MENUS = [
  { key: 'post', label: 'Post' },
  { key: 'caza', label: 'Caza' },
  { key: 'decade', label: 'Took post in' },
];

export default function RosterFilters({ filters, onChange, onReset }) {
  const update = (key) => (event) => onChange({ ...filters, [key]: event.target.value });

  return (
    <div className="roster-filters">
      <label className="roster-filters__field roster-filters__field--search">
        Search
        <input
          type="search"
          placeholder="Name, town, rank…"
          value={filters.search}
          onChange={update('search')}
        />
      </label>

      {MENUS.map(({ key, label }) => (
        <label key={key} className="roster-filters__field">
          {label}
          <select value={filters[key]} onChange={update(key)}>
            <option value="">All</option>
            {FILTER_OPTIONS[key].map(([value, count]) => (
              <option key={value} value={value}>
                {`${value} (${count})`}
              </option>
            ))}
          </select>
        </label>
      ))}

      <button type="button" className="pill" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}
