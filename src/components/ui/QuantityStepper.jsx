import { Minus, Plus } from 'lucide-react';

export function QuantityStepper({
  value,
  onDecrement,
  onIncrement,
  min = 1,
  max = 99,
  disabled = false,
  size = 'md',
}) {
  const btnPadding = size === 'sm' ? 'p-1.5' : 'p-2.5';
  const iconSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  return (
    <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50/60 dark:border-slate-700 dark:bg-slate-800">
      <button
        type="button"
        disabled={disabled || value <= min}
        onClick={onDecrement}
        aria-label="Decrease quantity"
        className={`${btnPadding} text-slate-900 transition hover:bg-slate-100 disabled:opacity-40 dark:text-slate-50 dark:hover:bg-slate-700`}
      >
        <Minus className={iconSize} />
      </button>
      <span className="min-w-8 px-2 text-center text-xs font-bold text-slate-900 sm:text-sm dark:text-slate-50">
        {value}
      </span>
      <button
        type="button"
        disabled={disabled || value >= max}
        onClick={onIncrement}
        aria-label="Increase quantity"
        className={`${btnPadding} text-slate-900 transition hover:bg-slate-100 disabled:opacity-40 dark:text-slate-50 dark:hover:bg-slate-700`}
      >
        <Plus className={iconSize} />
      </button>
    </div>
  );
}
