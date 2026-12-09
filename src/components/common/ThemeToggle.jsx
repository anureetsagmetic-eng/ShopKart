import { Sparkles } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export function ThemeToggle({ className = '' }) {
  const { isChristmas, canUseChristmas, toggleTheme } = useTheme();

  if (!canUseChristmas) return null;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isChristmas}
      aria-label={
        isChristmas ? 'Switch to Standard Mode' : 'Switch to Christmas Mode'
      }
      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition active:scale-95 ${
        isChristmas
          ? 'border border-[#176B45]/30 bg-[#176B45] text-white shadow-xs hover:bg-[#104B32]'
          : 'border border-[#B91C2C]/25 bg-[#FCEBED] text-[#B91C2C] shadow-xs hover:bg-[#B91C2C] hover:text-white'
      } ${className}`}
    >
      {isChristmas ? (
        <>
          <Sparkles className="h-3.5 w-3.5" />
          <span>Standard Mode</span>
        </>
      ) : (
        <span>Christmas Mode 🎄</span>
      )}
    </button>
  );
}
