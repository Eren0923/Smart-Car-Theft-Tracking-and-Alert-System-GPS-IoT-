import React, { useState } from 'react';
import { updateLevelProgress } from '../utils/storage';

const AllocatePoints = ({ data, isCompleted, onComplete }) => {
  const { skills, totalPoints } = data.payload;
  const [allocation, setAllocation] = useState(
    skills.reduce((acc, skill) => ({ ...acc, [skill]: 0 }), {})
  );

  const usedPoints = Object.values(allocation).reduce((a, b) => a + b, 0);
  const remaining = totalPoints - usedPoints;

  const handleAdjust = (skill, delta) => {
    if (isCompleted) return;
    const current = allocation[skill];

    if (delta > 0 && remaining > 0) {
        setAllocation({ ...allocation, [skill]: current + 1 });
    } else if (delta < 0 && current > 0) {
        setAllocation({ ...allocation, [skill]: current - 1 });
    }
  };

  const handleConfirm = () => {
      if (remaining === 0) {
          updateLevelProgress(data.id, { status: 'completed', score: data.rewardPoints, allocation });
          if (onComplete) onComplete();
      } else {
          alert('يرجى توزيع جميع النقاط!');
      }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '1rem', fontWeight: 'bold' }}>
            النقاط المتبقية: {remaining}
        </div>
        {skills.map(skill => (
            <div key={skill} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', padding: '0.5rem', border: '1px solid #eee', borderRadius: '4px' }}>
                <span>{skill}</span>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <button onClick={() => handleAdjust(skill, -1)} disabled={isCompleted}>-</button>
                    <span style={{ width: '20px', textAlign: 'center' }}>{allocation[skill]}</span>
                    <button onClick={() => handleAdjust(skill, 1)} disabled={isCompleted || remaining === 0}>+</button>
                </div>
            </div>
        ))}
        {!isCompleted && (
            <button
                onClick={handleConfirm}
                style={{ width: '100%', marginTop: '1rem', padding: '0.5rem', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px' }}
            >
                تأكيد التوزيع
            </button>
        )}
        {isCompleted && <p style={{ color: 'green', textAlign: 'center', marginTop: '1rem' }}>تم توزيع المهارات!</p>}
    </div>
  );
};

export default AllocatePoints;
