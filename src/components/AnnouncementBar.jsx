import { Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ANNOUNCEMENTS } from '../data/storefrontData';

const DISMISS_KEY = 'shopkart_announcement_dismissed';

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (dismissed) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [dismissed]);

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div
      role="region"
      aria-label="Store announcements"
      className="relative bg-indigo-600 px-10 py-2 text-center text-xs font-medium text-white sm:text-sm"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
        <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-indigo-200 sm:inline" />
        <p className="truncate">{ANNOUNCEMENTS[index]}</p>
      </div>
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss announcement bar"
        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-indigo-100 transition hover:bg-indigo-500 hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
