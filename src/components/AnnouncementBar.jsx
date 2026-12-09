import { Gift, X, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ANNOUNCEMENTS } from '../data/storefrontData';
import { useTheme } from '../hooks/useTheme';

const DISMISS_KEY = 'shopkart_announcement_dismissed';

export function AnnouncementBar() {
  const { isChristmas, activeCampaign } = useTheme();
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [index, setIndex] = useState(0);

  const messages =
    isChristmas && activeCampaign?.content?.announcementMessages?.length
      ? activeCampaign.content.announcementMessages
      : ANNOUNCEMENTS;

  const safeIndex = index % messages.length;

  useEffect(() => {
    setIndex(0);
  }, [isChristmas]);

  useEffect(() => {
    if (dismissed) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [dismissed, messages.length]);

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
      className="relative bg-[var(--sk-announcement-bg)] px-10 py-2 text-center text-xs font-medium text-[var(--sk-announcement-text)] transition-colors duration-300"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
        {isChristmas ? (
          <Gift className="hidden h-3.5 w-3.5 shrink-0 text-[#FCEBED] sm:inline" />
        ) : (
          <Zap className="hidden h-3.5 w-3.5 shrink-0 text-blue-400 sm:inline" />
        )}
        <p className="truncate">{messages[safeIndex]}</p>
      </div>
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss announcement bar"
        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-white/75 transition hover:bg-white/10 hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
