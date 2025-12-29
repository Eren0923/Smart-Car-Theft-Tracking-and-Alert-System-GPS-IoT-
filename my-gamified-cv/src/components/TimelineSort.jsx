import React, { useState, useEffect } from 'react';
import { Reorder } from 'framer-motion';
import { updateLevelProgress } from '../utils/storage';

const TimelineSort = ({ data, isCompleted, onComplete }) => {
  const { items } = data.payload;
  const [list, setList] = useState([]);

  useEffect(() => {
    // Initial shuffle or load
    if (!isCompleted) {
        setList([...items].sort(() => Math.random() - 0.5));
    } else {
        // Show correct order if completed
        setList([...items].sort((a, b) => a.order - b.order));
    }
  }, [items, isCompleted]);

  const handleReorder = (newList) => {
    if (isCompleted) return;
    setList(newList);

    // Check order
    const isCorrect = newList.every((item, index) => item.order === index);
    if (isCorrect) {
      updateLevelProgress(data.id, { status: 'completed', score: data.rewardPoints });
      if (onComplete) onComplete();
    }
  };

  return (
    <div>
      <p style={{ marginBottom: '1rem' }}>{data.hints[0]}</p>
      <Reorder.Group axis="y" values={list} onReorder={handleReorder} style={{ listStyle: 'none', padding: 0 }}>
        {list.map((item) => (
          <Reorder.Item
            key={item.id}
            value={item}
            style={{
              background: isCompleted ? '#d1fae5' : 'white',
              border: '1px solid #ddd',
              padding: '1rem',
              marginBottom: '0.5rem',
              borderRadius: '4px',
              cursor: isCompleted ? 'default' : 'grab',
              userSelect: 'none'
            }}
          >
            {item.text}
          </Reorder.Item>
        ))}
      </Reorder.Group>
    </div>
  );
};

export default TimelineSort;
