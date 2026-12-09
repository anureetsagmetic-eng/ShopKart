import {
  Check,
  Heart,
  MessageSquare,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CHRISTMAS_COLLECTION_PRODUCTS } from '../campaigns/christmas/collection';
import { applyChristmasDeal } from '../campaigns/christmas/deals';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { useLenis } from '../hooks/useLenis';
import { useProducts } from '../hooks/useProducts';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';
import { useWishlist } from '../hooks/useWishlist';
import { formatCurrency } from '../utils/formatCurrency';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80';

function StarRow({ rating, size = 'h-4 w-4' }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${size} ${
            star <= Math.round(rating)
              ? 'fill-orange-500 text-orange-500'
              : 'text-slate-200 dark:text-slate-700'
          }`}
        />
      ))}
    </div>
  );
}

export function ProductQuickView({ productId, onClose }) {
  const { products, addReview } = useProducts();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { user } = useAuth();
  const { stop, start } = useLenis();
  const { recordView } = useRecentlyViewed();
  const { isChristmas } = useTheme();
  const { showToast } = useToast();

  const rawProduct =
    products.find((p) => p.id === productId) ||
    (isChristmas
      ? CHRISTMAS_COLLECTION_PRODUCTS.find((p) => p.id === productId)
      : null);
  const product = applyChristmasDeal(rawProduct, isChristmas);

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [author, setAuthor] = useState(user?.name || '');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!productId) return;
    recordView(productId);
    stop();
    return () => start();
  }, [productId, recordView, stop, start]);

  if (!product) return null;

  const reviews = product.reviews || [];
  const reviewCount = reviews.length;
  const hasReviews = reviewCount > 0 && product.rating !== null;
  const wishlisted = isInWishlist(product.id);
  const isOutOfStock = product.stock === 0;

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => r.rating === star).length;
    const pct = reviewCount > 0 ? (count / reviewCount) * 100 : 0;
    return { star, count, pct };
  });

  const handleAdd = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity);
    setAdded(true);
    showToast(`Added ${quantity} × ${product.name} to cart`);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      setError('Please write a short review before submitting.');
      return;
    }
    setError('');
    addReview(product.id, {
      author: author.trim() || user?.name || 'Guest Shopper',
      rating,
      comment,
    });
    setComment('');
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-(--shadow-elevated) dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-900 dark:bg-slate-800 dark:text-slate-50">
              {product.category}
            </span>
            <h2 className="line-clamp-1 text-lg font-bold text-slate-900 dark:text-slate-50">
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div data-lenis-prevent className="overflow-y-auto p-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
                className="h-full w-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-3 left-3 rounded-md bg-slate-900 px-2.5 py-1 text-xs font-bold text-slate-50">
                  {product.badge}
                </span>
              )}
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                  {product.name}
                </h3>
                <div className="mt-2 flex items-center gap-2">
                  {hasReviews ? (
                    <>
                      <StarRow rating={product.rating} />
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                        {product.rating.toFixed(1)}
                      </span>
                      <span className="text-sm text-slate-500">
                        ({reviewCount}{' '}
                        {reviewCount === 1 ? 'review' : 'reviews'})
                      </span>
                    </>
                  ) : (
                    <span className="text-sm text-slate-500">
                      No reviews yet
                    </span>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
                  <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                    {formatCurrency(product.price)}
                  </p>
                  {product.originalPrice &&
                    product.originalPrice > product.price && (
                      <span className="text-sm font-medium text-slate-500 line-through">
                        {formatCurrency(product.originalPrice)}
                      </span>
                    )}
                  {product.discountPercent > 0 && (
                    <span className="rounded-md bg-orange-500/12 px-2 py-0.5 text-xs font-bold text-orange-500">
                      {product.discountPercent}% OFF
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {product.description ||
                    'Designed with quality materials for reliable everyday performance.'}
                </p>

                {isOutOfStock ? (
                  <p className="mt-3 text-xs font-semibold text-orange-500">
                    Currently out of stock
                  </p>
                ) : product.stock <= 3 ? (
                  <p className="mt-3 text-xs font-semibold text-orange-500">
                    Only {product.stock} left in stock!
                  </p>
                ) : (
                  <p className="mt-3 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    In stock &amp; ready to ship
                  </p>
                )}
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                    <button
                      type="button"
                      disabled={isOutOfStock}
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-2.5 text-slate-900 hover:bg-slate-100 disabled:opacity-40 dark:text-slate-50"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-bold text-slate-900 dark:text-slate-50">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      disabled={isOutOfStock}
                      onClick={() =>
                        setQuantity((q) =>
                          Math.min(product.stock || 99, q + 1)
                        )
                      }
                      aria-label="Increase quantity"
                      className="p-2.5 text-slate-900 hover:bg-slate-100 disabled:opacity-40 dark:text-slate-50"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={isOutOfStock}
                    onClick={handleAdd}
                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition active:scale-[0.98] ${
                      isOutOfStock
                        ? 'cursor-not-allowed bg-slate-100 text-slate-500'
                        : added
                          ? 'bg-emerald-600'
                          : 'bg-[var(--sk-accent)] hover:bg-[var(--sk-accent-hover)]'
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
                        <ShoppingCart className="h-4 w-4" />
                        Add to Cart
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-pressed={wishlisted}
                    aria-label={
                      wishlisted ? 'Remove from wishlist' : 'Add to wishlist'
                    }
                    className={`inline-flex items-center justify-center rounded-xl border p-3 transition ${
                      wishlisted
                        ? 'border-orange-500/40 bg-orange-500/10 text-orange-500'
                        : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800'
                    }`}
                  >
                    <Heart
                      className={`h-5 w-5 ${wishlisted ? 'fill-orange-500' : ''}`}
                    />
                  </button>
                </div>

                <Link
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="block text-center text-xs font-semibold text-[var(--sk-accent)] hover:underline"
                >
                  View Full Product Details →
                </Link>
              </div>
            </div>
          </div>

          <hr className="my-8 border-slate-200 dark:border-slate-800" />

          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <h4 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-50">
                <MessageSquare className="h-4 w-4 text-[var(--sk-accent)]" />
                Customer Ratings
              </h4>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                {hasReviews ? (
                  <>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-slate-900 dark:text-slate-50">
                        {product.rating.toFixed(1)}
                      </span>
                      <span className="text-sm text-slate-500">out of 5</span>
                    </div>
                    <div className="mt-1">
                      <StarRow rating={product.rating} />
                    </div>
                  </>
                ) : (
                  <p className="text-sm font-medium text-slate-500">
                    No reviews yet
                  </p>
                )}

                <div className="mt-4 space-y-2">
                  {ratingCounts.map(({ star, count, pct }) => (
                    <div key={star} className="flex items-center gap-2 text-xs">
                      <span className="w-8 font-medium text-slate-500">
                        {star} ★
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                        <div
                          className="h-full rounded-full bg-orange-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-6 text-right text-slate-500">
                        {count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <form
                onSubmit={handleSubmitReview}
                className="mt-6 rounded-xl border border-slate-200 p-4 dark:border-slate-800"
              >
                <h5 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                  Write a Review
                </h5>
                <div className="mt-3 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-0.5 transition hover:scale-110"
                      aria-label={`Rate ${star} stars`}
                    >
                      <Star
                        className={`h-5 w-5 ${
                          star <= (hoverRating || rating)
                            ? 'fill-orange-500 text-orange-500'
                            : 'text-slate-200 dark:text-slate-700'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your name"
                  className="mt-3 w-full rounded-lg border border-[var(--sk-border)] px-3 py-2 text-sm text-[var(--sk-text)] outline-none focus:border-[var(--sk-accent)]"
                />

                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your thoughts..."
                  className="mt-3 w-full rounded-lg border border-[var(--sk-border)] px-3 py-2 text-sm text-[var(--sk-text)] outline-none focus:border-[var(--sk-accent)]"
                />

                {error && (
                  <p className="mt-2 text-xs font-medium text-orange-500">
                    {error}
                  </p>
                )}
                {submitted && (
                  <p className="mt-2 text-xs font-medium text-emerald-600">
                    Thank you! Your review has been posted.
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-3 w-full rounded-xl bg-[var(--sk-accent)] py-2.5 text-xs font-semibold text-white transition hover:bg-[var(--sk-accent-hover)]"
                >
                  Submit Review
                </button>
              </form>
            </div>

            <div className="md:col-span-7">
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-50">
                Customer Reviews ({reviewCount})
              </h4>

              {reviewCount === 0 ? (
                <div className="mt-4 rounded-xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
                  No reviews yet. Be the first to review this product!
                </div>
              ) : (
                <div className="mt-4 space-y-4">
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-stone-900"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                          {rev.author}
                        </span>
                        <span className="text-xs text-slate-500">
                          {rev.date}
                        </span>
                      </div>
                      <div className="mt-1">
                        <StarRow rating={rev.rating} size="h-3.5 w-3.5" />
                      </div>
                      <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
