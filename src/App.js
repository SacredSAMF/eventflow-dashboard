import { useState, useEffect } from 'react'; // Import useEffect
import './App.css';
import mockData from './mockData';
import SessionList from './components/SessionList';
import Dashboard from './components/Dashboard';

function App() {
  const [sessions, setSessions] = useState(mockData);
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

  const filteredSessions = sessions.filter(session => {
    const searchTermMatch = session.title
      .toLowerCase()
      .includes(filters.searchTerm.toLowerCase());
    
    const speakerMatch = filters.speaker === 'all' || session.speaker === filters.speaker;

    return searchTermMatch && speakerMatch;
  });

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