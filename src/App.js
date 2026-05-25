import React, { useState, useEffect } from 'react';
import AddSubject from './components/AddSubject/AddSubject';
import SubjectCard from './components/SubjectCard/SubjectCard';
import Summary from './components/Summary/Summary';
import './App.css';

function App() {
  // Load subjects from localStorage on initial render
  const [subjects, setSubjects] = useState(() => {
    try {
      const saved = localStorage.getItem('edu_planner_subjects');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persist subjects to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('edu_planner_subjects', JSON.stringify(subjects));
  }, [subjects]);

  // Add a new subject
  const handleAddSubject = (name, hours) => {
    const newSubject = {
      id: Date.now(),
      name,
      hours: Number(hours),
    };
    setSubjects((prev) => [...prev, newSubject]);
  };

  // Increment hours for a subject
  const handleIncrement = (id) => {
    setSubjects((prev) =>
      prev.map((s) => (s.id === id ? { ...s, hours: s.hours + 1 } : s))
    );
  };

  // Decrement hours (min 0)
  const handleDecrement = (id) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, hours: Math.max(0, s.hours - 1) } : s
      )
    );
  };

  // Delete a subject
  const handleDelete = (id) => {
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  };

  const totalHours = subjects.reduce((sum, s) => sum + s.hours, 0);

  return (
    <div className="app">
      {/* Background decorative blobs */}
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />
      <div className="bg-blob blob-3" />

      <div className="app-container">
        {/* Header */}
        <header className="app-header">
          <div className="header-icon">📚</div>
          <div>
            <h1 className="app-title">Education Planner</h1>
            <p className="app-subtitle">Organise your study schedule, one subject at a time.</p>
          </div>
        </header>

        {/* Add Subject Form */}
        <AddSubject onAdd={handleAddSubject} />

        {/* Summary bar */}
        {subjects.length > 0 && (
          <Summary subjects={subjects} totalHours={totalHours} />
        )}

        {/* Subject Cards */}
        <div className="subjects-list">
          {subjects.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">🎯</span>
              <p>No subjects yet. Add your first subject above to get started!</p>
            </div>
          ) : (
            subjects.map((subject, index) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                index={index}
                totalHours={totalHours}
                onIncrement={handleIncrement}
                onDecrement={handleDecrement}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;