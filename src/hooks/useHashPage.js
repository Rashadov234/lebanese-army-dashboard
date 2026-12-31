import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

/** Addresses that open the roster directly in one of its two views. */
const ROSTER_VIEW_BY_HASH = { portraits: 'cards', table: 'table' };

function readHash() {
  const hash = window.location.hash.slice(1);
  const rosterView = ROSTER_VIEW_BY_HASH[hash];

  if (rosterView || hash === 'roster') return { page: 'roster', rosterView };
  if (hash === 'timeline') return { page: 'timeline' };
  return { page: 'dashboard' };
}

/**
 * Keeps the visible page in step with the address: #timeline, #roster,
 * #portraits (roster as cards) and #table (roster as a table).
 * Anything else shows the dashboard.
 *
 * Opening a page starts it at the top. Coming back to the dashboard returns
 * the reader to where he left it.
 */
export default function useHashPage({ onRosterViewRequested }) {
  const [page, setPage] = useState(() => readHash().page);
  const visiblePage = useRef(page);
  const dashboardScrollY = useRef(0);

  const syncWithHash = useCallback(() => {
    const next = readHash();
    if (next.rosterView) onRosterViewRequested(next.rosterView);
    if (visiblePage.current === 'dashboard' && next.page !== 'dashboard') {
      dashboardScrollY.current = window.scrollY;
    }
    setPage(next.page);
  }, [onRosterViewRequested]);

  useEffect(() => {
    syncWithHash();
    window.addEventListener('hashchange', syncWithHash);
    return () => window.removeEventListener('hashchange', syncWithHash);
  }, [syncWithHash]);

  useLayoutEffect(() => {
    if (visiblePage.current === page) return;
    visiblePage.current = page;
    const top = page === 'dashboard' ? dashboardScrollY.current : 0;
    window.scrollTo({ top, behavior: 'instant' });
  }, [page]);

  const goTo = useCallback(
    (hash) => {
      window.location.hash = hash;
      syncWithHash();
    },
    [syncWithHash],
  );

  return { page, goTo };
}
