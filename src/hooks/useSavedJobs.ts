import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'job-notification-tracker-saved-jobs';

export const useSavedJobs = () => {
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved jobs from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setSavedJobIds(parsed);
        }
      }
    } catch (error) {
      console.error('Failed to load saved jobs:', error);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever savedJobIds changes
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedJobIds));
      } catch (error) {
        console.error('Failed to save jobs:', error);
      }
    }
  }, [savedJobIds, isLoaded]);

  const saveJob = useCallback((jobId: string) => {
    setSavedJobIds((prev) => {
      if (prev.includes(jobId)) {
        return prev;
      }
      return [...prev, jobId];
    });
  }, []);

  const removeJob = useCallback((jobId: string) => {
    setSavedJobIds((prev) => prev.filter((id) => id !== jobId));
  }, []);

  const isSaved = useCallback((jobId: string) => {
    return savedJobIds.includes(jobId);
  }, [savedJobIds]);

  const toggleSave = useCallback((jobId: string) => {
    if (isSaved(jobId)) {
      removeJob(jobId);
    } else {
      saveJob(jobId);
    }
  }, [isSaved, removeJob, saveJob]);

  return {
    savedJobIds,
    isLoaded,
    saveJob,
    removeJob,
    isSaved,
    toggleSave,
  };
};

export default useSavedJobs;
