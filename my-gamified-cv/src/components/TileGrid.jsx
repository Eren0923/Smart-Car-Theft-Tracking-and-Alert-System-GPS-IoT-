import React, { useState, useEffect, useRef } from 'react';
import { updateLevelProgress } from '../utils/storage';
import { flipTile } from '../animations/motionSystem';

const TileGrid = ({ data, isCompleted, onComplete }) => {
  const { solution, gridCols, decoyCount } = data.payload;
  const [tiles, setTiles] = useState([]);
  const tileRefs = useRef({});

  // Initialize Grid
  useEffect(() => {
    if (isCompleted) {
       // If completed, show solution directly
       // This is a simplified view
       return;
    }

    const solutionChars = solution.split('');
    const totalTiles = solutionChars.length + (decoyCount || 0);

    // Create array of tiles (solution + decoys)
    let tempTiles = solutionChars.map((char, index) => ({
      id: `char-${index}`,
      char,
      isSolution: true,
      revealed: false
    }));

    // Add decoys (simplified as empty or random chars)
    for (let i = 0; i < decoyCount; i++) {
      tempTiles.push({
        id: `decoy-${i}`,
        char: '?', // Or random char
        isSolution: false,
        revealed: false
      });
    }

    // Shuffle
    tempTiles = tempTiles.sort(() => Math.random() - 0.5);
    setTiles(tempTiles);
  }, [solution, decoyCount, isCompleted]);

  const handleTileClick = (index, tile) => {
    if (isCompleted || tile.revealed) return;

    // Animate flip
    const element = tileRefs.current[index];
    if (element) {
      // Pass midpoint callback to switch content while invisible
      flipTile(
        element,
        () => {
          const newTiles = [...tiles];
          newTiles[index].revealed = true;
          setTiles(newTiles);
          checkCompletion(newTiles);
        },
        () => {} // onComplete (optional)
      );
    }
  };

  const checkCompletion = (currentTiles) => {
    const allSolutionRevealed = currentTiles
      .filter(t => t.isSolution)
      .every(t => t.revealed);

    if (allSolutionRevealed) {
      // Save progress
      updateLevelProgress(data.id, { status: 'completed', score: data.rewardPoints });
      if (onComplete) onComplete();
    }
  };

  if (isCompleted) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', background: '#d1fae5', borderRadius: '8px' }}>
        <h2 style={{ fontSize: '2rem', color: '#065f46' }}>{solution}</h2>
        <p>تم كشف الاسم بنجاح!</p>
      </div>
    );
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: `repeat(${gridCols || 4}, 1fr)`,
      gap: '10px',
      maxWidth: '400px',
      margin: '0 auto'
    }}>
      {tiles.map((tile, index) => (
        <div
          key={tile.id}
          ref={el => tileRefs.current[index] = el}
          onClick={() => handleTileClick(index, tile)}
          style={{
            aspectRatio: '1',
            backgroundColor: tile.revealed ? (tile.isSolution ? '#4ade80' : '#fca5a5') : '#3b82f6',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            borderRadius: '8px',
            cursor: 'pointer',
            transformStyle: 'preserve-3d',
            userSelect: 'none'
          }}
        >
          {tile.revealed ? tile.char : ''}
        </div>
      ))}
    </div>
  );
};

export default TileGrid;
