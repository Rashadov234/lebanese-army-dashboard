import { t } from '../../i18n.js';
import { FILTER_OPTIONS } from './rosterQuery.js';
import './RosterFilters.css';

const MENUS = [
  { key: 'post', label: t('post') },
  { key: 'caza', label: t('caza') },
  { key: 'decade', label: t('tookPostIn') },
];

export default function RosterFilters({ filters, onChange, onReset }) {
  const update = (key) => (event) => onChange({ ...filters, [key]: event.target.value });

  return (
    <div className="roster-filters">
      <label className="roster-filters__field roster-filters__field--search">
        {t('search')}
        <input
          type="search"
          placeholder={t('searchPlaceholder')}
          value={filters.search}
          onChange={update('search')}
        />
      </label>

      {MENUS.map(({ key, label }) => (
        <label key={key} className="roster-filters__field">
          {label}
          <select value={filters[key]} onChange={update(key)}>
            <option value="">{t('all')}</option>
            {FILTER_OPTIONS[key].map(({ value, label: optionLabel, count }) => (
              <option key={value} value={value}>
                {`${optionLabel} (${count})`}
              </option>
            ))}
          </select>
        </label>
      ))}

      <button type="button" className="pill" onClick={onReset}>
        {t('reset')}
      </button>
    </div>
  );
}
