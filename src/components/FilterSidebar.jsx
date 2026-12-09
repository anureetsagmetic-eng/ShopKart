import { RotateCcw, SlidersHorizontal, Star, X } from 'lucide-react';
import { useEffect } from 'react';
import { useLenis } from '../hooks/useLenis';
import { formatCurrency } from '../utils/formatCurrency';

export function FilterSidebar({
  categories = [],
  selectedCategory,
  onCategoryChange,
  hideCategoryFilter = false,
  maxPrice,
  priceLimit = 750,
  onMaxPriceChange,
  minRating,
  onMinRatingChange,
  inStockOnly,
  onInStockChange,
  minDiscount,
  onMinDiscountChange,
  onClearAll,
  mobileOpen,
  onCloseMobile,
}) {
  const { stop, start } = useLenis();

  useEffect(() => {
    if (mobileOpen) {
      stop();
      return () => start();
    }
  }, [mobileOpen, stop, start]);

  const filterContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
          <SlidersHorizontal className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          Filters
        </h2>
        <button
          type="button"
          onClick={onClearAll}
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
        >
          <RotateCcw className="h-3 w-3" />
          Clear all
        </button>
      </div>

      {!hideCategoryFilter && (
        <div>
          <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            Category
          </h3>
          <div className="mt-2.5 space-y-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCategory === cat}
                onClick={() => onCategoryChange(cat)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                  selectedCategory === cat
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <span>{cat}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            Max Price
          </h3>
          <span className="text-xs font-bold text-slate-900 dark:text-white">
            Up to {formatCurrency(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={25}
          max={priceLimit}
          step={5}
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          aria-label="Maximum price"
          className="mt-3 w-full accent-indigo-600"
        />
        <div className="mt-1 flex justify-between text-[11px] text-slate-500">
          <span>$25</span>
          <span>${priceLimit}</span>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Customer Rating
        </h3>
        <div className="mt-2.5 space-y-1.5">
          {[
            { value: 0, label: 'All Ratings' },
            { value: 4, label: '4★ & above' },
            { value: 3, label: '3★ & above' },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              aria-pressed={minRating === opt.value}
              onClick={() => onMinRatingChange(opt.value)}
              className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                minRating === opt.value
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {opt.value > 0 && (
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              )}
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Discount
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {[
            { value: 0, label: 'All' },
            { value: 10, label: '10%+ off' },
            { value: 20, label: '20%+ off' },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              aria-pressed={minDiscount === opt.value}
              onClick={() => onMinDiscountChange(opt.value)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                minDiscount === opt.value
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50">
          <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
            In Stock Only
          </span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onInStockChange(e.target.checked)}
            className="h-4 w-4 rounded accent-indigo-600"
          />
        </label>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block">
        <div className="sticky top-24 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
          {filterContent}
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex items-end lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Product filters"
            className="relative z-10 flex max-h-[85vh] w-full flex-col rounded-t-3xl bg-white shadow-2xl dark:bg-slate-900"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <span className="text-base font-bold text-slate-900 dark:text-white">
                Filter Products
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close filters"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div data-lenis-prevent className="overflow-y-auto p-6">
              {filterContent}
            </div>
            <div className="border-t border-slate-200 p-4 dark:border-slate-800">
              <button
                type="button"
                onClick={onCloseMobile}
                className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
