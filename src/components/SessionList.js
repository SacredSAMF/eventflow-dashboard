import React from 'react';
import SessionCard from './SessionCard';
import './SessionList.css';

const SessionList = ({ sessions, onUpdateAttendance }) => {
  if (sessions.length === 0) {
    return (
      <div className="session-list-empty">
        <h3>No sessions found</h3>
        <p>Try adjusting your filters to see more sessions.</p>
      </div>
    );
  }

  return (
    <div className="session-list">
      <div className="session-list-header">
        <h2>Event Sessions</h2>
        <span className="session-count">
          {sessions.length} session{sessions.length !== 1 ? 's' : ''} found
        </span>
      </div>
      
      <div className="session-cards">
        {sessions.map(session => (
          <SessionCard
            key={session.id}
            session={session}
            onUpdateAttendance={onUpdateAttendance}
          />
        ))}
      </div>
    </div>
  );
};

export default SessionList;