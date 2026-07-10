import { useState, useEffect, useMemo } from 'react'; // Import useEffect
import './App.css';
import {eventData, timeSlots, rooms, speakers} from './mockData';
import SessionList from './components/SessionList';
import Dashboard from './components/Dashboard';

function App() {
  console.log('%cApp Component Rendered', 'color: green; font-weight: bold;');

  const [sessions, setSessions] = useState(eventData.sessions);
  const [view, setView] = useState('list');
  const [filters, setFilters] = useState({
    searchTerm: '',
    speaker: 'all',
  });
  const [announcement, setAnnouncement] = useState(''); // State for ARIA live region

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters(prevFilters => ({
      ...prevFilters,
      [name]: value,
    }));
  };

  console.log('Filtering sessions...');

  // Start timing
  const filterStartTime = performance.now();

  /**
   * PERFORMANCE AUDIT FINDING:
   * This filtering logic is re-calculated on every single render of the App component.
   * This is inefficient because it runs even when the `sessions` or `filters` state
   * have not changed, for example, when only the `view` state changes.
   *
   * GOAL FOR NEXT LAB:
   * Refactor this to use a memoization hook (useMemo) so it only re-calculates
   * when `sessions` or `filters` actually change.
   */

  const filteredSessions = useMemo(() => {
    console.log('Filtering sessions...');
    const filterStartTime = performance.now();
    
    const result = sessions.filter(session => {
        const searchTermMatch = session.title
        .toLowerCase()
        .includes(filters.searchTerm.toLowerCase());
        const speakerMatch = filters.speaker === 'all' || 
                            session.speaker === filters.speaker;
        return searchTermMatch && speakerMatch;
    });
    
    const filterEndTime = performance.now();
    console.log(`-> Session filtering took: ${(filterEndTime - filterStartTime).toFixed(2)} ms`);
    
    return result;
  }, [sessions, filters]); // Dependencies: only recalculate when these change

  // End timing and calculate duration
  const filterEndTime = performance.now();
  const filterDuration = filterEndTime - filterStartTime;
  console.log(`-> Session filtering took: ${filterDuration.toFixed(2)} ms`);

  // Announce changes for screen readers
  useEffect(() => {
    if (filteredSessions.length > 0) {
      setAnnouncement(`Found ${filteredSessions.length} sessions.`);
    } else {
      setAnnouncement('No sessions found for the current filters.');
    }
  }, [filteredSessions]); // Dependency array is crucial

  return (
    <div className="App">
       {/* ARIA Live Region for screen reader announcements */}
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <header className="app-header">
        <h1>EventFlow Analytics</h1>
        <nav className="view-toggle" aria-label="Main navigation">
          <button 
            onClick={() => setView('list')} 
            className={view === 'list' ? 'active' : ''}
            aria-current={view === 'list' ? 'page' : undefined}
          >
            List View
          </button>
          <button 
            onClick={() => setView('dashboard')} 
            className={view === 'dashboard' ? 'active' : ''}
            aria-current={view === 'dashboard' ? 'page' : undefined}
          >
            Dashboard View
          </button>
        </nav>
      </header>
      <main>
        <section aria-labelledby="filter-heading">
          <h2 id="filter-heading" className="visually-hidden">Filter Controls</h2>
          <form className="filter-controls" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="search-input">Search by title:</label>
              <input
                id="search-input"
                type="text"
                name="searchTerm"
                value={filters.searchTerm}
                onChange={handleFilterChange}
                className="filter-input"
              />
            </div>
            <div>
              <label htmlFor="speaker-select">Filter by speaker:</label>
              <select
                id="speaker-select"
                name="speaker"
                value={filters.speaker}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="all">All Speakers</option>
                <option value="Jane Doe">Jane Doe</option>
                <option value="John Smith">John Smith</option>
                <option value="Peter Jones">Peter Jones</option>
              </select>
            </div>
          </form>
        </section>
        
        {view === 'dashboard' ? (
          <Dashboard sessions={filteredSessions} />
        ) : (
          <SessionList sessions={filteredSessions} />
        )}

      </main>
    </div>
  );
}

export default App;