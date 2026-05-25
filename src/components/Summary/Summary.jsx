import React from 'react';
import './Summary.css';

function Summary({ subjects, totalHours }) {
  const avgHours = subjects.length > 0
    ? (totalHours / subjects.length).toFixed(1)
    : 0;

  const topSubject = subjects.reduce(
    (top, s) => (s.hours > top.hours ? s : top),
    subjects[0]
  );

  return (
    <div className="summary-bar">
      <div className="summary-stat">
        <span className="stat-value">{subjects.length}</span>
        <span className="stat-label">Subjects</span>
      </div>
      <div className="summary-divider" />
      <div className="summary-stat">
        <span className="stat-value">{totalHours}h</span>
        <span className="stat-label">Total Hours</span>
      </div>
      <div className="summary-divider" />
      <div className="summary-stat">
        <span className="stat-value">{avgHours}h</span>
        <span className="stat-label">Avg / Subject</span>
      </div>
      <div className="summary-divider" />
      <div className="summary-stat">
        <span className="stat-value top-subject">{topSubject?.name || '—'}</span>
        <span className="stat-label">Most Hours</span>
      </div>
    </div>
  );
}

export default Summary;