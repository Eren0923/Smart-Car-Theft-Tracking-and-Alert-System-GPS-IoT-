import React, { useState } from 'react';
import { Reorder } from 'framer-motion';

export default function TimelineSort({ data, onComplete }) {
  const [items, setItems] = useState(data.items);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleCheck = () => {
    // Check if sorted by order property
    const sorted = [...items].every((item, i) => {
      if (i === 0) return true;
      return item.order >= items[i - 1].order;
    });

    if (sorted) {
      setIsCorrect(true);
      setTimeout(onComplete, 1500);
    } else {
      alert('الترتيب غير صحيح، حاول مرة أخرى!');
    }
  };

  return (
    <div style={{ margin: '20px 0' }}>
      <Reorder.Group axis="y" values={items} onReorder={setItems}>
        {items.map((item) => (
          <Reorder.Item
            key={item.id}
            value={item}
            style={{
              padding: '1rem',
              margin: '0.5rem 0',
              background: '#f0f0f0',
              borderRadius: '8px',
              cursor: 'grab',
              listStyle: 'none',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}
          >
            <span>{item.text}</span>
          </Reorder.Item>
        ))}
      </Reorder.Group>

      {!isCorrect ? (
        <button className="btn" onClick={handleCheck} style={{ marginTop: '1rem' }}>
          تحقق من الترتيب
        </button>
      ) : (
        <div style={{ marginTop: '1rem', color: 'green', fontWeight: 'bold' }}>
          🎉 أحسنت! الترتيب صحيح.
        </div>
      )}
    </div>
  );
}
