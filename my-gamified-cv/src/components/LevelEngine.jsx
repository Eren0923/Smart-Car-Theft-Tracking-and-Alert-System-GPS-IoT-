import React from 'react';
import TileGrid from './TileGrid';
import AvatarPicker from './AvatarPicker';
import TimelineSort from './TimelineSort';
import QuizMCQ from './QuizMCQ';
import ProjectCarousel from './ProjectCarousel';
import MatchCards from './MatchCards';
import AllocatePoints from './AllocatePoints';
import FinalCV from './FinalCV';

const LevelEngine = ({ levels, progress, onProgressUpdate }) => {
  return (
    <div className="level-engine">
      {levels.map((level) => {
        const isCompleted = progress[level.id]?.status === 'completed';
        // Corrected Logic: If previous level is NOT completed, this level is locked.
        const prevLevelId = `lvl-${level.level - 1}`;
        const isPrevCompleted = level.level === 1 || progress[prevLevelId]?.status === 'completed';
        const isLocked = !isPrevCompleted;

        // For debugging/MVP, we render everything but maybe visually disabled.
        // But adhering to the requirement, we should probably enforce it.
        // Let's enforce rendering only if unlocked or completed to show progression,
        // OR render a "Locked" placeholder.

        if (isLocked) {
             return (
                 <div key={level.id} style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #eee', borderRadius: '8px', opacity: 0.5 }}>
                     <h3>المستوى {level.level}: {level.title}</h3>
                     <p>🔒 مغلق (أكمل المستوى السابق لفتحه)</p>
                 </div>
             );
        }

        return (
          <div key={level.id} style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #eee', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3>المستوى {level.level}: {level.title}</h3>
              {isCompleted && <span style={{ color: 'green' }}>✓ مكتمل</span>}
            </div>

            {/* Render Component based on Type */}
            {level.type === 'reveal_grid' && (
              <TileGrid data={level} isCompleted={isCompleted} onComplete={onProgressUpdate} />
            )}
            {level.type === 'avatar_picker' && (
              <AvatarPicker data={level} isCompleted={isCompleted} onComplete={onProgressUpdate} />
            )}
            {level.type === 'sort_timeline' && (
              <TimelineSort data={level} isCompleted={isCompleted} onComplete={onProgressUpdate} />
            )}
             {level.type === 'reveal_paragraphs' && (
              <QuizMCQ data={level} isCompleted={isCompleted} onComplete={onProgressUpdate} />
            )}
            {level.type === 'carousel_reveal' && (
              <ProjectCarousel data={level} isCompleted={isCompleted} onComplete={onProgressUpdate} />
            )}
            {level.type === 'match_cards' && (
              <MatchCards data={level} isCompleted={isCompleted} onComplete={onProgressUpdate} />
            )}
            {level.type === 'allocate_points' && (
              <AllocatePoints data={level} isCompleted={isCompleted} onComplete={onProgressUpdate} />
            )}
            {level.type === 'final_reveal' && (
              <FinalCV data={level} isCompleted={isCompleted} onComplete={onProgressUpdate} />
            )}

            {!['reveal_grid', 'avatar_picker', 'sort_timeline', 'reveal_paragraphs', 'carousel_reveal', 'match_cards', 'allocate_points', 'final_reveal'].includes(level.type) && (
              <div style={{ padding: '1rem', background: '#f9f9f9' }}>
                <p>Work in Progress: {level.type}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default LevelEngine;
