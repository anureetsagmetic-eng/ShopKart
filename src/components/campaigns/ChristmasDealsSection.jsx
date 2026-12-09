import { Sparkles, Tag } from 'lucide-react';
import { useMemo } from 'react';
import { getChristmasDealProducts } from '../../campaigns/christmas/deals';
import { useProducts } from '../../hooks/useProducts';
import { useTheme } from '../../hooks/useTheme';
import { ProductCard } from '../ProductCard';
import {
  BellsOrnament,
  FestiveStarOrnament,
  StockingOrnament,
} from './ChristmasOrnaments';

export function ChristmasDealsSection({ onQuickView }) {
  const { isChristmas, activeCampaign } = useTheme();
  const { products } = useProducts();

  const dealProducts = useMemo(
    () => getChristmasDealProducts(products, isChristmas),
    [products, isChristmas]
  );

  if (
    !isChristmas ||
    !activeCampaign?.features?.christmasDeals ||
    dealProducts.length === 0
  ) {
    return null;
  }

  return (
    <section
      id="christmas-deals"
      aria-labelledby="christmas-deals-heading"
      className="sk-christmas-enter relative scroll-mt-24 overflow-hidden rounded-3xl border border-[#B91C2C]/20 bg-gradient-to-br from-[#FCEBED]/75 via-white to-[#F7F9F7] p-6 sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-5 hidden items-center gap-2 opacity-85 sm:flex"
      >
        <FestiveStarOrnament className="h-5 w-5" />
        <BellsOrnament className="h-10 w-10" />
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="hidden rounded-2xl bg-[#FCEBED] p-2 sm:block">
            <StockingOrnament className="h-10 w-10" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B91C2C] px-3 py-0.5 text-[11px] font-bold tracking-wide text-white uppercase">
                <Tag className="h-3 w-3" />
                Christmas Deals
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#176B45]/25 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#176B45]">
                <Sparkles className="h-3 w-3" />
                Configurable Demo Offers
              </span>
            </div>
            <h2
              id="christmas-deals-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-[#252525] sm:text-3xl"
            >
              Seasonal Savings on Top Picks
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#525252]">
              Handpicked store favorites with configurable holiday savings—compare
              original prices, discounted prices, and percentage off.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {dealProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelectProduct={onQuickView}
          />
        ))}
      </div>
    </section>
  );
}
