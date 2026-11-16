import React, { createContext, useContext, useEffect, useSyncExternalStore } from 'react';

export type Theme = 'system' | 'light' | 'dark';
export const isTheme = (val: unknown): val is Theme =>
  typeof val === 'string' && ['system', 'light', 'dark'].includes(val);

export type TextSize = 'small' | 'normal' | 'large';
export const isTextSize = (val: unknown): val is TextSize =>
  typeof val === 'string' && ['small', 'normal', 'large'].includes(val);

const SETTINGS_CHANGE_EVENT = 'laxmipuran-settings-change';

function subscribeToStorage(callback: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }
  window.addEventListener('storage', callback);
  window.addEventListener(SETTINGS_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(SETTINGS_CHANGE_EVENT, callback);
  };
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
    window.dispatchEvent(new Event(SETTINGS_CHANGE_EVENT));
  } catch {
    // Ignore storage write failures in restricted browsing modes
  }
}

function getThemeSnapshot(): Theme {
  try {
    const val = localStorage.getItem('theme');
    return isTheme(val) ? val : 'system';
  } catch {
    return 'system';
  }
}

function getTextSizeSnapshot(): TextSize {
  try {
    const val = localStorage.getItem('textSize');
    return isTextSize(val) ? val : 'normal';
  } catch {
    return 'normal';
  }
}

function subscribeToSystemScheme(callback: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getSystemDarkSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

interface SettingsContextType {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore<Theme>(
    subscribeToStorage,
    getThemeSnapshot,
    () => 'system'
  );
  const textSize = useSyncExternalStore<TextSize>(
    subscribeToStorage,
    getTextSizeSnapshot,
    () => 'normal'
  );
  const systemPrefersDark = useSyncExternalStore<boolean>(
    subscribeToSystemScheme,
    getSystemDarkSnapshot,
    () => false
  );

  const resolvedTheme: 'light' | 'dark' =
    theme === 'system' ? (systemPrefersDark ? 'dark' : 'light') : theme;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', resolvedTheme);
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', theme === 'system' ? 'light dark' : theme);
    }
  }, [theme, resolvedTheme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-text-size', textSize);
  }, [textSize]);

  const setTheme = (next: Theme) => {
    writeStorage('theme', next);
  };

  const setTextSize = (next: TextSize) => {
    writeStorage('textSize', next);
  };

  return (
    <SettingsContext.Provider
      value={{
        theme,
        resolvedTheme,
        setTheme,
        textSize,
        setTextSize,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
