import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import type { ThemeName } from '@/lib/theme';

export type Brightness = 'light' | 'dark' | 'system';

interface ThemeContextType {
  brightness: Brightness;
  resolvedBrightness: 'light' | 'dark';
  themeName: ThemeName;
  setBrightness: (brightness: Brightness) => void;
  setThemeName: (themeName: ThemeName) => void;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getInitialBrightness(): Brightness {
  const stored = localStorage.getItem('theme-brightness');
  if (stored === 'light' || stored === 'dark' || stored === 'system') return stored;
  return 'system';
}

function getInitialThemeName(): ThemeName {
  const stored = localStorage.getItem('theme-name');
  if (stored === 'forest' || stored === 'ocean' || stored === 'sunset' || stored === 'midnight') return stored;
  return 'default';
}

function getSystemBrightness(): 'light' | 'dark' {
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  return 'light';
}

function applyTheme(resolved: 'light' | 'dark', themeName: ThemeName) {
  const root = document.documentElement;
  
  // Keep existing .dark class for brightness
  if (resolved === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  
  // Apply theme-name class for palette, remove all others
  const themeNames: ThemeName[] = ['default', 'forest', 'ocean', 'sunset', 'midnight'];
  for (const name of themeNames) {
    if (name === themeName) {
      root.classList.add(`theme-${name}`);
    } else {
      root.classList.remove(`theme-${name}`);
    }
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [brightness, setBrightnessState] = useState<Brightness>(getInitialBrightness);
  const [themeName, setThemeNameState] = useState<ThemeName>(getInitialThemeName);

  const resolvedBrightness: 'light' | 'dark' = brightness === 'system' ? getSystemBrightness() : brightness;

  const setBrightness = useCallback((newBrightness: Brightness) => {
    setBrightnessState(newBrightness);
    localStorage.setItem('theme-brightness', newBrightness);
  }, []);

  const setThemeName = useCallback((newThemeName: ThemeName) => {
    setThemeNameState(newThemeName);
    localStorage.setItem('theme-name', newThemeName);
  }, []);

  // Apply theme whenever resolved brightness or theme name changes
  useEffect(() => {
    applyTheme(resolvedBrightness, themeName);
  }, [resolvedBrightness, themeName]);

  // Listen for system brightness preference changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (brightness === 'system') {
        applyTheme(getSystemBrightness(), themeName);
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [brightness, themeName]);

  return (
    <ThemeContext.Provider value={{ brightness, resolvedBrightness, themeName, setBrightness, setThemeName }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}