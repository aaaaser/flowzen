import * as React from 'react';
import type { ThemeMode } from '@/types';

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
}

export const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({
  initialTheme = 'light',
  children,
}: {
  initialTheme?: ThemeMode;
  children: React.ReactNode;
}) {
  const [theme, setThemeState] = React.useState<ThemeMode>(initialTheme);

  const applyThemeClass = React.useCallback((next: ThemeMode) => {
    const root = document.documentElement;
    if (next === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, []);

  React.useEffect(() => {
    setThemeState(initialTheme);
    applyThemeClass(initialTheme);
  }, [initialTheme, applyThemeClass]);

  const setTheme = React.useCallback(
    (next: ThemeMode) => {
      setThemeState(next);
      applyThemeClass(next);
    },
    [applyThemeClass]
  );

  const toggleTheme = React.useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light';
      applyThemeClass(next);
      return next;
    });
  }, [applyThemeClass]);

  const value = React.useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
    }),
    [theme, setTheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
