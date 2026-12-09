import {
  ArrowUpDown,
  LayoutGrid,
  List,
  SearchX,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { FilterSidebar } from '../components/FilterSidebar';
import { ProductGrid } from '../components/ProductGrid';
import { ProductQuickView } from '../components/ProductQuickView';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EmptyState } from '../components/ui/EmptyState';
import { ProductCardSkeleton } from '../components/ui/Skeleton';
import { useLenis } from '../hooks/useLenis';
import { usePageMeta } from '../hooks/usePageMeta';
import { useProducts } from '../hooks/useProducts';
import { slugToCategory } from '../utils/formatCurrency';

const ITEMS_PER_PAGE = 12;
const PRICE_LIMIT = 750;

export function ShopPage() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, categories } = useProducts();
  const { resize, scrollTo } = useLenis();

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const routeCategory = slug ? slugToCategory(slug, categories) : null;
  const selectedCategory =
    routeCategory || searchParams.get('category') || 'All';
  const maxPrice = Number(searchParams.get('maxPrice')) || PRICE_LIMIT;
  const minRating = Number(searchParams.get('minRating')) || 0;
  const inStockOnly = searchParams.get('inStock') === 'true';
  const minDiscount = Number(searchParams.get('minDiscount')) || 0;
  const sortBy = searchParams.get('sort') || 'featured';
  const viewMode = searchParams.get('view') === 'list' ? 'list' : 'grid';
  const page = Math.max(1, Number(searchParams.get('page')) || 1);

  usePageMeta(
    routeCategory
      ? `${routeCategory} — ShopKart`
      : 'Shop All Products — ShopKart',
    `Browse curated ${routeCategory || 'ShopKart'} products with price, rating, and availability filters.`
  );

  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 180);
    return () => clearTimeout(t);
  }, [slug]);

  const updateParam = (key, value, defaultVal) => {
    const next = new URLSearchParams(searchParams);
    if (value === defaultVal || value === '' || value === false) {
      next.delete(key);
    } else {
      next.set(key, String(value));
    }
    if (key !== 'page') {
      next.delete('page');
    }
    setSearchParams(next, { replace: true });
  };

  const clearAllFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) {
        return false;
      }
      if (p.price > maxPrice) return false;
      if (minRating > 0) {
        if ((p.reviewCount ?? 0) === 0 || (p.rating ?? 0) < minRating) {
          return false;
        }
      }
      if (inStockOnly && p.stock === 0) return false;
      if (minDiscount > 0 && (p.discountPercent ?? 0) < minDiscount) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'discount-desc') {
      return [...filtered].sort(
        (a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0)
      );
    }
    if (sortBy === 'rating-desc') {
      return [...filtered].sort((a, b) => {
        const aRev = (a.reviewCount ?? 0) > 0 && a.rating !== null;
        const bRev = (b.reviewCount ?? 0) > 0 && b.rating !== null;
        if (aRev && !bRev) return -1;
        if (!aRev && bRev) return 1;
        if (!aRev && !bRev) return 0;
        return b.rating - a.rating;
      });
    }
    return filtered;
  }, [
    products,
    selectedCategory,
    maxPrice,
    minRating,
    inStockOnly,
    minDiscount,
    sortBy,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(page, totalPages);
  const pagedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, safePage]);

  useEffect(() => {
    const id = requestAnimationFrame(() => resize());
    return () => cancelAnimationFrame(id);
  }, [pagedProducts.length, viewMode, resize]);

  const activeChips = [];
  if (!routeCategory && selectedCategory !== 'All') {
    activeChips.push({
      key: 'category',
      label: `Category: ${selectedCategory}`,
      onRemove: () => updateParam('category', 'All', 'All'),
    });
  }
  if (maxPrice < PRICE_LIMIT) {
    activeChips.push({
      key: 'maxPrice',
      label: `Under $${maxPrice}`,
      onRemove: () => updateParam('maxPrice', PRICE_LIMIT, PRICE_LIMIT),
    });
  }
  if (minRating > 0) {
    activeChips.push({
      key: 'minRating',
      label: `${minRating}★ & up`,
      onRemove: () => updateParam('minRating', 0, 0),
    });
  }
  if (minDiscount > 0) {
    activeChips.push({
      key: 'minDiscount',
      label: `${minDiscount}%+ off`,
      onRemove: () => updateParam('minDiscount', 0, 0),
    });
  }
  if (inStockOnly) {
    activeChips.push({
      key: 'inStock',
      label: 'In Stock Only',
      onRemove: () => updateParam('inStock', false, false),
    });
  }

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={
          routeCategory
            ? [{ label: 'Shop', to: '/shop' }, { label: routeCategory }]
            : [{ label: 'Shop' }]
        }
      />

      {routeCategory ? (
        <div className="mb-8 rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 px-6 py-8 text-white sm:px-10">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-indigo-200">
            Category Collection
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
            {routeCategory}
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-slate-300">
            Explore {filteredProducts.length} curated items in {routeCategory}.
          </p>
        </div>
      ) : (
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Shop All Products
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Filter by category, price, rating, and availability.
          </p>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <FilterSidebar
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={(cat) => updateParam('category', cat, 'All')}
            hideCategoryFilter={Boolean(routeCategory)}
            maxPrice={maxPrice}
            priceLimit={PRICE_LIMIT}
            onMaxPriceChange={(val) =>
              updateParam('maxPrice', val, PRICE_LIMIT)
            }
            minRating={minRating}
            onMinRatingChange={(val) => updateParam('minRating', val, 0)}
            inStockOnly={inStockOnly}
            onInStockChange={(val) => updateParam('inStock', val, false)}
            minDiscount={minDiscount}
            onMinDiscountChange={(val) => updateParam('minDiscount', val, 0)}
            onClearAll={clearAllFilters}
            mobileOpen={mobileFiltersOpen}
            onCloseMobile={() => setMobileFiltersOpen(false)}
          />
        </div>

        <div className="lg:col-span-9">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 lg:hidden dark:border-slate-700 dark:text-slate-200"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filters
              </button>
              <span className="text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-400">
                Showing {pagedProducts.length} of {filteredProducts.length}{' '}
                results
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-1.5">
                <ArrowUpDown className="h-4 w-4 text-slate-500" />
                <select
                  value={sortBy}
                  onChange={(e) =>
                    updateParam('sort', e.target.value, 'featured')
                  }
                  aria-label="Sort products"
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Top Rated</option>
                  <option value="discount-desc">Biggest Discount</option>
                </select>
              </div>

              <div className="hidden items-center rounded-xl border border-slate-200 p-0.5 sm:inline-flex dark:border-slate-700">
                <button
                  type="button"
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  onClick={() => updateParam('view', 'grid', 'grid')}
                  className={`rounded-lg p-1.5 transition ${
                    viewMode === 'grid'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                  onClick={() => updateParam('view', 'list', 'grid')}
                  className={`rounded-lg p-1.5 transition ${
                    viewMode === 'list'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {activeChips.length > 0 && (
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-950/70 dark:text-indigo-300"
                >
                  <span>{chip.label}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-semibold text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                Clear all
              </button>
            </div>
          )}

          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : pagedProducts.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No matching products"
              description="Try widening your price range or clearing a few active filters."
              actionLabel="Clear all filters"
              onAction={clearAllFilters}
            />
          ) : (
            <>
              <ProductGrid
                products={pagedProducts}
                viewMode={viewMode}
                onSelectProduct={setSelectedProductId}
              />

              {totalPages > 1 && (
                <nav
                  aria-label="Pagination"
                  className="mt-10 flex items-center justify-center gap-2"
                >
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const pNum = idx + 1;
                    return (
                      <button
                        key={pNum}
                        type="button"
                        aria-current={safePage === pNum ? 'page' : undefined}
                        onClick={() => {
                          updateParam('page', pNum, 1);
                          scrollTo(0, { immediate: false });
                        }}
                        className={`h-10 w-10 rounded-xl text-sm font-semibold transition ${
                          safePage === pNum
                            ? 'bg-indigo-600 text-white shadow-xs'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                        }`}
                      >
                        {pNum}
                      </button>
                    );
                  })}
                </nav>
              )}
            </>
          )}
        </div>
      </div>

      {selectedProductId !== null && (
        <ProductQuickView
          productId={selectedProductId}
          onClose={() => setSelectedProductId(null)}
        />
      )}
    </main>
  );
}
