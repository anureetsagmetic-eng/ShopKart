import { Check, Eye, Heart, Plus } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useToast } from '../hooks/useToast';
import { useWishlist } from '../hooks/useWishlist';
import { ProductCard } from './ProductCard';
import { PriceTag } from './ui/PriceTag';
import { RatingStars } from './ui/RatingStars';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80';

function ProductListRow({ product, onSelectProduct }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const [added, setAdded] = useState(false);

  const wishlisted = isInWishlist(product.id);
  const isOutOfStock = product.stock === 0;

  const handleAdd = () => {
    if (isOutOfStock) return;
    addToCart(product);
    setAdded(true);
    showToast(`Added ${product.name} to cart`);
    setTimeout(() => setAdded(false), 1100);
  };

  return (
    <article className="flex flex-col gap-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs transition hover:shadow-md sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
      <Link
        to={`/product/${product.id}`}
        className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:w-48 dark:bg-slate-800"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className={`h-full w-full object-cover ${
            isOutOfStock ? 'opacity-60 grayscale-[35%]' : ''
          }`}
        />
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-indigo-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            {product.category}
          </span>
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="mt-0.5 text-base font-bold text-slate-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400">
              {product.name}
            </h3>
          </Link>
          <div className="mt-1">
            <RatingStars
              rating={product.rating}
              reviewCount={product.reviewCount ?? product.reviews?.length ?? 0}
            />
          </div>
          {product.description && (
            <p className="mt-2 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
              {product.description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <PriceTag
            price={product.price}
            originalPrice={product.originalPrice}
            discountPercent={product.discountPercent}
          />

          <div className="flex items-center gap-2">
            {onSelectProduct && (
              <button
                type="button"
                onClick={() => onSelectProduct(product.id)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Eye className="h-3.5 w-3.5" />
                Quick View
              </button>
            )}
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-pressed={wishlisted}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`rounded-xl border p-2 transition ${
                wishlisted
                  ? 'border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-900 dark:bg-rose-950/60'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Heart className={`h-4 w-4 ${wishlisted ? 'fill-rose-500' : ''}`} />
            </button>
            <button
              type="button"
              disabled={isOutOfStock}
              onClick={handleAdd}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition ${
                isOutOfStock
                  ? 'cursor-not-allowed bg-slate-300 text-slate-600 dark:bg-slate-800 dark:text-slate-500'
                  : added
                    ? 'bg-emerald-600'
                    : 'bg-slate-900 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500'
              }`}
            >
              {isOutOfStock ? (
                'Out of Stock'
              ) : added ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Added
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products, viewMode = 'grid', onSelectProduct }) {
  if (viewMode === 'list') {
    return (
      <div className="space-y-4">
        {products.map((product) => (
          <ProductListRow
            key={product.id}
            product={product}
            onSelectProduct={onSelectProduct}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onSelectProduct={onSelectProduct}
        />
      ))}
    </div>
  );
}
