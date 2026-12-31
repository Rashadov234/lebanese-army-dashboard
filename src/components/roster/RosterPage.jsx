import { useState } from 'react';
import useFocusWhenShown from '../../hooks/useFocusWhenShown.js';
import { OFFICERS } from '../../utils/officers.js';
import SubPage from '../shared/SubPage.jsx';
import RosterCards from './RosterCards.jsx';
import RosterFilters from './RosterFilters.jsx';
import RosterTable from './RosterTable.jsx';
import ViewSwitch from './ViewSwitch.jsx';
import { DEFAULT_SORT, EMPTY_FILTERS, queryRoster } from './rosterQuery.js';
import useViewTransition from './useViewTransition.js';
import './RosterPage.css';

/** All officers, as cards or as a table. Both views share the filters and the order. */
export default function RosterPage({ hidden, view, onViewChange, onBack }) {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [sort, setSort] = useState(DEFAULT_SORT);
  const headingRef = useFocusWhenShown(hidden);
  const itemsRef = useViewTransition(view);

  const officers = queryRoster(filters, sort);
  const total = OFFICERS.length;

  function sortBy(column) {
    setSort((current) => ({
      column,
      direction: current.column === column ? -current.direction : 1,
    }));
  }

  return (
    <SubPage hidden={hidden} onBack={onBack}>
      <div className="roster-page__header">
        <div>
          <h2 ref={headingRef} tabIndex={-1}>
            The full roster
          </h2>
          <p className="roster-page__intro">
            Search in English or Arabic, or filter, then click an officer to open his profile.
          </p>
        </div>
        <ViewSwitch view={view} onChange={onViewChange} />
      </div>

      <RosterFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(EMPTY_FILTERS)}
      />

      <p className="roster-page__count" aria-live="polite">
        {officers.length === total
          ? `${total} entries`
          : `${officers.length} of ${total} entries`}
      </p>

      {view === 'cards' ? (
        <RosterCards ref={itemsRef} officers={officers} />
      ) : (
        <RosterTable ref={itemsRef} officers={officers} sort={sort} onSort={sortBy} />
      )}
    </SubPage>
  );
}
