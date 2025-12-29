const STORAGE_KEY = 'mgcv:progress';

export const loadProgress = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Failed to load progress:', error);
    return {};
  }
};

export const saveProgress = (progress) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Failed to save progress:', error);
  }
};

export const updateLevelProgress = (levelId, data) => {
  const current = loadProgress();
  const updated = {
    ...current,
    [levelId]: {
      ...current[levelId],
      ...data,
      lastUpdated: Date.now(),
    },
  };
  saveProgress(updated);
  return updated;
};

export const exportProgress = () => {
  const data = loadProgress();
  return JSON.stringify(data);
};

export const importProgress = (jsonString) => {
  try {
    const data = JSON.parse(jsonString);
    saveProgress(data);
    return true;
  } catch (error) {
    console.error('Invalid progress data:', error);
    return false;
  }
};
