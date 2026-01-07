const STORAGE_KEY = 'mgcv:progress';

export const loadProgress = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (e) {
    console.error('Failed to load progress', e);
    return {};
  }
};

export const saveProgress = (levelId, data) => {
  try {
    const current = loadProgress();
    current[levelId] = {
      ...current[levelId],
      ...data,
      timestamp: Date.now()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    return current;
  } catch (e) {
    console.error('Failed to save progress', e);
    return null;
  }
};

export const resetProgress = () => {
  localStorage.removeItem(STORAGE_KEY);
  window.location.reload();
};

export const exportProgress = () => {
  const data = loadProgress();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `progress-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

export const importProgress = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target.result);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(json));
        resolve(json);
        window.location.reload();
      } catch (err) {
        reject(err);
      }
    };
    reader.readAsText(file);
  });
};
