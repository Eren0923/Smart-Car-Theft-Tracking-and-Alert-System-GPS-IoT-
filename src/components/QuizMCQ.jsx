import React, { useState } from 'react';
import profileData from '../data/profile.json';

export default function QuizMCQ({ data, onComplete }) {
  const { questions } = data;
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [unlockedParagraphs, setUnlockedParagraphs] = useState([]);
  const experienceData = profileData.experience || [];

  const handleAnswer = (option) => {
    const currentQ = questions[currentQIndex];
    if (option === currentQ.answer) {
      // Correct
      const newUnlocked = [...unlockedParagraphs, experienceData[currentQIndex] || { title: "Unknown", company: "Unknown", years: "..." }];
      setUnlockedParagraphs(newUnlocked);

      if (currentQIndex < questions.length - 1) {
        setCurrentQIndex(currentQIndex + 1);
      } else {
        setTimeout(onComplete, 1000);
      }
    } else {
      alert('إجابة خاطئة، حاول مرة أخرى');
    }
  };

  if (unlockedParagraphs.length === questions.length) {
    return (
      <div>
        <h4>تم كشف كل الخبرات!</h4>
        {unlockedParagraphs.map((exp, i) => (
          <div key={i} style={{ background: '#e3f2fd', padding: '1rem', marginBottom: '0.5rem', borderRadius: '8px' }}>
            <strong>{exp.title}</strong> at {exp.company} ({exp.years})
          </div>
        ))}
      </div>
    );
  }

  const currentQ = questions[currentQIndex];

  return (
    <div>
      <div style={{ marginBottom: '1rem', fontStyle: 'italic' }}>
        السؤال {currentQIndex + 1} من {questions.length}
      </div>
      <h4>{currentQ.question}</h4>
      <div style={{ display: 'grid', gap: '0.5rem', marginTop: '1rem' }}>
        {currentQ.options.map((opt, i) => (
          <button key={i} className="btn" style={{ background: '#fff', color: '#333', border: '1px solid #ccc' }} onClick={() => handleAnswer(opt)}>
            {opt}
          </button>
        ))}
      </div>

      <div style={{ marginTop: '2rem', borderTop: '1px solid #eee', paddingTop: '1rem' }}>
        {unlockedParagraphs.map((exp, i) => (
          <div key={i} style={{ opacity: 0.5, fontSize: '0.8rem', marginBottom: '0.2rem' }}>
            🔓 {exp.title}
          </div>
        ))}
      </div>
    </div>
  );
}
