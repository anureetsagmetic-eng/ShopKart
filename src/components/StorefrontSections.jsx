import {
  ArrowRight,
  ArrowUp,
  Camera,
  CheckCircle2,
  Dumbbell,
  Headphones,
  Home as HomeIcon,
  Laptop,
  Mail,
  RotateCcw,
  ShieldCheck,
  Shirt,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS } from '../data/storefrontData';
import { useLenis } from '../hooks/useLenis';
import { useToast } from '../hooks/useToast';
import { categoryToSlug, formatCurrency } from '../utils/formatCurrency';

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
    icon: Laptop,
    color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400',
  },
  {
    name: 'Fashion',
    icon: Shirt,
    color: 'bg-rose-50 text-rose-600 dark:bg-rose-950/70 dark:text-rose-400',
  },
  {
    name: 'Audio',
    icon: Headphones,
    color: 'bg-sky-50 text-sky-600 dark:bg-sky-950/70 dark:text-sky-400',
  },
  {
    name: 'Home & Kitchen',
    icon: HomeIcon,
    color: 'bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-400',
  },
  {
    name: 'Beauty',
    icon: Sparkles,
    color: 'bg-pink-50 text-pink-600 dark:bg-pink-950/70 dark:text-pink-400',
  },
  {
    name: 'Sports',
    icon: Dumbbell,
    color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400',
  },
  {
    name: 'Photography',
    icon: Camera,
    color: 'bg-violet-50 text-violet-600 dark:bg-violet-950/70 dark:text-violet-400',
  },
];

