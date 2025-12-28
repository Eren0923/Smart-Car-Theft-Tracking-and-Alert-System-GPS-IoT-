import React, { useState } from 'react';
import { gsap } from 'gsap';

export default function TileGrid({ data, onComplete }) {
  const { solution } = data;
  const chars = solution.split('');
  const totalTiles = chars.length;
  const [revealed, setRevealed] = useState(new Array(totalTiles).fill(false));

  const handleTileClick = (index, e) => {
    if (revealed[index]) return;

    // Reveal logic
    const newRevealed = [...revealed];
    newRevealed[index] = true;
    setRevealed(newRevealed);

    // Animate
    gsap.to(e.target, {
      rotationX: 180,
      duration: 0.6,
      ease: "back.out(1.7)"
    });

    // Check completion
    if (newRevealed.every(Boolean)) {
      setTimeout(onComplete, 1000);
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(solution.length, 6)}, 1fr)`, gap: '10px', margin: '20px auto' }}>
      {chars.map((char, i) => (
        <div
          key={i}
          onClick={(e) => handleTileClick(i, e)}
          style={{
            aspectRatio: '1',
            perspective: '1000px',
            cursor: 'pointer'
          }}
        >
          <div style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            transformStyle: 'preserve-3d',
            transition: 'transform 0.6s',
            transform: revealed[i] ? 'rotateX(180deg)' : 'rotateX(0deg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: revealed[i] ? '#4CAF50' : '#2196F3',
            color: 'white',
            borderRadius: '8px',
            fontSize: '1.5rem',
            fontWeight: 'bold'
          }}>
            <div style={{
              position: 'absolute',
              backfaceVisibility: 'hidden',
              width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              ?
            </div>
            <div style={{
              position: 'absolute',
              backfaceVisibility: 'hidden',
              transform: 'rotateX(180deg)',
              width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              {char}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
