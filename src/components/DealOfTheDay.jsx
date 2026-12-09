import { Check, Clock, Copy, Flame, Gift, ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DEAL_OF_THE_DAY } from '../data/storefrontData';
import {
  BellsOrnament,
  FestiveStarOrnament,
  GiftBoxOrnament,
  StockingOrnament,
} from './campaigns/ChristmasOrnaments';
import { useCart } from '../hooks/useCart';
import { useProducts } from '../hooks/useProducts';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';
import { formatCurrency } from '../utils/formatCurrency';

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
  const { showToast } = useToast();
  const { isChristmas, activeCampaign } = useTheme();
  const [secondsLeft, setSecondsLeft] = useState(getSecondsUntilMidnight);
  const [copied, setCopied] = useState(false);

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

  const handleCopyCoupon = async () => {
    try {
      await navigator.clipboard.writeText('WELCOME10');
    } catch {
      // Ignore clipboard restrictions
    }
    setCopied(true);
    showToast('Copied coupon WELCOME10');
    setTimeout(() => setCopied(false), 2000);
  };

  const promoContent = isChristmas ? activeCampaign?.content?.promoBanner : null;

  return (
    <section
      aria-labelledby="deal-heading"
      className={`relative overflow-hidden rounded-3xl p-6 text-white shadow-xl transition-colors duration-300 sm:p-10 ${
        isChristmas
          ? 'bg-gradient-to-br from-[#B91C2C] via-[#9E1624] to-[#7F121D]'
          : 'bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950'
      }`}
    >
      {isChristmas && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <BellsOrnament className="absolute top-3 right-4 hidden h-12 w-12 opacity-90 sm:block" />
          <StockingOrnament className="absolute right-4 bottom-3 hidden h-12 w-12 opacity-80 sm:block" />
          <GiftBoxOrnament className="absolute right-18 bottom-3 hidden h-9 w-9 opacity-75 md:block" />
          <FestiveStarOrnament className="absolute top-5 left-1/2 hidden h-5 w-5 opacity-60 lg:block" />
        </div>
      )}

      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link
            to={`/product/${product.id}`}
            className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-slate-800"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            {isChristmas ? (
              <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#B91C2C] px-3 py-1 text-xs font-bold text-white shadow-sm">
                <Gift className="h-3.5 w-3.5" />
                Holiday Spotlight
              </span>
            ) : (
              product.discountPercent > 0 && (
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white shadow-sm">
                  <Flame className="h-3.5 w-3.5" />
                  {product.discountPercent}% OFF
                </span>
              )
            )}
          </Link>
        </div>

        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                isChristmas
                  ? 'bg-[#176B45] text-white shadow-xs'
                  : 'bg-blue-500/20 text-blue-300'
              }`}
            >
              {promoContent?.eyebrow || 'Limited-Time Flash Offer'}
            </span>

            {!isChristmas && (
              <div
                aria-label="Deal countdown timer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300"
              >
                <Clock className="h-4 w-4 text-orange-400" />
                <span>Ends in</span>
                <div className="flex items-center gap-1 font-mono text-sm font-bold text-white">
                  <span className="rounded-lg bg-white/10 px-2 py-0.5">
                    {hrs}
                  </span>
                  <span>:</span>
                  <span className="rounded-lg bg-white/10 px-2 py-0.5">
                    {mins}
                  </span>
                  <span>:</span>
                  <span className="rounded-lg bg-white/10 px-2 py-0.5">
                    {secs}
                  </span>
                </div>
              </div>
            )}
          </div>

          <h2
            id="deal-heading"
            className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            {promoContent ? `${promoContent.title}: ${product.name}` : product.name}
          </h2>
          <p className="mt-2 max-w-xl text-sm text-white/85">
            {promoContent?.subtitle ||
              'Studio-grade active noise cancellation, 30-hour battery life, and plush memory foam cushions.'}
          </p>

          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-extrabold text-white">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-base text-white/60 line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
            <span className="rounded-full bg-white/15 px-3 py-0.5 text-xs font-bold text-white">
              Free Shipping Over $50
            </span>
          </div>

          {!isChristmas && (
            <div className="mt-5 max-w-md">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>
                  {DEAL_OF_THE_DAY.soldCount} sold / {DEAL_OF_THE_DAY.totalStock}{' '}
                  available
                </span>
                <span className="font-semibold text-orange-400">
                  Only {DEAL_OF_THE_DAY.totalStock - DEAL_OF_THE_DAY.soldCount}{' '}
                  left
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-orange-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                addToCart(product);
                showToast(`Added ${product.name} to cart`);
                setIsCartOpen(true);
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold shadow-lg transition active:scale-[0.98] ${
                isChristmas
                  ? 'bg-white text-[#B91C2C] shadow-black/20 hover:bg-[#FCEBED]'
                  : 'bg-blue-600 text-white shadow-blue-600/30 hover:bg-blue-500'
              }`}
            >
              <ShoppingCart className="h-4 w-4" />
              {promoContent?.ctaText || 'Claim Deal Now'}
            </button>

            {onQuickView && (
              <button
                type="button"
                onClick={() => onQuickView(product.id)}
                className="rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Quick View
              </button>
            )}

            <button
              type="button"
              onClick={handleCopyCoupon}
              className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-white/35 px-4 py-3 font-mono text-xs font-bold text-white transition hover:border-white/70"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-300" />
                  Copied WELCOME10!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  10% Off: WELCOME10
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
