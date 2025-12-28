import React, { useState, useEffect } from 'react';

export default function MatchCards({ onComplete }) {
  const initialCards = [
    { id: 1, content: 'React', pairId: 'a' },
    { id: 2, content: 'Frontend', pairId: 'a' },
    { id: 3, content: 'Node.js', pairId: 'b' },
    { id: 4, content: 'Backend', pairId: 'b' },
  ];

  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  useEffect(() => {
    // Shuffle
    setCards([...initialCards].sort(() => Math.random() - 0.5));
  }, []);

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(cards[index].pairId)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const first = cards[newFlipped[0]];
      const second = cards[newFlipped[1]];

      if (first.pairId === second.pairId) {
        setMatched([...matched, first.pairId]);
        setFlipped([]);
        if (matched.length + 1 === initialCards.length / 2) {
          setTimeout(onComplete, 1000);
        }
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
      {cards.map((card, i) => {
        const isFlipped = flipped.includes(i) || matched.includes(card.pairId);
        return (
          <div
            key={i}
            onClick={() => handleCardClick(i)}
            style={{
              aspectRatio: '1',
              perspective: '1000px',
              cursor: 'pointer'
            }}
          >
            <div style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              textAlign: 'center',
              transition: 'transform 0.6s',
              transformStyle: 'preserve-3d',
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}>
              <div style={{
                position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden',
                background: '#2196F3', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem'
              }}>
                ?
              </div>
              <div style={{
                position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden',
                background: '#4CAF50', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white',
                transform: 'rotateY(180deg)'
              }}>
                {card.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
