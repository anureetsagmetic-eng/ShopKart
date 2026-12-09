import { Search, SearchX } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductGrid } from '../components/ProductGrid';
import { ProductQuickView } from '../components/ProductQuickView';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EmptyState } from '../components/ui/EmptyState';
import { usePageMeta } from '../hooks/usePageMeta';
import { useProducts } from '../hooks/useProducts';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products } = useProducts();
  const query = searchParams.get('q') || '';
  const [inputValue, setInputValue] = useState(query);
  const [selectedProductId, setSelectedProductId] = useState(null);

  usePageMeta(
    query ? `Search: ${query} — ShopKart` : 'Search Products — ShopKart',
    `Search results for ${query || 'all products'} on ShopKart.`
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
    );
  }, [products, query]);

  const suggested = useMemo(() => products.slice(0, 6), [products]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchParams(
      inputValue.trim() ? { q: inputValue.trim() } : {},
      { replace: true }
    );
  };

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Search' }]} />

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {query ? `Results for "${query}"` : 'Search ShopKart'}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {query
              ? `${results.length} matching ${results.length === 1 ? 'product' : 'products'} found`
              : 'Enter a keyword, product name, or category.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </form>
      </div>

      {results.length > 0 ? (
        <ProductGrid
          products={results}
          onSelectProduct={setSelectedProductId}
        />
      ) : (
        <div className="space-y-12">
          <EmptyState
            icon={SearchX}
            title={query ? `No results for "${query}"` : 'Start searching'}
            description="Try searching for monitors, headphones, denim, serum, or yoga."
            actionLabel="Browse All Products"
            actionTo="/shop"
          />

          <section>
            <h2 className="mb-5 text-xl font-bold text-slate-900 dark:text-white">
              Suggested for You
            </h2>
            <ProductGrid
              products={suggested}
              onSelectProduct={setSelectedProductId}
            />
          </section>
        </div>
      )}

      {selectedProductId !== null && (
        <ProductQuickView
          productId={selectedProductId}
          onClose={() => setSelectedProductId(null)}
        />
      )}
    </main>
  );
}
