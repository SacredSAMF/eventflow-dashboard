import React from 'react';
import './SessionCard.css';

const SessionCard = ({ session, onUpdateAttendance }) => {
  const handleAttendanceChange = (e) => {
    const newCount = parseInt(e.target.value, 10);
    if (newCount >= 0) {
      onUpdateAttendance(session.id, newCount);
    }
  };

  return (
    <div className="session-card">
      <div className="session-header">
        <h3 className="session-title">{session.title}</h3>
        <span className="session-time">{session.startTime} - {session.endTime}</span>
      </div>
      
      <div className="session-details">
        <p className="session-speaker">
          <strong>Speaker:</strong> {session.speaker}
        </p>
        <p className="session-description">{session.description}</p>
      </div>

      <div className="session-attendance">
        <label htmlFor={`attendance-${session.id}`} className="attendance-label">
          Current Attendance:
        </label>
        <input
          id={`attendance-${session.id}`}
          type="number"
          min="0"
          value={session.attendees?.length || 0}
          onChange={handleAttendanceChange}
          className="attendance-input"
        />
        <span className="attendance-unit">attendees</span>
      </div>
    </div>
  );
};

export default SessionCard;