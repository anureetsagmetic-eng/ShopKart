import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_THEME,
  getActiveCampaign,
  isThemeSupported,
} from '../campaigns/registry';

export const ThemeContext = createContext(null);

const THEME_KEY = 'shopkart_brand_theme';

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved && isThemeSupported(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_THEME;
  });

  useEffect(() => {
    const resolved = isThemeSupported(theme) ? theme : DEFAULT_THEME;
    const root = document.documentElement;
    root.setAttribute('data-theme', resolved);
    root.classList.remove('dark');
    try {
      localStorage.setItem(THEME_KEY, resolved);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const setTheme = useCallback((nextTheme) => {
    setThemeState(isThemeSupported(nextTheme) ? nextTheme : DEFAULT_THEME);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) =>
      prev === 'christmas' || !isThemeSupported('christmas')
        ? 'standard'
        : 'christmas'
    );
  }, []);

  const activeCampaign = useMemo(() => getActiveCampaign(theme), [theme]);
  const isChristmas = theme === 'christmas' && Boolean(activeCampaign);
  const canUseChristmas = isThemeSupported('christmas');

  const value = useMemo(
    () => ({
      theme,
      isChristmas,
      canUseChristmas,
      activeCampaign,
      setTheme,
      toggleTheme,
    }),
    [theme, isChristmas, canUseChristmas, activeCampaign, setTheme, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
