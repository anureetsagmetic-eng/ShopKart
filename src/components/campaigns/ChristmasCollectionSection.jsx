import { Gift } from 'lucide-react';
import { useState } from 'react';
import { CHRISTMAS_COLLECTION_PRODUCTS } from '../../campaigns/christmas/collection';
import { useTheme } from '../../hooks/useTheme';
import { ProductCard } from '../ProductCard';
import {
  FestiveStarOrnament,
  GiftBoxOrnament,
  WreathOrnament,
} from './ChristmasOrnaments';

const COLLECTION_TABS = [
  'All',
  'Holiday Gift Sets',
  'Christmas Decor',
  'Winter Accessories',
  'Stockings & Trim',
];

export function ChristmasCollectionSection({ onQuickView }) {
  const { isChristmas, activeCampaign } = useTheme();
  const [activeTab, setActiveTab] = useState('All');

  if (!isChristmas || !activeCampaign?.features?.christmasCollection) {
    return null;
  }

  const filteredItems =
    activeTab === 'All'
      ? CHRISTMAS_COLLECTION_PRODUCTS
      : CHRISTMAS_COLLECTION_PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section
      id="christmas-collection"
      aria-labelledby="christmas-collection-heading"
      className="sk-christmas-enter relative scroll-mt-24 overflow-hidden rounded-3xl border border-[#B91C2C]/15 bg-[#F7F9F7] p-6 sm:p-8"
    >
      <FestiveStarOrnament className="pointer-events-none absolute top-4 right-6 hidden h-6 w-6 opacity-75 sm:block" />

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="hidden rounded-2xl bg-white p-2 shadow-xs sm:block">
            <WreathOrnament className="h-11 w-11" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B91C2C] px-3 py-0.5 text-[11px] font-bold tracking-wide text-white uppercase">
                <Gift className="h-3 w-3" />
                Christmas Collection
              </span>
              <span className="rounded-full border border-[#176B45]/25 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#176B45]">
                Demo Seasonal Catalog
              </span>
            </div>
            <h2
              id="christmas-collection-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-[#252525] sm:text-3xl"
            >
              Festive Gifts, Décor &amp; Winter Essentials
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#525252]">
              Explore curated holiday gift boxes, hand-painted ornaments, cozy
              stockings, and winter accessories—ready for quick view, wishlist,
              and checkout.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-[#176B45]">
          <GiftBoxOrnament className="h-6 w-6" />
          <span>{filteredItems.length} festive demo items</span>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div
        role="group"
        aria-label="Filter Christmas collection"
        className="mb-6 flex flex-wrap gap-2"
      >
        {COLLECTION_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              activeTab === tab
                ? 'bg-[#B91C2C] text-white shadow-xs'
                : 'border border-[#E5E7EB] bg-white text-[#525252] hover:border-[#B91C2C]/40 hover:text-[#B91C2C]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filteredItems.map((product) => (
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
