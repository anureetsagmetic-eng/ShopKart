import { createContext, useCallback, useEffect, useState } from 'react';

export const RecentlyViewedContext = createContext(null);

const RECENT_KEY = 'shopkart_recently_viewed';
const MAX_RECENT = 10;

export function RecentlyViewedProvider({ children }) {
  const [recentIds, setRecentIds] = useState(() => {
    try {
      const saved = localStorage.getItem(RECENT_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentIds));
    } catch {
      // Ignore storage errors
    }
  }, [recentIds]);

  const recordView = useCallback((productId) => {
    setRecentIds((prev) => {
      const next = [productId, ...prev.filter((id) => id !== productId)];
      return next.slice(0, MAX_RECENT);
    });
  }, []);

  return (
    <RecentlyViewedContext.Provider value={{ recentIds, recordView }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
}
