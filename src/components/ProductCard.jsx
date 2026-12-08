import { Check, Heart, Plus, Star } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';

export function ProductCard({ product, onSelectProduct }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [added, setAdded] = useState(false);

  const wishlisted = isInWishlist(product.id);
  const reviewCount = product.reviews?.length ?? 0;
  const rating = product.rating ?? 4.5;

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1100);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <button
          type="button"
          onClick={() => onSelectProduct?.(product.id)}
          className="block h-full w-full text-left"
          aria-label={`View details and reviews for ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </button>

        {product.category && (
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-700 shadow-xs backdrop-blur-xs">
            {product.category}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className={`absolute top-3 right-3 rounded-full p-2 shadow-xs backdrop-blur-xs transition active:scale-90 ${
            wishlisted
              ? 'bg-rose-50 text-rose-500'
              : 'bg-white/90 text-slate-500 hover:text-rose-500'
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-rose-500' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <button
            type="button"
            onClick={() => onSelectProduct?.(product.id)}
            className="text-left"
          >
            <h3 className="line-clamp-2 text-base font-semibold text-slate-900 transition group-hover:text-indigo-600">
              {product.name}
            </h3>
          </button>

          <button
            type="button"
            onClick={() => onSelectProduct?.(product.id)}
            className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-indigo-600"
          >
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-slate-800">
              {rating.toFixed(1)}
            </span>
            <span className="text-slate-400">
              ({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})
            </span>
          </button>

          <div className="mt-2 flex items-baseline gap-2">
            <p className="text-lg font-bold text-slate-900">
              ${product.price.toFixed(2)}
            </p>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="text-xs font-medium text-slate-400 line-through">
                ${product.oldPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition active:scale-[0.98] ${
            added
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-900 text-white hover:bg-indigo-600'
          }`}
        >
          {added ? (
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
