import React, { useState } from 'react';
import profileData from '../data/profile.json';

export default function AllocatePoints({ data, onComplete }) {
  const { totalPoints } = data;
  const [pointsLeft, setPointsLeft] = useState(totalPoints);
  const [skills, setSkills] = useState(profileData.skills.map(s => ({ ...s, value: 0 })));

  const handleAdjust = (id, delta) => {
    const skillIndex = skills.findIndex(s => s.id === id);
    const skill = skills[skillIndex];

    if (delta > 0 && pointsLeft > 0 && skill.value < skill.max) {
      const newSkills = [...skills];
      newSkills[skillIndex].value++;
      setSkills(newSkills);
      setPointsLeft(pointsLeft - 1);
    } else if (delta < 0 && skill.value > 0) {
      const newSkills = [...skills];
      newSkills[skillIndex].value--;
      setSkills(newSkills);
      setPointsLeft(pointsLeft + 1);
    }
  };

  const handleConfirm = () => {
    if (pointsLeft === 0) {
      onComplete();
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '1rem', fontWeight: 'bold' }}>
        النقاط المتبقية: {pointsLeft}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {skills.map(skill => (
          <div key={skill.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#f5f5f5', padding: '0.5rem 1rem', borderRadius: '8px' }}>
            <span>{skill.name}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button onClick={() => handleAdjust(skill.id, -1)} disabled={skill.value === 0}>-</button>
              <span style={{ width: '20px', textAlign: 'center' }}>{skill.value}</span>
              <button onClick={() => handleAdjust(skill.id, 1)} disabled={pointsLeft === 0 || skill.value >= skill.max}>+</button>
            </div>
          </div>
        ))}
      </div>

      <button className="btn" onClick={handleConfirm} disabled={pointsLeft > 0} style={{ marginTop: '1rem', width: '100%' }}>
        تأكيد التوزيع
      </button>
    </div>
  );
}
