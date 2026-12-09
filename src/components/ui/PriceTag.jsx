import { formatCurrency } from '../../utils/formatCurrency';

export function PriceTag({
  price,
  originalPrice,
  discountPercent,
  size = 'md',
}) {
  const sizeClass =
    size === 'lg'
      ? 'text-2xl sm:text-3xl'
      : size === 'sm'
        ? 'text-sm'
        : 'text-lg';

  return (
    <div className="flex flex-wrap items-baseline gap-2">
      <span className={`font-bold text-slate-900 dark:text-white ${sizeClass}`}>
        {formatCurrency(price)}
      </span>
      {originalPrice && originalPrice > price && (
        <span className="text-xs font-medium text-slate-400 line-through dark:text-slate-500">
          {formatCurrency(originalPrice)}
        </span>
      )}
      {discountPercent > 0 && (
        <span className="rounded-md bg-orange-50 px-1.5 py-0.5 text-[11px] font-bold text-orange-600 dark:bg-orange-950/60 dark:text-orange-400">
          -{discountPercent}%
        </span>
      )}
    </div>
  );
}
