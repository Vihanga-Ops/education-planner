import React, { useState } from 'react';
import './AddSubject.css';

function AddSubject({ onAdd }) {
  const [name, setName] = useState('');
  const [hours, setHours] = useState(1);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter a subject name.');
      return;
    }
    onAdd(name.trim(), hours);
    setName('');
    setHours(1);
    setError('');
  };

  return (
    <div className="add-subject-card">
      <h2 className="add-subject-heading">
        <span className="heading-dot" />
        Add a Subject
      </h2>

      <form className="add-subject-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Subject Name</label>
          <input
            className="form-input"
            type="text"
            placeholder="e.g. Mathematics, Physics..."
            value={name}
            onChange={(e) => { setName(e.target.value); setError(''); }}
          />
          {error && <p className="form-error">{error}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Study Hours</label>
          <div className="hours-control">
            <button
              type="button"
              className="hours-btn"
              onClick={() => setHours((h) => Math.max(1, h - 1))}
            >−</button>
            <span className="hours-value">{hours}h</span>
            <button
              type="button"
              className="hours-btn"
              onClick={() => setHours((h) => h + 1)}
            >+</button>
          </div>
        </div>

        <button type="submit" className="add-btn">
          <span>+ Add Subject</span>
        </button>
      </form>
    </div>
  );
}

export default AddSubject;