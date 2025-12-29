import React, { useState, useEffect } from 'react';
import { updateLevelProgress } from '../utils/storage';
import { gsap } from 'gsap';

const MatchCards = ({ data, isCompleted, onComplete }) => {
  const { pairs } = data.payload;
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  useEffect(() => {
    if (isCompleted) return;

    // Duplicate logic handled in payload structure (pairs are separate items)
    // Shuffle
    const shuffled = [...pairs].sort(() => Math.random() - 0.5);
    setCards(shuffled);
  }, [pairs, isCompleted]);

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(cards[index].id)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const idx1 = newFlipped[0];
      const idx2 = newFlipped[1];
      const card1 = cards[idx1];
      const card2 = cards[idx2];

      // Check match (simple logic: id matches matchId)
      const isMatch = (card1.matchId === card2.id) || (card2.matchId === card1.id);

      if (isMatch) {
         setMatched([...matched, card1.id, card2.id]);
         setFlipped([]);

         // Check Win
         if (matched.length + 2 === cards.length) {
            updateLevelProgress(data.id, { status: 'completed', score: data.rewardPoints });
            if (onComplete) onComplete();
         }
      } else {
         setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
        {(isCompleted ? pairs : cards).map((card, idx) => {
            const isFlipped = flipped.includes(idx) || matched.includes(card.id) || isCompleted;
            return (
                <div
                    key={idx}
                    onClick={() => !isCompleted && handleCardClick(idx)}
                    style={{
                        height: '80px',
                        background: isFlipped ? '#fff' : '#3b82f6',
                        border: '1px solid #ddd',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transform: isFlipped ? 'rotateY(0deg)' : 'rotateY(0deg)', // Placeholder for GSAP
                        transition: 'transform 0.5s'
                    }}
                >
                    {isFlipped ? <small>{card.content}</small> : ''}
                </div>
            );
        })}
    </div>
  );
};

export default MatchCards;
