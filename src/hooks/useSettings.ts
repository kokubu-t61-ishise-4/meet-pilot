import { useState, useCallback } from 'react';
import type { Settings } from '../types';

const STORAGE_KEY = 'meetpilot-settings';

function loadSettings(): Settings {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
    // ignore parse errors
  }
  return { apiKey: '', language: 'ja-JP' };
}

function saveSettings(settings: Settings): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

export function useSettings() {
  const [settings, setSettingsState] = useState<Settings>(loadSettings);

  const updateSettings = useCallback((updates: Partial<Settings>) => {
    setSettingsState((current) => {
      const newSettings = { ...current, ...updates };
      saveSettings(newSettings);
      return newSettings;
    });
  }, []);

  return { settings, updateSettings };
}
