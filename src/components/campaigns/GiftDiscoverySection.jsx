import { ArrowRight, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProducts } from '../../hooks/useProducts';
import { useTheme } from '../../hooks/useTheme';
import {
  CandyCaneOrnament,
  FestiveStarOrnament,
  GiftBoxOrnament,
  StockingOrnament,
  WreathOrnament,
} from './ChristmasOrnaments';

const TIER_ORNAMENTS = [
  StockingOrnament,
  GiftBoxOrnament,
  CandyCaneOrnament,
  WreathOrnament,
];

export function GiftDiscoverySection() {
  const { isChristmas, activeCampaign } = useTheme();
  const { products } = useProducts();

  if (!isChristmas || !activeCampaign?.features?.giftDiscovery) {
    return null;
  }

  const tiers = activeCampaign.content.giftTiers || [];

  const getCountForTier = (id) => {
    if (id === 'under-50') return products.filter((p) => p.price <= 50).length;
    if (id === 'under-100') return products.filter((p) => p.price <= 100).length;
    if (id === 'under-150') return products.filter((p) => p.price <= 150).length;
    return products.filter((p) => p.price >= 150).length;
  };

  return (
    <section
      aria-labelledby="gift-discovery-heading"
      className="relative overflow-hidden rounded-3xl border border-[#B91C2C]/20 bg-gradient-to-br from-[#FCEBED]/80 via-white to-[#F7F9F7] p-6 sm:p-8"
    >
      <FestiveStarOrnament className="pointer-events-none absolute top-4 right-5 hidden h-6 w-6 opacity-80 sm:block" />
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#B91C2C] uppercase">
            <Gift className="h-3.5 w-3.5" />
            Holiday Gift Guide
          </span>
          <h2
            id="gift-discovery-heading"
            className="mt-1 text-2xl font-extrabold tracking-tight text-[#252525] sm:text-3xl"
          >
            Find the Right Gift by Budget
          </h2>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176B45] hover:underline"
        >
          Shop All Gifts <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiers.map((tier, idx) => {
          const count = getCountForTier(tier.id);
          const isHighlight = idx === 0 || idx === 3;
          const OrnamentIcon = TIER_ORNAMENTS[idx % TIER_ORNAMENTS.length];
          return (
            <Link
              key={tier.id}
              to={tier.to}
              className={`group flex flex-col justify-between rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md ${
                isHighlight
                  ? 'border-[#B91C2C]/25 bg-white hover:border-[#B91C2C]/50'
                  : 'border-[#176B45]/20 bg-[#F7F9F7] hover:border-[#B91C2C]/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                      isHighlight
                        ? 'bg-[#FCEBED] text-[#B91C2C]'
                        : 'bg-[#176B45]/10 text-[#176B45]'
                    }`}
                  >
                    <OrnamentIcon className="h-7 w-7" />
                  </span>
                  <span className="rounded-full bg-[#B91C2C]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#B91C2C]">
                    Gift Idea
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#252525] group-hover:text-[#B91C2C]">
                  {tier.label}
                </h3>
                <p className="mt-1 text-xs text-[#525252]">{tier.subtitle}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 text-xs font-semibold">
                <span className="text-[#176B45]">{count} items</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#B91C2C] transition group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
