import { ArrowRight, ArrowUpDown, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { DealOfTheDay } from '../components/DealOfTheDay';
import { HeroCarousel } from '../components/HeroCarousel';
import { ProductCard } from '../components/ProductCard';
import { ProductQuickView } from '../components/ProductQuickView';
import { ChristmasCollectionSection } from '../components/campaigns/ChristmasCollectionSection';
import { ChristmasDealsSection } from '../components/campaigns/ChristmasDealsSection';
import { GiftDiscoverySection } from '../components/campaigns/GiftDiscoverySection';
import {
  BrandExperienceSection,
  CustomerTestimonials,
  FeaturedCollection,
  NewsletterSection,
  RevealSection,
  ShopByCategory,
} from '../components/StorefrontSections';
import { useLenis } from '../hooks/useLenis';
import { useNavigation } from '../hooks/useNavigation';
import { usePageMeta } from '../hooks/usePageMeta';
import { useProducts } from '../hooks/useProducts';
import { useTheme } from '../hooks/useTheme';

const INITIAL_VISIBLE_COUNT = 8;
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
          className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="aspect-[4/3] w-full animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
          <div className="mt-4 h-4 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-4 h-9 w-full animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
        </div>
      ))}
    </div>
  );
}

export function Home() {
  usePageMeta(
    'ShopKart — Modern Tech & Lifestyle Store',
    'Discover contemporary electronics, audio, fashion, beauty, home & kitchen, and sports essentials at ShopKart.'
  );
  const { products, categories } = useProducts();
  const { selectedCategory, setSelectedCategory } = useNavigation();
  const { resize, scrollTo } = useLenis();
  const { isChristmas, activeCampaign } = useTheme();
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const timer = setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        scrollTo(target, { offset: -80 });
      }
    }, 120);
    return () => clearTimeout(timer);
  }, [location.hash, isChristmas, scrollTo]);

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 180);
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

  useEffect(() => {
    const id = requestAnimationFrame(() => resize());
    return () => cancelAnimationFrame(id);
  }, [visibleProducts.length, resize]);

  const featuredCollectionProducts = useMemo(
    () =>
      products
        .filter((p) => p.category === 'Electronics' || p.category === 'Audio')
        .slice(0, 4),
    [products]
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
      {/* 1. Hero Section */}
      <HeroCarousel />

      <div className="mx-auto w-full max-w-7xl space-y-16 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* 2. Category Discovery */}
        <RevealSection>
          <ShopByCategory />
        </RevealSection>

        {/* 3. Featured Collection Split */}
        <RevealSection>
          <FeaturedCollection
            products={featuredCollectionProducts}
            onQuickView={setSelectedProductId}
          />
        </RevealSection>

        {/* 3b. Christmas-only Shopping Experience */}
        {isChristmas && (
          <>
            <RevealSection>
              <ChristmasDealsSection onQuickView={setSelectedProductId} />
            </RevealSection>
            <RevealSection>
              <ChristmasCollectionSection onQuickView={setSelectedProductId} />
            </RevealSection>
            <RevealSection>
              <GiftDiscoverySection />
            </RevealSection>
          </>
        )}

        {/* 4. Promotional Campaign Banner */}
        <RevealSection>
          <DealOfTheDay onQuickView={setSelectedProductId} />
        </RevealSection>

        {/* 5. Consolidated Product Discovery */}
        <section id="catalog" aria-labelledby="catalog-heading">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold tracking-wider text-[var(--sk-accent)] uppercase">
                {isChristmas
                  ? activeCampaign?.content?.trendingSection?.eyebrow
                  : 'Trending Products'}
              </span>
              <h1
                id="catalog-heading"
                className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--sk-text)] sm:text-3xl"
              >
                {isChristmas
                  ? activeCampaign?.content?.trendingSection?.title
                  : 'Explore the Collection'}
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs font-medium text-[var(--sk-text-muted)]">
                Showing {visibleProducts.length} of {filteredProducts.length}{' '}
                products
              </span>
              <Link
                to="/shop"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--sk-accent)] hover:underline"
              >
                Full Catalog <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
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
                      ? 'bg-[var(--sk-accent)] text-white shadow-xs'
                      : 'border border-[var(--sk-border)] bg-white text-[var(--sk-text-muted)] hover:bg-[var(--sk-bg-alt)] hover:text-[var(--sk-text)]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Filter products..."
                  aria-label="Search products"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-9 pl-10 text-sm text-slate-900 outline-none focus:border-blue-600 sm:w-56 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => handleSearchChange('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="inline-flex items-center gap-1.5">
                <ArrowUpDown className="h-4 w-4 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value)}
                  aria-label="Sort products"
                  className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 outline-none focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Top Rated</option>
                </select>
              </div>
            </div>
          </div>

          {isLoading ? (
            <ProductGridSkeleton />
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
              <p className="text-base font-semibold text-slate-900 dark:text-white">
                No matching products found
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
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
                    className="rounded-xl border border-[var(--sk-border)] bg-white px-8 py-3 text-sm font-semibold text-[var(--sk-text)] shadow-xs transition hover:border-[var(--sk-accent)] hover:bg-[var(--sk-accent)] hover:text-white active:scale-[0.98]"
                  >
                    Load More
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {/* 6. Brand Experience Band */}
      <RevealSection>
        <BrandExperienceSection />
      </RevealSection>

      {/* 7. Customer Reviews & Newsletter */}
      <div className="mx-auto w-full max-w-7xl space-y-16 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <RevealSection>
          <CustomerTestimonials />
        </RevealSection>

        <RevealSection>
          <NewsletterSection />
        </RevealSection>
      </div>

      {selectedProductId !== null && (
        <ProductQuickView
          productId={selectedProductId}
          onClose={() => setSelectedProductId(null)}
        />
      )}
    </div>
  );
}
