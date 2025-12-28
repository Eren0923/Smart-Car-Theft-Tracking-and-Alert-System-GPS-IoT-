import React, { useState } from 'react';

export default function ProjectCarousel({ onComplete }) {
  // Mock projects since data might be empty
  const projects = [
    { id: 1, title: "Gamified CV", desc: "This project!" },
    { id: 2, title: "E-commerce", desc: "A mock shop" },
    { id: 3, title: "Task Manager", desc: "React Todo App" }
  ];

  const [index, setIndex] = useState(0);
  const [revealedCount, setRevealedCount] = useState(0);
  const [revealedIds, setRevealedIds] = useState([]);

  const handleReveal = () => {
    if (!revealedIds.includes(projects[index].id)) {
      const newRevealed = [...revealedIds, projects[index].id];
      setRevealedIds(newRevealed);
      setRevealedCount(prev => prev + 1);

      if (newRevealed.length === projects.length) {
        setTimeout(onComplete, 1000);
      }
    }
  };

  const next = () => setIndex((index + 1) % projects.length);
  const prev = () => setIndex((index - 1 + projects.length) % projects.length);

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <button className="btn" onClick={prev}>&lt;</button>
        <div style={{ width: '200px', height: '150px', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', borderRadius: '8px' }}>
          <h4>{projects[index].title}</h4>
          {revealedIds.includes(projects[index].id) ? (
            <p>{projects[index].desc}</p>
          ) : (
            <button className="btn" onClick={handleReveal} style={{ fontSize: '0.8rem' }}>Reveal Details</button>
          )}
        </div>
        <button className="btn" onClick={next}>&gt;</button>
      </div>
      <p>Projects Revealed: {revealedCount} / {projects.length}</p>
    </div>
  );
}
