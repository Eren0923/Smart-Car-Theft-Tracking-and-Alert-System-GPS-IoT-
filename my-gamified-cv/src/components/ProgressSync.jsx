import React from 'react';
import { exportProgress, importProgress } from '../utils/storage';

const ProgressSync = ({ onSync }) => {
  const handleExport = () => {
    const data = exportProgress();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mgcv-progress-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const success = importProgress(e.target.result);
      if (success) {
        alert('تم استعادة التقدم بنجاح!');
        if (onSync) onSync();
      } else {
        alert('فشل في استيراد الملف.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ marginTop: '2rem', padding: '1rem', borderTop: '1px solid #eee', textAlign: 'center' }}>
      <h4>إدارة التقدم</h4>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button onClick={handleExport} style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>
          تصدير التقدم (JSON)
        </button>
        <div style={{ position: 'relative', overflow: 'hidden', display: 'inline-block' }}>
          <button style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>استيراد تقدم</button>
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              opacity: 0,
              width: '100%',
              height: '100%',
              cursor: 'pointer'
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProgressSync;
