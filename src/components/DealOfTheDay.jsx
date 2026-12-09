import { Clock, Flame, ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DEAL_OF_THE_DAY } from '../data/storefrontData';
import { useCart } from '../hooks/useCart';
import { useProducts } from '../hooks/useProducts';

function getSecondsUntilMidnight() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return Math.max(0, Math.floor((midnight - now) / 1000));
}

function formatTime(totalSeconds) {
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return { hrs, mins, secs };
}

export function DealOfTheDay({ onQuickView }) {
  const { products } = useProducts();
  const { addToCart, setIsCartOpen } = useCart();
  const [secondsLeft, setSecondsLeft] = useState(getSecondsUntilMidnight);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft(getSecondsUntilMidnight());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const product = products.find((p) => p.id === DEAL_OF_THE_DAY.productId);
  if (!product) return null;

  const { hrs, mins, secs } = formatTime(secondsLeft);
  const progressPct = Math.min(
    100,
    Math.round((DEAL_OF_THE_DAY.soldCount / DEAL_OF_THE_DAY.totalStock) * 100)
  );

  return (
    <section
      aria-labelledby="deal-heading"
      className="overflow-hidden rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-white via-indigo-50/40 to-slate-50 p-6 shadow-xs sm:p-8 dark:border-indigo-900/60 dark:from-slate-900 dark:via-indigo-950/30 dark:to-slate-900"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <button
            type="button"
            onClick={() => onQuickView?.(product.id)}
            className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white shadow-sm">
              <Flame className="h-3.5 w-3.5" />
              {DEAL_OF_THE_DAY.discountPercent}% OFF
            </span>
          </button>
        </div>

        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">
              {DEAL_OF_THE_DAY.badge}
            </span>

            <div
              aria-label="Deal countdown timer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700"
            >
              <Clock className="h-4 w-4 text-indigo-600" />
              <span>Ends in</span>
              <div className="flex items-center gap-1 font-mono text-sm font-bold text-slate-900">
                <span className="rounded-md bg-slate-900 px-2 py-0.5 text-white">
                  {hrs}
                </span>
                <span>:</span>
                <span className="rounded-md bg-slate-900 px-2 py-0.5 text-white">
                  {mins}
                </span>
                <span>:</span>
                <span className="rounded-md bg-slate-900 px-2 py-0.5 text-white">
                  {secs}
                </span>
              </div>
            </div>
          </div>

          <h2
            id="deal-heading"
            className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            {product.name}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Studio-grade active noise cancellation, 30-hour battery life, and
            plush memory foam cushions.
          </p>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-slate-900">
              ${DEAL_OF_THE_DAY.dealPrice.toFixed(2)}
            </span>
            <span className="text-base font-medium text-slate-500 line-through">
              ${DEAL_OF_THE_DAY.originalPrice.toFixed(2)}
            </span>
            <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">
              Save $
              {(
                DEAL_OF_THE_DAY.originalPrice - DEAL_OF_THE_DAY.dealPrice
              ).toFixed(2)}
            </span>
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>
                {DEAL_OF_THE_DAY.soldCount} sold / {DEAL_OF_THE_DAY.totalStock}{' '}
                available
              </span>
              <span className="text-rose-600">
                {DEAL_OF_THE_DAY.totalStock - DEAL_OF_THE_DAY.soldCount} left
              </span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-rose-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                addToCart(product);
                setIsCartOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.98]"
            >
              <ShoppingCart className="h-4 w-4" />
              Claim Deal Now
            </button>
            <button
              type="button"
              onClick={() => onQuickView?.(product.id)}
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Quick View
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
