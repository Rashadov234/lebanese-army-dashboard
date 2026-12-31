import { useOpenProfile } from '../profile/ProfileContext.js';
import { COLUMNS } from './rosterQuery.js';
import './RosterTable.css';

export default function RosterTable({ ref, officers, sort, onSort }) {
  const openProfile = useOpenProfile();

  return (
    <table className="roster-table">
      <thead>
        <tr>
          {COLUMNS.map(({ key, label }) => (
            <SortableHeader
              key={key}
              label={label}
              direction={sort.column === key ? sort.direction : 0}
              onSort={() => onSort(key)}
            />
          ))}
        </tr>
      </thead>

      <tbody ref={ref}>
        {officers.map((officer) => (
          <tr key={officer.id} onClick={(event) => openProfile(officer, event.currentTarget)}>
            {COLUMNS.map((column) => (
              <td
                key={column.key}
                className={column.isNumeric ? 'roster-table__number' : undefined}
                data-label={column.label}
              >
                <CellContent column={column} officer={officer} />
              </td>
            ))}
          </tr>
        ))}

        {officers.length === 0 && (
          <tr>
            <td colSpan={COLUMNS.length}>
              No officer matches. Reset the filters to see all 30.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

/** `direction` is 1 for ascending, -1 for descending, 0 when not sorted by it. */
function SortableHeader({ label, direction, onSort }) {
  const ariaSort = { 1: 'ascending', [-1]: 'descending', 0: 'none' }[direction];
  const arrow = { 1: '▲', [-1]: '▼', 0: '' }[direction];

  return (
    <th aria-sort={ariaSort}>
      <button type="button" onClick={onSort}>
        {label} {arrow}
      </button>
    </th>
  );
}

function CellContent({ column, officer }) {
  const text = column.format(officer);

  if (column.key === 'name') {
    // The button makes the row reachable by keyboard; its click reaches the row.
    return (
      <>
        <button type="button" className="roster-table__name">
          {text}
        </button>
        <small lang="ar">{officer.nameArabic}</small>
      </>
    );
  }

  if (column.key === 'caza') {
    return (
      <span>
        <span
          className="roster-table__dot"
          style={{ background: `var(--region-${officer.governorate})` }}
        />
        {text}
      </span>
    );
  }

  return text;
}
