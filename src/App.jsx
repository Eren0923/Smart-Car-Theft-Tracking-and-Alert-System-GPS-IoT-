import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LevelEngine from './components/LevelEngine';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <LevelEngine />
      </main>
      <Footer />
    </div>
  );
}

export default App;
