import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LevelEngine from './components/LevelEngine';
import ProgressSync from './components/ProgressSync';
import profileData from './data/profile.json';
import levelsData from './data/levels.json';
import { loadProgress } from './utils/storage';

function App() {
  const [progress, setProgress] = useState({});

  useEffect(() => {
    const saved = loadProgress();
    setProgress(saved);
  }, []);

  const refreshProgress = () => {
    setProgress(loadProgress());
  };

  return (
    <div dir="rtl" style={{ fontFamily: '"Cairo", "Noto Naskh Arabic", sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header profile={profileData} />
      <main style={{ flex: 1, padding: '1rem', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        <LevelEngine
          levels={levelsData}
          progress={progress}
          onProgressUpdate={refreshProgress}
        />
        <ProgressSync onSync={refreshProgress} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
