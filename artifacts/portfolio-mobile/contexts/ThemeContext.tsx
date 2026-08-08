import React, { createContext, useContext, useEffect, useState } from 'react';
import { Appearance, type ColorSchemeName } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextValue {
  /** The stored preference: 'light', 'dark', or 'system' (follow device). */
  theme: ThemeMode;
  /** Resolved boolean — true when the active palette is dark. */
  isDark: boolean;
  /** Cycles between light and dark (never 'system'). */
  toggleTheme: () => void;
  /** Explicitly set the preference. */
  setTheme: (t: ThemeMode) => void;
}

const STORAGE_KEY = 'portfolio-theme';

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>('system');
  const [systemScheme, setSystemScheme] = useState<ColorSchemeName>(
    Appearance.getColorScheme(),
  );

  // Load persisted preference once on mount.
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((saved) => {
      if (saved === 'light' || saved === 'dark' || saved === 'system') {
        setThemeState(saved);
      }
    });
  }, []);

  // Keep system scheme in sync so 'system' mode reacts to OS changes.
  useEffect(() => {
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemScheme(colorScheme);
    });
    return () => sub.remove();
  }, []);

  const isDark: boolean =
    theme === 'system' ? systemScheme === 'dark' : theme === 'dark';

  const persistAndSet = (next: ThemeMode) => {
    setThemeState(next);
    AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {
      // ignore storage errors
    });
  };

  const toggleTheme = () => persistAndSet(isDark ? 'light' : 'dark');
  const setTheme = (t: ThemeMode) => persistAndSet(t);

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/** Returns the current theme state and controls. Must be used inside ThemeProvider. */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
