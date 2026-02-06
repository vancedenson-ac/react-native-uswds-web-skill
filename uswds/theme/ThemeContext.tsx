import React, { createContext, useContext, useMemo } from 'react';
import type { USWDSTheme } from './tokens';
import { theme as defaultTheme } from './tokens';

type ThemeContextValue = USWDSTheme;

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function USWDSThemeProvider({
  theme: customTheme,
  children,
}: {
  theme?: Partial<USWDSTheme>;
  children: React.ReactNode;
}) {
  const value = useMemo<ThemeContextValue>(
    () => (customTheme ? { ...defaultTheme, ...customTheme } : defaultTheme),
    [customTheme]
  );
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useUSWDSTheme(): USWDSTheme {
  const ctx = useContext(ThemeContext);
  return ctx ?? defaultTheme;
}
