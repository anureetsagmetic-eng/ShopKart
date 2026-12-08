import { Heart, MessageSquare, Plus, Star, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { useProducts } from '../hooks/useProducts';
import { useWishlist } from '../hooks/useWishlist';

function StarRow({ rating, size = 'h-4 w-4' }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${size} ${
            star <= Math.round(rating)
              ? 'fill-amber-400 text-amber-400'
              : 'text-slate-200'
          }`}
        />
      ))}
    </div>
  );
}

export function ProductDetailModal({ productId, onClose }) {
  const { products, addReview } = useProducts();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { user } = useAuth();

  const product = products.find((p) => p.id === productId);

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [author, setAuthor] = useState(user?.name || '');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!product) return null;

  const reviews = product.reviews || [];
  const wishlisted = isInWishlist(product.id);

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => r.rating === star).length;
    const pct = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
    return { star, count, pct };
  });

  const handleSubmit = (e) => {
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
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
              {product.category}
            </span>
            <h2 className="line-clamp-1 text-lg font-bold text-slate-900">
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {product.name}
                </h3>
                <div className="mt-2 flex items-center gap-2">
                  <StarRow rating={product.rating} />
                  <span className="text-sm font-semibold text-slate-800">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="text-sm text-slate-500">
                    ({reviews.length}{' '}
                    {reviews.length === 1 ? 'review' : 'reviews'})
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-2.5">
                  <p className="text-2xl font-bold text-slate-900">
                    ${product.price.toFixed(2)}
                  </p>
                  {product.oldPrice && product.oldPrice > product.price && (
                    <span className="text-sm font-medium text-slate-400 line-through">
                      ${product.oldPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                {product.description && (
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {product.description}
                  </p>
                )}
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.98]"
                >
                  <Plus className="h-4 w-4" />
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label={
                    wishlisted ? 'Remove from wishlist' : 'Add to wishlist'
                  }
                  className={`inline-flex items-center justify-center rounded-xl border px-4 py-3 transition ${
                    wishlisted
                      ? 'border-rose-200 bg-rose-50 text-rose-600'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Heart
                    className={`h-5 w-5 ${wishlisted ? 'fill-rose-500' : ''}`}
                  />
                </button>
              </div>
            </div>
          </div>

          <hr className="my-8 border-slate-200" />

          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <h4 className="flex items-center gap-2 text-base font-bold text-slate-900">
                <MessageSquare className="h-4 w-4 text-indigo-600" />
                Customer Ratings
              </h4>

              <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50 p-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-slate-900">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="text-sm text-slate-500">out of 5</span>
                </div>
                <div className="mt-1">
                  <StarRow rating={product.rating} />
                </div>

                <div className="mt-4 space-y-2">
                  {ratingCounts.map(({ star, count, pct }) => (
                    <div key={star} className="flex items-center gap-2 text-xs">
                      <span className="w-8 font-medium text-slate-600">
                        {star} ★
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-amber-400"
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
                onSubmit={handleSubmit}
                className="mt-6 rounded-xl border border-slate-200 p-4"
              >
                <h5 className="text-sm font-bold text-slate-900">
                  Write a Review
                </h5>

                <div className="mt-3">
                  <span className="block text-xs font-medium text-slate-600">
                    Your Rating
                  </span>
                  <div className="mt-1 flex items-center gap-1">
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
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-3">
                  <label className="block text-xs font-medium text-slate-600">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Jane Doe"
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                <div className="mt-3">
                  <label className="block text-xs font-medium text-slate-600">
                    Review
                  </label>
                  <textarea
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your thoughts on quality, fit, or performance..."
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                {error && (
                  <p className="mt-2 text-xs font-medium text-rose-600">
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
                  className="mt-3 w-full rounded-xl bg-slate-900 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-600"
                >
                  Submit Review
                </button>
              </form>
            </div>

            <div className="md:col-span-7">
              <h4 className="text-base font-bold text-slate-900">
                Customer Reviews ({reviews.length})
              </h4>

              {reviews.length === 0 ? (
                <div className="mt-4 rounded-xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
                  No reviews yet. Be the first to review this product!
                </div>
              ) : (
                <div className="mt-4 space-y-4">
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-xl border border-slate-200/80 bg-white p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-900">
                          {rev.author}
                        </span>
                        <span className="text-xs text-slate-400">
                          {rev.date}
                        </span>
                      </div>
                      <div className="mt-1">
                        <StarRow rating={rev.rating} size="h-3.5 w-3.5" />
                      </div>
                      <p className="mt-2 text-sm text-slate-600">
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
