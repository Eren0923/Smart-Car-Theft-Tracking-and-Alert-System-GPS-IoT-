import React, { useState } from 'react';
import { updateLevelProgress } from '../utils/storage';

const AvatarPicker = ({ data, isCompleted, onComplete }) => {
  const { avatars } = data.payload;
  const [selected, setSelected] = useState(null);

  const handleSelect = (index) => {
    if (isCompleted) return;
    setSelected(index);
    // Simulate save/confirm
    updateLevelProgress(data.id, { status: 'completed', selection: index, score: data.rewardPoints });
    if (onComplete) onComplete();
  };

  if (isCompleted) {
    return (
      <div style={{ textAlign: 'center', padding: '1rem', background: '#d1fae5' }}>
        <p>تم اختيار الصورة الشخصية!</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
      {avatars.map((avatar, index) => (
        <div
          key={index}
          onClick={() => handleSelect(index)}
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: '#eee',
            border: selected === index ? '3px solid blue' : '1px solid #ccc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          {/* Placeholder for real image */}
          <span>{index + 1}</span>
        </div>
      ))}
    </div>
  );
};

export default AvatarPicker;
