import React, { useState } from 'react';
import { updateLevelProgress } from '../utils/storage';

const QuizMCQ = ({ data, isCompleted, onComplete }) => {
  const { questions } = data.payload;
  const [answeredCount, setAnsweredCount] = useState(0);

  const handleAnswer = (qId, option, correct, qIndex) => {
    if (isCompleted) return;

    if (option === correct) {
      // Mark specific question as answered in local state (simplified)
      // In a real app, track individual question status
      const nextCount = answeredCount + 1;
      setAnsweredCount(nextCount);

      if (nextCount === questions.length) {
         updateLevelProgress(data.id, { status: 'completed', score: data.rewardPoints });
         if (onComplete) onComplete();
      }
    } else {
        alert('إجابة خاطئة، حاول مرة أخرى');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {questions.map((q, idx) => (
            <div key={q.id} style={{ padding: '1rem', border: '1px solid #eee', borderRadius: '8px' }}>
                <p style={{ fontWeight: 'bold' }}>{q.question}</p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                    {q.options.map(opt => (
                        <button
                            key={opt}
                            onClick={() => handleAnswer(q.id, opt, q.answer, idx)}
                            disabled={isCompleted} // Simplified
                            style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
                {(isCompleted || false) && (
                    <div style={{ marginTop: '1rem', padding: '0.5rem', background: '#f0f9ff' }}>
                        {q.content}
                    </div>
                )}
            </div>
        ))}
        {isCompleted && <p style={{ color: 'green' }}>تم كشف جميع الخبرات!</p>}
    </div>
  );
};

export default QuizMCQ;
