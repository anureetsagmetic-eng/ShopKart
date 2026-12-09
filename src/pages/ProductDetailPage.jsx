import {
  Check,
  Heart,
  MapPin,
  PackageX,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ProductQuickView } from '../components/ProductQuickView';
import { HorizontalProductRow } from '../components/StorefrontSections';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EmptyState } from '../components/ui/EmptyState';
import { PriceTag } from '../components/ui/PriceTag';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { RatingStars } from '../components/ui/RatingStars';
import { Skeleton } from '../components/ui/Skeleton';
import { Tabs } from '../components/ui/Tabs';
import { catalogProducts } from '../data/products';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { usePageMeta } from '../hooks/usePageMeta';
import { useProducts } from '../hooks/useProducts';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { useToast } from '../hooks/useToast';
import { useWishlist } from '../hooks/useWishlist';
import { categoryToSlug, formatCurrency } from '../utils/formatCurrency';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80';

const COLOR_OPTIONS = [
  { name: 'Midnight Slate', hex: '#1e293b' },
  { name: 'Indigo', hex: '#4f46e5' },
  { name: 'Stone', hex: '#cbd5e1' },
];

const SIZE_OPTIONS = ['S', 'M', 'L', 'XL'];

export function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addReview } = useProducts();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { user } = useAuth();
  const { recentIds, recordView } = useRecentlyViewed();
  const { showToast } = useToast();

  const [isLoading, setIsLoading] = useState(true);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomPos, setZoomPos] = useState(null);
  const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0].name);
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState('');
  const [quickViewId, setQuickViewId] = useState(null);

  // Review form state
  const [revRating, setRevRating] = useState(5);
  const [revHover, setRevHover] = useState(0);
  const [revAuthor, setRevAuthor] = useState(user?.name || '');
  const [revComment, setRevComment] = useState('');
  const [revError, setRevError] = useState('');

  const product = useMemo(() => {
    const live = products.find((p) => String(p.id) === String(id));
    if (!live) return null;
    const enrichedStatic = catalogProducts.find((c) => c.id === live.id);
    return {
      ...enrichedStatic,
      ...live,
      images: live.images?.length
        ? live.images
        : enrichedStatic?.images || [live.image],
      specs: live.specs || enrichedStatic?.specs || {
        Category: live.category,
        Availability: live.stock === 0 ? 'Out of Stock' : 'In Stock',
        Warranty: '1-Year Standard Warranty',
      },
    };
  }, [products, id]);

  usePageMeta(
    product ? `${product.name} — ShopKart` : 'Product Not Found — ShopKart',
    product?.description || 'Explore product details and customer reviews on ShopKart.'
  );

  useEffect(() => {
    setIsLoading(true);
    setActiveImageIdx(0);
    setQuantity(1);
    setPincodeResult('');
    const t = setTimeout(() => setIsLoading(false), 180);
    if (product?.id) {
      recordView(product.id);
    }
    return () => clearTimeout(t);
  }, [id, product?.id, recordView]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id && p.category === product.category)
      .slice(0, 8);
  }, [products, product]);

  const recentlyViewedProducts = useMemo(
    () =>
      recentIds
        .filter((rid) => String(rid) !== String(id))
        .map((rid) => products.find((p) => p.id === rid))
        .filter(Boolean),
    [recentIds, products, id]
  );

  if (isLoading) {
    return (
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Skeleton className="aspect-square w-full rounded-3xl" />
          </div>
          <div className="space-y-4 lg:col-span-6">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16">
        <EmptyState
          icon={PackageX}
          title="Product not found"
          description="This item may have been removed or the link is incorrect."
          actionLabel="Browse Shop"
          actionTo="/shop"
        />
      </main>
    );
  }

  const images = product.images || [product.image];
  const activeImage = images[activeImageIdx] || product.image;
  const wishlisted = isInWishlist(product.id);
  const isOutOfStock = product.stock === 0;
  const reviews = product.reviews || [];
  const reviewCount = product.reviewCount ?? reviews.length;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity);
    showToast(`Added ${quantity} × ${product.name} to cart`);
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const handlePincodeCheck = (e) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    if (!/^\d{5,6}$/.test(cleaned)) {
      setPincodeResult('Enter a valid 5 or 6 digit postal/PIN code.');
      return;
    }
    setPincodeResult(
      `Estimated delivery to ${cleaned} in 2–4 business days. Free shipping eligible.`
    );
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!revComment.trim()) {
      setRevError('Please write a review before submitting.');
      return;
    }
    setRevError('');
    addReview(product.id, {
      author: revAuthor.trim() || user?.name || 'Verified Shopper',
      rating: revRating,
      comment: revComment,
    });
    setRevComment('');
    setRevRating(5);
    showToast('Review submitted!');
  };

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 space-y-12 px-4 py-8 pb-24 sm:px-6 lg:px-8 lg:pb-12">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Shop', to: '/shop' },
            {
              label: product.category,
              to: `/category/${categoryToSlug(product.category)}`,
            },
            { label: product.name },
          ]}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Image Gallery with hover zoom */}
          <div className="space-y-3 lg:col-span-6">
            <div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                setZoomPos({ x, y });
              }}
              onMouseLeave={() => setZoomPos(null)}
              className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-slate-900"
            >
              <img
                src={activeImage}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
                style={
                  zoomPos
                    ? {
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                        transform: 'scale(1.65)',
                      }
                    : undefined
                }
                className="h-full w-full cursor-zoom-in object-cover transition-transform duration-150"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white shadow-sm">
                  {product.badge}
                </span>
              )}
            </div>

            <div className="flex gap-3 overflow-x-auto pb-1">
              {images.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition ${
                    activeImageIdx === idx
                      ? 'border-indigo-600 ring-2 ring-indigo-600/20'
                      : 'border-slate-200 opacity-75 hover:opacity-100 dark:border-slate-700'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt=""
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
            <div>
              <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                {product.category}
              </span>

              <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {product.name}
              </h1>

              <div className="mt-2.5">
                <RatingStars
                  rating={product.rating}
                  reviewCount={reviewCount}
                  size="h-4 w-4"
                />
              </div>

              <div className="mt-4">
                <PriceTag
                  price={product.price}
                  originalPrice={product.originalPrice}
                  discountPercent={product.discountPercent}
                  size="lg"
                />
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Inclusive of all taxes · Free shipping on orders over $50
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {product.description}
              </p>

              {/* Color selector */}
              <div className="mt-5">
                <span className="text-xs font-bold tracking-wide text-slate-700 uppercase dark:text-slate-300">
                  Finish: {selectedColor}
                </span>
                <div className="mt-2 flex items-center gap-2.5">
                  {COLOR_OPTIONS.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      aria-label={`Select color ${c.name}`}
                      aria-pressed={selectedColor === c.name}
                      style={{ backgroundColor: c.hex }}
                      className={`h-8 w-8 rounded-full border-2 transition ${
                        selectedColor === c.name
                          ? 'scale-110 border-indigo-600 ring-2 ring-indigo-600/30'
                          : 'border-white shadow-xs dark:border-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Size selector for Fashion */}
              {product.category === 'Fashion' && (
                <div className="mt-5">
                  <span className="text-xs font-bold tracking-wide text-slate-700 uppercase dark:text-slate-300">
                    Size: {selectedSize}
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SIZE_OPTIONS.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        aria-pressed={selectedSize === sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`h-10 min-w-11 rounded-xl border px-3 text-xs font-bold transition ${
                          selectedSize === sz
                            ? 'border-indigo-600 bg-indigo-600 text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Stock & Quantity + CTAs */}
              <div className="mt-6 space-y-4 border-t border-slate-200 pt-5 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">
                    {isOutOfStock ? (
                      <span className="text-rose-600">Out of Stock</span>
                    ) : product.stock <= 3 ? (
                      <span className="text-rose-600">
                        Only {product.stock} left!
                      </span>
                    ) : (
                      <span className="text-emerald-700 dark:text-emerald-400">
                        In Stock · Ships today
                      </span>
                    )}
                  </span>

                  <QuantityStepper
                    value={quantity}
                    disabled={isOutOfStock}
                    max={product.stock || 99}
                    onDecrement={() => setQuantity((q) => Math.max(1, q - 1))}
                    onIncrement={() =>
                      setQuantity((q) => Math.min(product.stock || 99, q + 1))
                    }
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    disabled={isOutOfStock}
                    onClick={handleAddToCart}
                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98] ${
                      isOutOfStock
                        ? 'cursor-not-allowed bg-slate-300 text-slate-600 dark:bg-slate-800'
                        : 'bg-slate-900 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500'
                    }`}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                  </button>

                  <button
                    type="button"
                    disabled={isOutOfStock}
                    onClick={handleBuyNow}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Zap className="h-4 w-4" />
                    Buy Now
                  </button>

                  <button
                    type="button"
                    aria-pressed={wishlisted}
                    onClick={() => toggleWishlist(product)}
                    aria-label={
                      wishlisted ? 'Remove from wishlist' : 'Add to wishlist'
                    }
                    className={`inline-flex items-center justify-center rounded-xl border px-4 py-3.5 transition ${
                      wishlisted
                        ? 'border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-900 dark:bg-rose-950/60'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    <Heart
                      className={`h-5 w-5 ${wishlisted ? 'fill-rose-500' : ''}`}
                    />
                  </button>
                </div>
              </div>

              {/* Delivery Pincode Checker */}
              <form
                onSubmit={handlePincodeCheck}
                className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                  Check Delivery Availability
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter PIN / ZIP code (e.g. 94103)"
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
                  >
                    Check
                  </button>
                </div>
                {pincodeResult && (
                  <p className="mt-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {pincodeResult}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <Tabs
          activeTab={activeTab}
          onChange={setActiveTab}
          tabs={[
            { id: 'description', label: 'Description' },
            { id: 'specs', label: 'Specifications' },
            { id: 'reviews', label: `Reviews (${reviewCount})` },
            { id: 'shipping', label: 'Shipping & Returns' },
          ]}
        />

        <div className="mt-6">
          {activeTab === 'description' && (
            <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <p>{product.description}</p>
              <p>
                Every ShopKart item undergoes multi-point quality inspection and
                ships in recyclable protective packaging backed by our 30-day
                satisfaction guarantee.
              </p>
            </div>
          )}

          {activeTab === 'specs' && (
            <dl className="grid gap-3 sm:grid-cols-2">
              {Object.entries(product.specs || {}).map(([key, val]) => (
                <div
                  key={key}
                  className="flex justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm dark:bg-slate-800/60"
                >
                  <dt className="font-semibold text-slate-700 dark:text-slate-300">
                    {key}
                  </dt>
                  <dd className="text-slate-600 dark:text-slate-400">{val}</dd>
                </div>
              ))}
            </dl>
          )}

          {activeTab === 'reviews' && (
            <div className="grid gap-8 md:grid-cols-12">
              <form
                onSubmit={handleReviewSubmit}
                className="space-y-3 rounded-2xl border border-slate-200 p-5 md:col-span-5 dark:border-slate-800"
              >
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Write a Review
                </h3>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRevRating(star)}
                      onMouseEnter={() => setRevHover(star)}
                      onMouseLeave={() => setRevHover(0)}
                      aria-label={`Rate ${star} stars`}
                      className="p-0.5"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          star <= (revHover || revRating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300 dark:text-slate-700'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={revAuthor}
                  onChange={(e) => setRevAuthor(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <textarea
                  rows={3}
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  placeholder="Share your experience..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                {revError && (
                  <p className="text-xs font-medium text-rose-600">{revError}</p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-indigo-600 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  Submit Review
                </button>
              </form>

              <div className="space-y-4 md:col-span-7">
                {reviews.length === 0 ? (
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    No reviews yet. Be the first to review {product.name}!
                  </p>
                ) : (
                  reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-2xl border border-slate-200/80 p-4 dark:border-slate-800"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {rev.author}
                        </span>
                        <span className="text-xs text-slate-500">
                          {rev.date}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`h-3.5 w-3.5 ${
                              s <= rev.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-200 dark:text-slate-700'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                        {rev.comment}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
                <Truck className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                <h4 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  Fast Dispatch
                </h4>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Orders placed before 4 PM ship the same business day. Free
                  shipping over $50.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
                <RotateCcw className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                <h4 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  30-Day Free Returns
                </h4>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Return unused items in original packaging within 30 days for
                  a full refund.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
                <ShieldCheck className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                <h4 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  Buyer Protection
                </h4>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  All products include verified manufacturer warranty coverage.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <HorizontalProductRow
        title="You May Also Like"
        subtitle={`More curated picks in ${product.category}.`}
        products={relatedProducts}
        onQuickView={setQuickViewId}
      />

      {recentlyViewedProducts.length > 0 && (
        <HorizontalProductRow
          title="Recently Viewed"
          products={recentlyViewedProducts}
          onQuickView={setQuickViewId}
        />
      )}

      {/* Sticky mobile Add to Cart bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-slate-950/95">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Price</p>
          <p className="text-base font-bold text-slate-900 dark:text-white">
            {formatCurrency(product.price)}
          </p>
        </div>
        <button
          type="button"
          disabled={isOutOfStock}
          onClick={handleAddToCart}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm disabled:bg-slate-300"
        >
          <Check className="h-4 w-4" />
          {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>

      {quickViewId !== null && (
        <ProductQuickView
          productId={quickViewId}
          onClose={() => setQuickViewId(null)}
        />
      )}
    </main>
  );
}
