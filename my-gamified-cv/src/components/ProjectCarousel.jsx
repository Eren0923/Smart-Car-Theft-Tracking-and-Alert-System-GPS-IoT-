import React, { useState } from 'react';
import { updateLevelProgress } from '../utils/storage';

const ProjectCarousel = ({ data, isCompleted, onComplete }) => {
  const { projects } = data.payload;
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState({});

  const handleReveal = () => {
    if (revealed[index]) return;

    const newRevealed = { ...revealed, [index]: true };
    setRevealed(newRevealed);

    // Check completion (if all revealed)
    if (Object.keys(newRevealed).length === projects.length) {
       updateLevelProgress(data.id, { status: 'completed', score: data.rewardPoints });
       if (onComplete) onComplete();
    }
  };

  const next = () => setIndex((index + 1) % projects.length);
  const prev = () => setIndex((index - 1 + projects.length) % projects.length);

  const currentProject = projects[index];

  return (
    <div style={{ textAlign: 'center', padding: '1rem' }}>
        <div style={{ height: '200px', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', flexDirection: 'column' }}>
            {revealed[index] || isCompleted ? (
                <>
                   <h4>{currentProject.title}</h4>
                   <p>{currentProject.desc}</p>
                </>
            ) : (
                <button onClick={handleReveal} style={{ padding: '0.5rem 1rem' }}>كشف المشروع</button>
            )}
        </div>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button onClick={prev}>سابق</button>
            <span>{index + 1} / {projects.length}</span>
            <button onClick={next}>تالي</button>
        </div>
    </div>
  );
};

export default ProjectCarousel;
