import { ArrowUpDown, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CouponStrip } from '../components/CouponStrip';
import { DealOfTheDay } from '../components/DealOfTheDay';
import { HeroCarousel } from '../components/HeroCarousel';
import { ProductCard } from '../components/ProductCard';
import { ProductQuickView } from '../components/ProductQuickView';
import { PromoCardsRow } from '../components/PromoCard';
import {
  BentoCollections,
  CustomerTestimonials,
  HorizontalProductRow,
  InstagramGallery,
  NewsletterSection,
  RevealSection,
  ShopByCategory,
  TrustBadges,
} from '../components/StorefrontSections';
import { useLenis } from '../hooks/useLenis';
import { useNavigation } from '../hooks/useNavigation';
import { usePageMeta } from '../hooks/usePageMeta';
import { useProducts } from '../hooks/useProducts';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';

const INITIAL_VISIBLE_COUNT = 12;
const LOAD_MORE_STEP = 8;

function ProductGridSkeleton() {
  return (
    <div
      aria-label="Loading products"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {Array.from({ length: 8 }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4"
        >
          <div className="aspect-[4/3] w-full animate-pulse rounded-xl bg-slate-200" />
          <div className="mt-4 h-4 w-3/4 animate-pulse rounded bg-slate-200" />
          <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-slate-200" />
          <div className="mt-4 h-9 w-full animate-pulse rounded-xl bg-slate-200" />
        </div>
      ))}
    </div>
  );
}

export function Home() {
  usePageMeta(
    'ShopKart — Modern Online Store',
    'Discover curated electronics, fashion, beauty, home & kitchen, and sports essentials at ShopKart.'
  );
  const { products, categories } = useProducts();
  const { selectedCategory, setSelectedCategory } = useNavigation();
  const { recentIds } = useRecentlyViewed();
  const { resize } = useLenis();

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 220);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        (product.category && product.category.toLowerCase().includes(query)) ||
        (product.description &&
          product.description.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating-desc') {
      // Ignore unreviewed products in Top Rated sort by placing them after reviewed ones
      return [...filtered].sort((a, b) => {
        const aReviewed = (a.reviewCount ?? 0) > 0 && a.rating !== null;
        const bReviewed = (b.reviewCount ?? 0) > 0 && b.rating !== null;
        if (aReviewed && !bReviewed) return -1;
        if (!aReviewed && bReviewed) return 1;
        if (!aReviewed && !bReviewed) return 0;
        return b.rating - a.rating;
      });
    }
    return filtered;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  );

  const hasMore = visibleCount < filteredProducts.length;

  // Call lenis.resize() after Load More or filter changes without scroll jump
  useEffect(() => {
    const id = requestAnimationFrame(() => resize());
    return () => cancelAnimationFrame(id);
  }, [visibleProducts.length, resize]);

  const trendingProducts = useMemo(
    () =>
      products
        .filter((p) => p.badge || p.discountPercent >= 15)
        .slice(0, 10),
    [products]
  );

  const recentlyViewedProducts = useMemo(
    () =>
      recentIds
        .map((id) => products.find((p) => p.id === id))
        .filter(Boolean),
    [recentIds, products]
  );

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortBy('featured');
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  return (
    <div className="flex flex-1 flex-col">
      <HeroCarousel />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-12 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <RevealSection>
          <PromoCardsRow onSelectCategory={handleCategoryChange} />
        </RevealSection>

        <RevealSection>
          <ShopByCategory />
        </RevealSection>

        <RevealSection>
          <BentoCollections />
        </RevealSection>

        <RevealSection>
          <DealOfTheDay onQuickView={setSelectedProductId} />
        </RevealSection>

        <RevealSection>
          <CouponStrip />
        </RevealSection>

        <RevealSection>
          <HorizontalProductRow
            title="Trending Now"
            subtitle="Popular picks and top markdowns across ShopKart."
            products={trendingProducts}
            onQuickView={setSelectedProductId}
          />
        </RevealSection>

        {recentlyViewedProducts.length > 0 && (
          <RevealSection>
            <HorizontalProductRow
              title="Recently Viewed"
              subtitle="Pick up right where you left off."
              products={recentlyViewedProducts}
              onQuickView={setSelectedProductId}
            />
          </RevealSection>
        )}

        <section id="catalog" aria-labelledby="catalog-heading">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1
                id="catalog-heading"
                className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                Featured Products
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Curated everyday essentials with a clean, modern design.
              </p>
            </div>
            <span className="text-sm font-medium text-slate-600">
              Showing {visibleProducts.length} of {filteredProducts.length}{' '}
              products
            </span>
          </div>

          <div className="mb-8 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-md">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search products or categories..."
                  aria-label="Search products"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-9 pl-10 text-sm text-slate-900 shadow-xs outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => handleSearchChange('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-500 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4 shrink-0 text-slate-500" />
                <select
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value)}
                  aria-label="Sort products"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 shadow-xs outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 sm:w-auto"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Top Rated</option>
                </select>
              </div>
            </div>

            <div
              role="group"
              aria-label="Filter by category"
              className="flex flex-wrap gap-2"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  onClick={() => handleCategoryChange(category)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    selectedCategory === category
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <ProductGridSkeleton />
          ) : filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <p className="text-base font-semibold text-slate-900">
                No matching products found
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Try adjusting your search query or selected category.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {visibleProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelectProduct={setSelectedProductId}
                  />
                ))}
              </div>

              {hasMore && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((prev) => prev + LOAD_MORE_STEP)
                    }
                    className="rounded-xl border border-slate-200 bg-white px-8 py-3 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-indigo-600 hover:bg-indigo-600 hover:text-white active:scale-[0.98]"
                  >
                    Load More
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        <RevealSection>
          <TrustBadges />
        </RevealSection>

        <RevealSection>
          <CustomerTestimonials />
        </RevealSection>

        <RevealSection>
          <InstagramGallery />
        </RevealSection>

        <RevealSection>
          <NewsletterSection />
        </RevealSection>
      </main>

      {selectedProductId !== null && (
        <ProductQuickView
          productId={selectedProductId}
          onClose={() => setSelectedProductId(null)}
        />
      )}
    </div>
  );
}
