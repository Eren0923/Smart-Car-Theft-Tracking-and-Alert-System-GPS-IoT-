import React from 'react';
import profileData from '../data/profile.json';

export default function AvatarPicker({ onComplete }) {
  const [selected, setSelected] = React.useState(null);

  // Use avatars from profile or fallbacks
  const avatars = profileData.avatars || [
    'https://via.placeholder.com/150/0000FF/808080?text=Avatar+1',
    'https://via.placeholder.com/150/FF0000/FFFFFF?text=Avatar+2',
    'https://via.placeholder.com/150/FFFF00/000000?text=Avatar+3'
  ];

  const handleConfirm = () => {
    if (selected !== null) {
      onComplete();
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h4>اختر الصورة المناسبة</h4>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', margin: '2rem 0' }}>
        {avatars.map((src, i) => (
          <div
            key={i}
            onClick={() => setSelected(i)}
            style={{
              border: selected === i ? '4px solid #4CAF50' : '2px solid transparent',
              borderRadius: '50%',
              padding: '5px',
              cursor: 'pointer',
              opacity: selected === i ? 1 : 0.7,
              transform: selected === i ? 'scale(1.1)' : 'scale(1)',
              transition: 'all 0.3s'
            }}
          >
            <img src={src} alt={`Avatar ${i}`} style={{ width: '80px', height: '80px', borderRadius: '50%' }} />
          </div>
        ))}
      </div>
      <button className="btn" disabled={selected === null} onClick={handleConfirm}>
        تأكيد الاختيار
      </button>
    </div>
  );
}