export function ShopByCategory() {
  return (
    <section aria-labelledby="shop-by-category-heading">
      <div className="mb-5 flex items-end justify-between">
        <h2
          id="shop-by-category-heading"
          className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
        >
          Shop by Category
        </h2>
        <Link
          to="/shop"
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
        >
          View All <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {CATEGORY_TILES.map(({ name, icon: Icon, color }) => (
          <Link
            key={name}
            to={`/category/${categoryToSlug(name)}`}
            className="group flex flex-col items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white p-4 text-center shadow-2xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-full transition group-hover:scale-105 ${color}`}
            >
              <Icon className="h-5 w-5" />
            </span>
            <span className="text-xs font-semibold text-slate-800 group-hover:text-indigo-600 dark:text-slate-200 dark:group-hover:text-indigo-400">
              {name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

const BENTO_ITEMS = [
  {
    id: 'bento-tech',
    eyebrow: 'Workspace Edit',
    title: 'Flagship Electronics & 4K Displays',
    subtitle: 'Minimalist desks, SSDs & tactile keyboards',
    category: 'Electronics',
    image:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80',
    span: 'lg:col-span-6 lg:row-span-2 min-h-[280px] lg:min-h-[380px]',
  },
  {
    id: 'bento-fashion',
    eyebrow: 'Season Capsule',
    title: 'Modern Wardrobe',
    subtitle: 'Linen, denim & cashmere staples',
    category: 'Fashion',
    image:
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80',
    span: 'lg:col-span-6 min-h-[180px]',
  },
  {
    id: 'bento-kitchen',
    eyebrow: 'Culinary Craft',
    title: 'Home & Kitchen',
    subtitle: 'Cast iron & pour-over essentials',
    category: 'Home & Kitchen',
    image:
      'https://images.unsplash.com/photo-1556909128-2293de4be38e?auto=format&fit=crop&w=700&q=80',
    span: 'lg:col-span-3 min-h-[180px]',
  },
  {
    id: 'bento-beauty',
    eyebrow: 'Daily Rituals',
    title: 'Clean Beauty',
    subtitle: 'Botanical serums & scents',
    category: 'Beauty',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80',
    span: 'lg:col-span-3 min-h-[180px]',
  },
];

export function BentoCollections() {
  return (
    <section aria-labelledby="bento-heading">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h2
            id="bento-heading"
            className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
          >
            Curated Collections
          </h2>
          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
            Handpicked edits designed around how you live and work.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {BENTO_ITEMS.map((item) => (
          <Link
            key={item.id}
            to={`/category/${categoryToSlug(item.category)}`}
            className={`group relative flex flex-col justify-end overflow-hidden rounded-3xl bg-slate-900 p-6 shadow-sm ${item.span}`}
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
            <div className="relative z-10">
              <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-200 backdrop-blur-xs">
                {item.eyebrow}
              </span>
              <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-slate-200 sm:text-sm">
                {item.subtitle}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white group-hover:text-indigo-300">
                Shop Collection
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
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
      <div className="mb-4 flex items-baseline justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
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
            className="group w-52 shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md sm:w-56 dark:border-slate-800 dark:bg-slate-900"
          >
            <Link
              to={`/product/${product.id}`}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800"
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
              {product.badge && (
                <span className="absolute top-2.5 left-2.5 rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                  {product.badge}
                </span>
              )}
            </Link>
            <div className="p-3.5">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {product.category}
              </span>
              <Link to={`/product/${product.id}`} className="block">
                <h3 className="mt-0.5 line-clamp-1 text-sm font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  {product.name}
                </h3>
              </Link>
              <div className="mt-1.5 flex items-center justify-between">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {formatCurrency(product.price)}
                  </span>
                  {product.originalPrice &&
                    product.originalPrice > product.price && (
                      <span className="text-xs text-slate-500 line-through">
                        {formatCurrency(product.originalPrice)}
                      </span>
                    )}
                </div>
                {onQuickView && (
                  <button
                    type="button"
                    onClick={() => onQuickView(product.id)}
                    className="text-[11px] font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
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

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: 'Free Shipping',
    desc: 'On all orders over $50',
  },
  {
    icon: RotateCcw,
    title: '30-Day Returns',
    desc: 'Hassle-free exchanges',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payments',
    desc: '256-bit encrypted checkout',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    desc: 'Dedicated customer care',
  },
];

export function TrustBadges() {
  return (
    <section
      aria-label="Store guarantees"
      className="grid grid-cols-2 gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-900"
    >
      {TRUST_ITEMS.map(({ icon: Icon, title, desc }) => (
        <div key={title} className="flex items-center gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">{desc}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export function CustomerTestimonials() {
  return (
    <section aria-labelledby="testimonials-heading">
      <div className="mb-6 text-center">
        <h2
          id="testimonials-heading"
          className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
        >
          Loved by Thousands of Shoppers
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Verified reviews from our ShopKart community.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>
            <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {item.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {item.role}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const GALLERY_PHOTOS = [
  {
    id: 'ig-1',
    alt: 'Wireless headphones workspace setup',
    src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'ig-2',
    alt: 'Minimalist smart watch on wrist',
    src: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'ig-3',
    alt: 'Pour-over coffee ceramic mug',
    src: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'ig-4',
    alt: 'Classic denim jacket lookbook',
    src: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'ig-5',
    alt: 'Botanical vitamin C serum bottle',
    src: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'ig-6',
    alt: 'Mirrorless camera flatlay',
    src: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=500&q=80',
  },
];

export function InstagramGallery() {
  return (
    <section aria-labelledby="ig-gallery-heading">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="ig-gallery-heading"
            className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
          >
            <Camera className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            Styled by You
          </h2>
          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
            Tag <span className="font-semibold">@shopkart.store</span> to be
            featured in our community lookbook.
          </p>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
        >
          Shop the Look <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {GALLERY_PHOTOS.map((photo) => (
          <Link
            key={photo.id}
            to="/shop"
            className="group relative aspect-square overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 opacity-0 transition group-hover:opacity-100">
              <Camera className="h-6 w-6 text-white" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function NewsletterSection() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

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
      className="rounded-3xl bg-slate-900 px-6 py-10 text-white sm:px-10 sm:py-12 dark:border dark:border-slate-800"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 lg:flex-row">
        <div className="text-center lg:text-left">
          <h2
            id="newsletter-heading"
            className="text-xl font-bold tracking-tight sm:text-2xl"
          >
            Get 10% Off Your Next Order
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Subscribe for early access to flash deals, new arrivals, and
            curated picks.
          </p>
        </div>

        {subscribed ? (
          <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/20 px-4 py-3 text-sm font-semibold text-emerald-200">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            You are subscribed! Check your inbox for code WELCOME10.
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
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pr-4 pl-10 text-sm text-white placeholder-slate-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 active:scale-[0.98]"
              >
                Subscribe
              </button>
            </div>
            {error && (
              <p className="mt-2 text-xs font-medium text-rose-400">{error}</p>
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
      className="fixed right-5 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-900/25 transition hover:bg-indigo-700 active:scale-95"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
