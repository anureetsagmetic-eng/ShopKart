import { Check, Eye, Heart, Plus, Star } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useToast } from '../hooks/useToast';
import { useWishlist } from '../hooks/useWishlist';
import { formatCurrency } from '../utils/formatCurrency';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80';

const BADGE_STYLES = {
  'Best Seller': 'bg-indigo-600 text-white',
  New: 'bg-emerald-600 text-white',
  'Hot Deal': 'bg-rose-600 text-white',
};

export function ProductCard({ product, onSelectProduct }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const [added, setAdded] = useState(false);

  const wishlisted = isInWishlist(product.id);
  const reviewCount = product.reviewCount ?? product.reviews?.length ?? 0;
  const hasReviews = reviewCount > 0 && product.rating !== null;
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 3;

  const handleAdd = () => {
    if (isOutOfStock) return;
    addToCart(product);
    setAdded(true);
    showToast(`Added ${product.name} to cart`);
    setTimeout(() => setAdded(false), 1100);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    showToast(
      wishlisted ? 'Removed from wishlist' : `Saved ${product.name} to wishlist`,
      { type: 'info' }
    );
  };

  const handleOpenQuickView = (e) => {
    e?.preventDefault();
    onSelectProduct?.(product.id);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <Link
          to={`/product/${product.id}`}
          className="block h-full w-full"
          aria-label={product.name}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
            className={`h-full w-full object-cover transition duration-300 group-hover:scale-105 ${
              isOutOfStock ? 'opacity-60 grayscale-[35%]' : ''
            }`}
          />
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 flex flex-col items-start gap-1.5">
          {product.badge && (
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-xs ${
                BADGE_STYLES[product.badge] || 'bg-slate-900 text-white'
              }`}
            >
              {product.badge}
            </span>
          )}
          {product.category && (
            <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-medium text-slate-700 shadow-xs backdrop-blur-xs">
              {product.category}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-pressed={wishlisted}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className={`absolute top-3 right-3 rounded-full p-2 shadow-xs backdrop-blur-xs transition active:scale-90 ${
            wishlisted
              ? 'bg-rose-50 text-rose-600'
              : 'bg-white/90 text-slate-600 hover:text-rose-600'
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-rose-500' : ''}`} />
        </button>

        {onSelectProduct && (
          <button
            type="button"
            onClick={handleOpenQuickView}
            aria-label={`Quick view ${product.name}`}
            className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-800 opacity-0 shadow-xs backdrop-blur-xs transition group-hover:opacity-100 hover:bg-white"
          >
            <Eye className="h-3 w-3" />
            Quick View
          </button>
        )}

        {isOutOfStock && (
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-slate-900/90 px-2.5 py-1 text-xs font-semibold text-white">
            Out of Stock
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="line-clamp-2 text-base font-semibold text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
              {product.name}
            </h3>
          </Link>

          <Link
            to={`/product/${product.id}`}
            className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400"
          >
            {hasReviews ? (
              <>
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  ({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})
                </span>
              </>
            ) : (
              <span className="text-slate-500 dark:text-slate-400">
                No reviews yet
              </span>
            )}
          </Link>

          <div className="mt-2 flex flex-wrap items-baseline gap-2">
            <p className="text-lg font-bold text-slate-900 dark:text-white">
              {formatCurrency(product.price)}
            </p>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs font-medium text-slate-500 line-through dark:text-slate-400">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
            {product.discountPercent > 0 && (
              <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                {product.discountPercent}% OFF
              </span>
            )}
          </div>

          {isLowStock && (
            <p className="mt-1.5 text-xs font-semibold text-rose-600">
              Only {product.stock} left!
            </p>
          )}
        </div>

        <button
          type="button"
          disabled={isOutOfStock}
          onClick={handleAdd}
          className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition active:scale-[0.98] ${
            isOutOfStock
              ? 'cursor-not-allowed bg-slate-200 text-slate-500'
              : added
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-900 text-white hover:bg-indigo-600'
          }`}
        >
          {isOutOfStock ? (
            'Out of Stock'
          ) : added ? (
            <>
              <Check className="h-4 w-4" />
              Added to Cart
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </article>
  );
}
