import { Star } from 'lucide-react';

export function RatingStars({
  rating,
  reviewCount = 0,
  size = 'h-3.5 w-3.5',
  showCount = true,
}) {
  const hasReviews = reviewCount > 0 && rating !== null && rating !== undefined;

  if (!hasReviews) {
    return (
      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
        No reviews yet
      </span>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${size} ${
              star <= Math.round(rating)
                ? 'fill-amber-400 text-amber-400'
                : 'text-slate-200 dark:text-slate-700'
            }`}
          />
        ))}
      </div>
      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
        {Number(rating).toFixed(1)}
      </span>
      {showCount && (
        <span className="text-xs text-slate-500 dark:text-slate-400">
          ({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})
        </span>
      )}
    </div>
  );
}
