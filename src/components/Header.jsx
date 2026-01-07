import React from 'react';
import { loadProgress, resetProgress, exportProgress, importProgress } from '../utils/storage';

export default function Header() {
  const [progress, setProgress] = React.useState(loadProgress());
  const fileInputRef = React.useRef(null);

  const calculateTotalPoints = () => {
    return Object.values(progress).reduce((acc, curr) => acc + (curr.score || 0), 0);
  };

  const handleImport = (e) => {
    if (e.target.files?.[0]) {
      importProgress(e.target.files[0]);
    }
  };

  return (
    <header style={{ padding: '1rem', background: '#fff', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <h2 style={{ margin: 0 }}>Gamified CV</h2>
        <span style={{ background: '#646cff', color: 'white', padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.9rem' }}>
          {calculateTotalPoints()} نقطة
        </span>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button className="btn" onClick={exportProgress} style={{ fontSize: '0.8rem' }}>تصدير</button>
        <button className="btn" onClick={() => fileInputRef.current?.click()} style={{ fontSize: '0.8rem' }}>استيراد</button>
        <button className="btn" onClick={resetProgress} style={{ fontSize: '0.8rem', background: '#dc3545' }}>reset</button>
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: 'none' }}
          accept=".json"
          onChange={handleImport}
        />
      </div>
    </header>
  );
}
