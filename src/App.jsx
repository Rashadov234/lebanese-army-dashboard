import { useState } from 'react';
import DashboardPage from './components/dashboard/DashboardPage.jsx';
import ProfileProvider from './components/profile/ProfileProvider.jsx';
import RosterPage from './components/roster/RosterPage.jsx';
import TimelinePage from './components/timeline/TimelinePage.jsx';
import useHashPage from './hooks/useHashPage.js';
import './App.css';

/**
 * All three pages stay mounted and are shown or hidden, so the map position,
 * the filters and the chosen post are still there when the reader comes back.
 */
export default function App() {
  const [rosterView, setRosterView] = useState('cards');
  const { page, goTo } = useHashPage({ onRosterViewRequested: setRosterView });

  const goHome = () => goTo('browse');

  return (
    <ProfileProvider>
      <div className="top-bar" />
      <DashboardPage hidden={page !== 'dashboard'} onNavigate={goTo} />
      <TimelinePage hidden={page !== 'timeline'} onBack={goHome} />
      <RosterPage
        hidden={page !== 'roster'}
        view={rosterView}
        onViewChange={setRosterView}
        onBack={goHome}
      />
    </ProfileProvider>
  );
}
