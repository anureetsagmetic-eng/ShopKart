import { Check, Eye, Gift, Heart, Plus, Star } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';
import { useWishlist } from '../hooks/useWishlist';
import { formatCurrency } from '../utils/formatCurrency';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80';

const STANDARD_BADGE_STYLES = {
  'Best Seller': 'bg-slate-900 text-white',
  New: 'bg-blue-600 text-white',
  'Hot Deal': 'bg-orange-500 text-white',
};

const CHRISTMAS_BADGE_STYLES = {
  'Festive Favourite': 'bg-[#176B45] text-white',
  'Holiday Pick': 'bg-[#B91C2C] text-white',
  'Perfect Gift': 'bg-[#B91C2C] text-white',
};

export function ProductCard({ product, onSelectProduct }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const { isChristmas, activeCampaign } = useTheme();
  const [added, setAdded] = useState(false);

  const wishlisted = isInWishlist(product.id);
  const reviewCount = product.reviewCount ?? product.reviews?.length ?? 0;
  const hasReviews = reviewCount > 0 && product.rating !== null;
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 3;
  const secondaryImage = product.images?.[1];

  const displayBadge =
    isChristmas && product.badge && activeCampaign?.features?.seasonalBadges
      ? activeCampaign.content?.badgeMap?.[product.badge] || product.badge
      : product.badge;

  const badgeStyle = isChristmas
    ? CHRISTMAS_BADGE_STYLES[displayBadge] || 'bg-[#176B45] text-white'
    : STANDARD_BADGE_STYLES[displayBadge] || 'bg-slate-900 text-white';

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

  return (
    <article
      className={`group flex flex-col rounded-2xl border bg-white p-3 shadow-(--shadow-soft) transition duration-200 hover:-translate-y-0.5 hover:shadow-(--shadow-elevated) ${
        isChristmas
          ? 'border-[#E5E7EB] hover:border-[#B91C2C]/40'
          : 'border-slate-200/70 hover:border-blue-200'
      }`}
    >
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl ${
          isChristmas ? 'bg-[#F7F9F7]' : 'bg-slate-100'
        }`}
      >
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
            className={`h-full w-full object-cover transition duration-500 ${
              secondaryImage
                ? 'group-hover:opacity-0'
                : 'group-hover:scale-105'
            } ${isOutOfStock ? 'opacity-60 grayscale-[35%]' : ''}`}
          />
          {secondaryImage && (
            <img
              src={secondaryImage}
              alt=""
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className={`absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:scale-105 group-hover:opacity-100 ${
                isOutOfStock ? 'grayscale-[35%]' : ''
              }`}
            />
          )}
        </Link>

        {/* Top-left Badges */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
          {displayBadge && (
            <span
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[10px] font-bold shadow-xs ${badgeStyle}`}
            >
              {isChristmas && <Gift className="h-2.5 w-2.5" />}
              {displayBadge}
            </span>
          )}
          {product.discountPercent > 0 && (
            <span
              className={`rounded-lg px-2 py-0.5 text-[10px] font-bold text-white shadow-xs ${
                isChristmas ? 'bg-[#B91C2C]' : 'bg-orange-500'
              }`}
            >
              -{product.discountPercent}%
            </span>
          )}
        </div>

        {/* Top-right Wishlist Heart */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-pressed={wishlisted}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className={`absolute top-2.5 right-2.5 rounded-full p-2 shadow-xs backdrop-blur-xs transition active:scale-90 ${
            wishlisted
              ? isChristmas
                ? 'bg-[#FCEBED] text-[#B91C2C]'
                : 'bg-orange-50 text-orange-600'
              : 'bg-white/90 text-slate-600 hover:text-[var(--sk-accent)]'
          }`}
        >
          <Heart
            className={`h-4 w-4 ${
              wishlisted
                ? isChristmas
                  ? 'fill-[#B91C2C]'
                  : 'fill-orange-500'
                : ''
            }`}
          />
        </button>

        {/* Bottom-right Quick View hover pill */}
        {onSelectProduct && (
          <button
            type="button"
            onClick={() => onSelectProduct(product.id)}
            aria-label={`Quick view ${product.name}`}
            className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-slate-800 opacity-0 shadow-xs backdrop-blur-xs transition group-hover:opacity-100 hover:bg-white"
          >
            <Eye className="h-3 w-3" />
            Quick View
          </button>
        )}

        {isOutOfStock && (
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-lg bg-slate-900/90 px-2.5 py-1 text-[11px] font-semibold text-white">
            Out of Stock
          </span>
        )}
      </div>

      {/* Info & Compact Purchase Row */}
      <div className="flex flex-1 flex-col justify-between px-1.5 pt-3.5 pb-1">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              className={`text-[11px] font-semibold tracking-wide uppercase ${
                isChristmas ? 'text-[#176B45]' : 'text-blue-600'
              }`}
            >
              {product.category}
            </span>
            <Link
              to={`/product/${product.id}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[var(--sk-accent)]"
            >
              {hasReviews ? (
                <>
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-[var(--sk-text)]">
                    {product.rating.toFixed(1)}
                  </span>
                  <span>({reviewCount})</span>
                </>
              ) : (
                <span>No reviews</span>
              )}
            </Link>
          </div>

          <Link to={`/product/${product.id}`} className="block">
            <h3 className="mt-1 line-clamp-2 text-sm font-bold text-[var(--sk-text)] transition group-hover:text-[var(--sk-accent)] sm:text-base">
              {product.name}
            </h3>
          </Link>

          {isLowStock && (
            <p
              className={`mt-1 text-xs font-semibold ${
                isChristmas ? 'text-[#B91C2C]' : 'text-orange-600'
              }`}
            >
              Only {product.stock} left!
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap items-baseline gap-1.5">
            <p className="text-base font-extrabold text-[var(--sk-text)] sm:text-lg">
              {formatCurrency(product.price)}
            </p>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs font-medium text-slate-400 line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={isOutOfStock}
            onClick={handleAdd}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition active:scale-95 ${
              isOutOfStock
                ? 'cursor-not-allowed bg-slate-100 text-slate-400'
                : added
                  ? 'bg-[#176B45] text-white'
                  : isChristmas
                    ? 'bg-[#B91C2C] text-white hover:bg-[#991B1B]'
                    : 'bg-slate-900 text-white hover:bg-blue-600'
            }`}
          >
            {isOutOfStock ? (
              'Sold Out'
            ) : added ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Added
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
