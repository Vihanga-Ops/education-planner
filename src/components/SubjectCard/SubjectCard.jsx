import React from 'react';
import './SubjectCard.css';

const COLORS = [
  '#6c63ff', '#ff6584', '#43e97b', '#f7971e',
  '#4facfe', '#f953c6', '#30cfd0', '#a18cd1',
];

function SubjectCard({ subject, index, totalHours, onIncrement, onDecrement, onDelete }) {
  const color = COLORS[index % COLORS.length];
  const percentage = totalHours > 0 ? Math.round((subject.hours / totalHours) * 100) : 0;

  return (
    <div
      className="subject-card"
      style={{ '--card-accent': color, animationDelay: `${index * 0.07}s` }}
    >
      {/* Left accent bar */}
      <div className="card-accent-bar" />

      {/* Subject info */}
      <div className="card-body">
        <div className="card-top">
          <div>
            <h3 className="subject-name">{subject.name}</h3>
            <p className="subject-share">
              {percentage}% of total schedule
            </p>
          </div>

          {/* Delete button */}
          <button
            className="delete-btn"
            onClick={() => onDelete(subject.id)}
            title="Remove subject"
          >
            ✕
          </button>
        </div>

        {/* Progress bar */}
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Hours control */}
        <div className="card-bottom">
          <div className="hours-display">
            <span className="hours-number">{subject.hours}</span>
            <span className="hours-label">hrs / week</span>
          </div>

          <div className="stepper">
            <button
              className="stepper-btn minus"
              onClick={() => onDecrement(subject.id)}
              disabled={subject.hours === 0}
            >
              −
            </button>
            <button
              className="stepper-btn plus"
              onClick={() => onIncrement(subject.id)}
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubjectCard;