import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Gift,
  Headphones,
  Mail,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useLenis } from '../hooks/useLenis';
import { useProducts } from '../hooks/useProducts';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';
import { categoryToSlug, formatCurrency } from '../utils/formatCurrency';
import {
  BellsOrnament,
  FestiveStarOrnament,
  WreathOrnament,
} from './campaigns/ChristmasOrnaments';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80';

export function RevealSection({ children, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-section ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

const CATEGORY_TILES = [
  {
    name: 'Electronics',
    subtitle: 'Monitors, SSDs & Smart Tech',
    image:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80',
    span: 'md:col-span-2 md:row-span-2 min-h-[280px] md:min-h-[360px]',
  },
  {
    name: 'Audio',
    subtitle: 'Headphones & Speakers',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80',
    span: 'md:col-span-2 min-h-[170px]',
  },
  {
    name: 'Fashion',
    subtitle: 'Apparel & Carry',
    image:
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=700&q=80',
    span: 'min-h-[170px]',
  },
  {
    name: 'Home & Kitchen',
    subtitle: 'Cookware & Decor',
    image:
      'https://images.unsplash.com/photo-1556909128-2293de4be38e?auto=format&fit=crop&w=700&q=80',
    span: 'min-h-[170px]',
  },
  {
    name: 'Beauty',
    subtitle: 'Skincare & Scents',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80',
    span: 'min-h-[170px]',
  },
  {
    name: 'Sports',
    subtitle: 'Training & Recovery',
    image:
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=700&q=80',
    span: 'min-h-[170px]',
  },
  {
    name: 'Photography',
    subtitle: 'Cameras & Lenses',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80',
    span: 'md:col-span-2 min-h-[170px]',
  },
];

export function ShopByCategory() {
  const { isChristmas, activeCampaign } = useTheme();
  const seasonalSubtitles = isChristmas
    ? activeCampaign?.content?.categorySubtitles
    : null;

  return (
    <section aria-labelledby="shop-by-category-heading">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span
            className={`text-xs font-bold tracking-wider uppercase ${
              isChristmas ? 'text-[#B91C2C]' : 'text-blue-600'
            }`}
          >
            {isChristmas
              ? activeCampaign?.content?.categorySectionEyebrow
              : 'Browse Departments'}
          </span>
          <h2
            id="shop-by-category-heading"
            className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--sk-text)] sm:text-3xl"
          >
            {isChristmas
              ? activeCampaign?.content?.categorySectionTitle
              : 'Shop by Category'}
          </h2>
        </div>
        <Link
          to="/shop"
          className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:underline ${
            isChristmas ? 'text-[#176B45]' : 'text-blue-600'
          }`}
        >
          All Categories <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {CATEGORY_TILES.map(({ name, subtitle, image, span }) => (
          <Link
            key={name}
            to={`/category/${categoryToSlug(name)}`}
            className={`group relative flex flex-col justify-end overflow-hidden rounded-2xl bg-slate-900 p-5 shadow-xs ${span}`}
          >
            <img
              src={image}
              alt={name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-t ${
                isChristmas
                  ? 'from-[#104B32]/90 via-[#104B32]/30 to-transparent'
                  : 'from-slate-950/85 via-slate-950/30 to-transparent'
              }`}
            />
            <div className="relative z-10">
              <p className="text-[11px] font-medium text-white/80">
                {seasonalSubtitles?.[name] || subtitle}
              </p>
              <div className="mt-0.5 flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-white">{name}</h3>
                <ArrowRight className="h-4 w-4 shrink-0 text-white/80 transition group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function FeaturedCollection({ products = [], onQuickView }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const { isChristmas, activeCampaign } = useTheme();

  if (products.length === 0) return null;
  const featuredItems = products.slice(0, 4);
  const seasonal = isChristmas
    ? activeCampaign?.content?.featuredCollection
    : null;

  return (
    <section aria-labelledby="featured-collection-heading">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span
            className={`text-xs font-bold tracking-wider uppercase ${
              isChristmas ? 'text-[#B91C2C]' : 'text-blue-600'
            }`}
          >
            {seasonal?.eyebrow || 'Featured Collection'}
          </span>
          <h2
            id="featured-collection-heading"
            className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--sk-text)] sm:text-3xl"
          >
            {seasonal?.title || 'The 2026 Tech & Lifestyle Edit'}
          </h2>
        </div>
        <Link
          to="/category/electronics"
          className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:underline ${
            isChristmas ? 'text-[#176B45]' : 'text-blue-600'
          }`}
        >
          Explore Collection <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Large Promotional Visual */}
        <Link
          to="/category/electronics"
          className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl bg-slate-950 p-7 text-white lg:col-span-5"
        >
          <img
            src={
              seasonal?.bannerImage ||
              'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=80'
            }
            alt={seasonal?.bannerTitle || '2026 Tech & Lifestyle Edit'}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-t ${
              isChristmas
                ? 'from-[#104B32] via-[#104B32]/40 to-transparent'
                : 'from-slate-950 via-slate-950/40 to-transparent'
            }`}
          />
          <div className="relative z-10">
            {isChristmas && (
              <FestiveStarOrnament className="mb-2 h-5 w-5 opacity-90" />
            )}
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold text-white ${
                isChristmas ? 'bg-[#B91C2C]' : 'bg-blue-600'
              }`}
            >
              {isChristmas ? (
                <Gift className="h-3 w-3" />
              ) : (
                <Sparkles className="h-3 w-3" />
              )}
              {isChristmas ? 'Holiday Edit' : 'New Season'}
            </span>
            <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              {seasonal?.bannerTitle || 'Upgrade Your Daily Setup'}
            </h3>
            <p className="mt-2 text-sm text-white/85">
              {seasonal?.bannerSubtitle ||
                'Precision monitors, wireless audio, and smart carry built to work together seamlessly.'}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-slate-100">
              {seasonal?.bannerCta || 'Shop the Edit'}{' '}
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>

        {/* Right: 2x2 Featured Product Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {featuredItems.map((item) => (
            <div
              key={item.id}
              className={`group flex flex-col justify-between rounded-2xl border p-4 transition hover:bg-white hover:shadow-md ${
                isChristmas
                  ? 'border-[#E5E7EB] bg-[#F7F9F7] hover:border-[#176B45]/40'
                  : 'border-slate-200/80 bg-slate-50/70 hover:border-blue-200'
              }`}
            >
              <div className="flex gap-4">
                <Link
                  to={`/product/${item.id}`}
                  className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-white"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <span
                    className={`text-[11px] font-semibold ${
                      isChristmas ? 'text-[#176B45]' : 'text-blue-600'
                    }`}
                  >
                    {item.category}
                  </span>
                  <Link to={`/product/${item.id}`} className="block">
                    <h3 className="mt-0.5 line-clamp-2 text-sm font-bold text-[var(--sk-text)] group-hover:text-[var(--sk-accent)]">
                      {item.name}
                    </h3>
                  </Link>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-base font-extrabold text-[var(--sk-text)]">
                      {formatCurrency(item.price)}
                    </span>
                    {item.originalPrice && item.originalPrice > item.price && (
                      <span className="text-xs text-slate-400 line-through">
                        {formatCurrency(item.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(item);
                    showToast(`Added ${item.name} to cart`);
                  }}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold text-white transition ${
                    isChristmas
                      ? 'bg-[#B91C2C] hover:bg-[#991B1B]'
                      : 'bg-slate-900 hover:bg-blue-600'
                  }`}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add to Cart
                </button>
                {onQuickView && (
                  <button
                    type="button"
                    onClick={() => onQuickView(item.id)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Quick View
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HorizontalProductRow({
  title,
  subtitle,
  products,
  onQuickView,
}) {
  if (!products || products.length === 0) return null;

  return (
    <section aria-label={title}>
      <div className="mb-5 flex items-baseline justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[var(--sk-text)] sm:text-2xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-sm text-[var(--sk-text-muted)]">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div
        data-lenis-prevent-wheel
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="group w-52 shrink-0 snap-start overflow-hidden rounded-2xl border border-[var(--sk-border)] bg-white text-left shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md sm:w-56"
          >
            <Link
              to={`/product/${product.id}`}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-100"
            >
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </Link>
            <div className="p-3.5">
              <span className="text-[11px] font-medium text-[var(--sk-accent)]">
                {product.category}
              </span>
              <Link to={`/product/${product.id}`} className="block">
                <h3 className="mt-0.5 line-clamp-1 text-sm font-semibold text-[var(--sk-text)] group-hover:text-[var(--sk-accent)]">
                  {product.name}
                </h3>
              </Link>
              <div className="mt-1.5 flex items-center justify-between">
                <span className="text-sm font-bold text-[var(--sk-text)]">
                  {formatCurrency(product.price)}
                </span>
                {onQuickView && (
                  <button
                    type="button"
                    onClick={() => onQuickView(product.id)}
                    className="text-[11px] font-semibold text-[var(--sk-accent)] hover:underline"
                  >
                    Quick View
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const EXPERIENCE_ITEMS = [
  {
    icon: Sparkles,
    title: 'Curated Quality',
    desc: 'Every product is vetted for build quality, performance, and everyday reliability.',
  },
  {
    icon: Truck,
    title: 'Free Express Dispatch',
    desc: 'Complimentary tracked shipping on all orders over $50.',
  },
  {
    icon: RotateCcw,
    title: '30-Day Free Returns',
    desc: 'Try it at home with zero-hassle exchanges and fast refunds.',
  },
  {
    icon: Headphones,
    title: '24/7 Expert Support',
    desc: 'Real product specialists ready to help whenever you need.',
  },
];

export function BrandExperienceSection() {
  const { isChristmas } = useTheme();

  return (
    <section
      aria-labelledby="brand-exp-heading"
      className={`py-14 transition-colors duration-300 ${
        isChristmas ? 'bg-[#F7F9F7]' : 'bg-slate-50'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span
              className={`text-xs font-bold tracking-wider uppercase ${
                isChristmas ? 'text-[#B91C2C]' : 'text-blue-600'
              }`}
            >
              Why ShopKart
            </span>
            <h2
              id="brand-exp-heading"
              className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--sk-text)] sm:text-3xl"
            >
              Built Around a Better Shopping Experience
            </h2>
          </div>
          <Link
            to="/about"
            className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:underline ${
              isChristmas ? 'text-[#176B45]' : 'text-blue-600'
            }`}
          >
            Learn More <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE_ITEMS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-[var(--sk-border)] bg-white p-6 shadow-2xs"
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                  isChristmas
                    ? 'bg-[#176B45]/10 text-[#176B45]'
                    : 'bg-blue-50 text-blue-600'
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-bold text-[var(--sk-text)]">
                {title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--sk-text-muted)]">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustBadges() {
  return (
    <section
      aria-label="Store guarantees"
      className="grid grid-cols-2 gap-4 rounded-2xl border border-[var(--sk-border)] bg-[var(--sk-bg-alt)] p-6 lg:grid-cols-4"
    >
      {[
        { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50' },
        { icon: RotateCcw, title: '30-Day Returns', desc: 'Hassle-free exchanges' },
        { icon: ShieldCheck, title: 'Secure Payments', desc: '256-bit encrypted' },
        { icon: Headphones, title: '24/7 Support', desc: 'Dedicated care' },
      ].map(({ icon: Icon, title, desc }) => (
        <div key={title} className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--sk-accent-soft)] text-[var(--sk-accent)]">
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-[var(--sk-text)]">{title}</h3>
            <p className="text-xs text-[var(--sk-text-muted)]">{desc}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export function CustomerTestimonials() {
  const { products } = useProducts();
  const { isChristmas } = useTheme();

  // Use genuine reviews from the product catalog (no fabricated testimonials)
  const realReviews = useMemo(() => {
    const collected = [];
    for (const product of products) {
      if (!product.reviews?.length) continue;
      for (const rev of product.reviews) {
        collected.push({
          id: `${product.id}-${rev.id}`,
          author: rev.author,
          rating: rev.rating,
          comment: rev.comment,
          productId: product.id,
          productName: product.name,
        });
      }
    }
    return collected.slice(0, 3);
  }, [products]);

  if (realReviews.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-heading">
      <div className="mb-8 text-center">
        <span
          className={`text-xs font-bold tracking-wider uppercase ${
            isChristmas ? 'text-[#B91C2C]' : 'text-blue-600'
          }`}
        >
          Customer Reviews
        </span>
        <h2
          id="testimonials-heading"
          className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--sk-text)] sm:text-3xl"
        >
          What Shoppers Are Saying
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {realReviews.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-[var(--sk-border)] bg-white p-6 shadow-2xs"
          >
            <div>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`h-4 w-4 ${
                      s <= item.rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--sk-text)]">
                &ldquo;{item.comment}&rdquo;
              </p>
            </div>
            <div className="mt-5 flex items-center gap-3 border-t border-[var(--sk-border)] pt-4">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                  isChristmas ? 'bg-[#176B45]' : 'bg-blue-600'
                }`}
              >
                {item.author[0]}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[var(--sk-text)]">
                  {item.author}
                </p>
                <Link
                  to={`/product/${item.productId}`}
                  className="block truncate text-xs text-[var(--sk-accent)] hover:underline"
                >
                  {item.productName}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function NewsletterSection() {
  const { showToast } = useToast();
  const { isChristmas, activeCampaign } = useTheme();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const seasonal = isChristmas ? activeCampaign?.content?.newsletter : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    showToast('Subscribed! Use code WELCOME10 for 10% off.');
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className={`relative overflow-hidden rounded-3xl px-6 py-10 text-white transition-colors duration-300 sm:px-10 sm:py-12 ${
        isChristmas
          ? 'bg-gradient-to-r from-[#B91C2C] via-[#A31624] to-[#881320]'
          : 'bg-slate-950'
      }`}
    >
      {isChristmas && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <WreathOrnament className="absolute -top-2 -left-2 hidden h-16 w-16 opacity-85 sm:block" />
          <BellsOrnament className="absolute right-4 bottom-2 hidden h-12 w-12 opacity-85 sm:block" />
          <FestiveStarOrnament className="absolute top-4 right-16 hidden h-5 w-5 opacity-75 md:block" />
        </div>
      )}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 lg:flex-row">
        <div className="text-center lg:text-left">
          <span
            className={`text-xs font-bold tracking-wider uppercase ${
              isChristmas ? 'text-[#FCEBED]' : 'text-blue-400'
            }`}
          >
            {seasonal?.eyebrow || 'Stay Updated'}
          </span>
          <h2
            id="newsletter-heading"
            className="mt-1 text-xl font-extrabold tracking-tight sm:text-2xl"
          >
            {seasonal?.title || 'Get 10% Off Your First Order'}
          </h2>
          <p className="mt-1 text-sm text-white/80">
            {seasonal?.subtitle ||
              'Subscribe for new product drops, flash deals, and exclusive codes.'}
          </p>
        </div>

        {subscribed ? (
          <div className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-3 text-sm font-semibold text-white">
            <CheckCircle2 className="h-5 w-5 text-emerald-300" />
            Subscribed! Use code WELCOME10 at checkout.
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="w-full max-w-md">
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="w-full rounded-xl border border-white/20 bg-white/10 py-3 pr-4 pl-10 text-sm text-white placeholder-white/60 outline-none focus:border-white"
                />
              </div>
              <button
                type="submit"
                className={`rounded-xl px-6 py-3 text-sm font-semibold transition active:scale-[0.98] ${
                  isChristmas
                    ? 'bg-white text-[#B91C2C] shadow-sm hover:bg-[#FCEBED]'
                    : 'bg-blue-600 text-white hover:bg-blue-500'
                }`}
              >
                Subscribe
              </button>
            </div>
            {error && (
              <p className="mt-2 text-xs font-medium text-[#FCEBED]">{error}</p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

export function BackToTopButton() {
  const { showBackToTop, scrollTo } = useLenis();

  if (!showBackToTop) return null;

  return (
    <button
      type="button"
      onClick={() => scrollTo(0)}
      aria-label="Back to top"
      className="fixed right-5 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--sk-accent)] text-white shadow-lg transition hover:bg-[var(--sk-accent-hover)] active:scale-95"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
