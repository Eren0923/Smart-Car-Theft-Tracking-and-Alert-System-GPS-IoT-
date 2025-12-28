import React from 'react';
import levelsData from '../data/levels.json';
import { loadProgress, saveProgress } from '../utils/storage';
import { motion, AnimatePresence } from 'framer-motion';
import { pageVariants, pageTransition } from '../animations/motionSystem';

// Lazy load components
const TileGrid = React.lazy(() => import('./TileGrid'));
const AvatarPicker = React.lazy(() => import('./AvatarPicker'));
const TimelineSort = React.lazy(() => import('./TimelineSort'));
const AllocatePoints = React.lazy(() => import('./AllocatePoints'));
const QuizMCQ = React.lazy(() => import('./QuizMCQ'));
const FinalCV = React.lazy(() => import('./FinalCV'));
const ProjectCarousel = React.lazy(() => import('./ProjectCarousel'));
const MatchCards = React.lazy(() => import('./MatchCards'));

// Placeholder for missing components
const Placeholder = ({ title }) => <div className="card"><h3>{title} (قريباً)</h3></div>;

const LevelEngine = () => {
  const [progress, setProgress] = React.useState(loadProgress());
  const [activeLevel, setActiveLevel] = React.useState(null);

  const handleComplete = (levelId, score) => {
    const updated = saveProgress(levelId, { status: 'completed', score });
    setProgress(updated);
    setActiveLevel(null); // Close level or move to next
  };

  const isLocked = (index) => {
    if (index === 0) return false;
    const prevLevelId = levelsData[index - 1].id;
    return progress[prevLevelId]?.status !== 'completed';
  };

  const renderLevelComponent = (level) => {
    const props = {
      data: level.payload,
      onComplete: (score) => handleComplete(level.id, score || level.rewardPoints),
      defaultState: progress[level.id]
    };

    switch (level.type) {
      case 'reveal_grid': return <TileGrid {...props} />;
      case 'avatar_picker': return <AvatarPicker {...props} />;
      case 'sort_timeline': return <TimelineSort {...props} />;
      case 'reveal_paragraphs': return <QuizMCQ {...props} />;
      case 'carousel_reveal': return <ProjectCarousel {...props} />;
      case 'match_cards': return <MatchCards {...props} />;
      case 'allocate_points': return <AllocatePoints {...props} />;
      case 'final_reveal': return <FinalCV {...props} progress={progress} />;
      default: return <Placeholder title={level.title} />;
    }
  };

  return (
    <div className="level-engine" style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '100px' }}>
      <AnimatePresence mode='wait'>
        {levelsData.map((level, index) => {
          const locked = isLocked(index);
          const completed = progress[level.id]?.status === 'completed';
          const isOpen = activeLevel === level.id;

          return (
            <motion.div
              key={level.id}
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
              className={`card ${locked ? 'locked' : ''} ${completed ? 'completed' : ''}`}
              style={{ opacity: locked ? 0.6 : 1, pointerEvents: locked ? 'none' : 'auto', position: 'relative' }}
            >
              <div className="level-header" onClick={() => !locked && setActiveLevel(isOpen ? null : level.id)} style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between' }}>
                <h3>{level.level}. {level.title} {completed && '✅'}</h3>
                <span>{level.rewardPoints} نقطة</span>
              </div>

              {isOpen && (
                <div className="level-content" style={{ marginTop: '1rem' }}>
                  <React.Suspense fallback={<div>Loading...</div>}>
                    {renderLevelComponent(level)}
                  </React.Suspense>
                </div>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default LevelEngine;
