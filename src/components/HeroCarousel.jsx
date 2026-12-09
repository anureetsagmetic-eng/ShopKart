import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gift,
  Plus,
  Sparkles,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HERO_SLIDES } from '../data/storefrontData';
import {
  BaubleOrnament,
  CandyCaneOrnament,
  FestiveStarOrnament,
  SantaOrnament,
  WreathOrnament,
} from './campaigns/ChristmasOrnaments';
import { useCart } from '../hooks/useCart';
import { useProducts } from '../hooks/useProducts';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';
import { categoryToSlug, formatCurrency } from '../utils/formatCurrency';

const FEATURED_HERO_PRODUCT_IDS = [41, 3, 60, 65];

export function HeroCarousel() {
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const { isChristmas, activeCampaign } = useTheme();

  const slides =
    isChristmas && activeCampaign?.content?.heroSlides?.length
      ? activeCampaign.content.heroSlides
      : HERO_SLIDES;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const safeIndex = activeIndex % slides.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [isChristmas]);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, nextSlide]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const activeSlide = slides[safeIndex];
  const featuredProduct =
    products.find((p) => p.id === FEATURED_HERO_PRODUCT_IDS[safeIndex]) ||
    products[0];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured promotions"
      tabIndex={0}
      data-lenis-prevent-wheel
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`relative w-full overflow-hidden border-b outline-none transition-colors duration-300 ${
        isChristmas
          ? 'border-[#991B1B] bg-gradient-to-br from-[#B91C2C] via-[#9E1624] to-[#7F121D] text-white'
          : 'border-slate-200/80 bg-gradient-to-br from-slate-50 via-white to-blue-50/70 text-slate-950'
      }`}
    >
      {isChristmas && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <BaubleOrnament
            color="#176B45"
            className="absolute -top-1 right-10 hidden h-20 w-14 opacity-90 sm:block"
          />
          <BaubleOrnament
            color="#FFFFFF"
            accent="#176B45"
            className="absolute -top-2 right-24 hidden h-14 w-10 opacity-75 md:block"
          />
          <FestiveStarOrnament className="absolute top-8 left-8 hidden h-5 w-5 opacity-70 lg:block" />
          <FestiveStarOrnament className="absolute bottom-14 left-1/2 hidden h-4 w-4 opacity-50 lg:block" />
        </div>
      )}

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:px-8 lg:py-16">
        {/* Left: Editorial Headline & CTAs */}
        <div className="lg:col-span-6">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold ${
              isChristmas
                ? 'border-white/25 bg-[#176B45] text-white shadow-sm'
                : 'border-blue-200 bg-blue-50 text-blue-700'
            }`}
          >
            {isChristmas ? (
              <Gift className="h-3.5 w-3.5" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            <span>{activeSlide.eyebrow}</span>
          </div>

          <h2
            className={`mt-5 text-4xl leading-[1.06] font-extrabold tracking-tight sm:text-5xl lg:text-6xl ${
              isChristmas ? 'text-white' : 'text-slate-950'
            }`}
          >
            {activeSlide.headline}
          </h2>

          <p
            className={`mt-4 max-w-lg text-sm leading-relaxed sm:text-base ${
              isChristmas ? 'text-white/85' : 'text-slate-600'
            }`}
          >
            {activeSlide.subtext}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              to={`/category/${categoryToSlug(activeSlide.category)}`}
              className={`inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold shadow-lg transition active:scale-[0.98] ${
                isChristmas
                  ? 'bg-white text-[#B91C2C] shadow-black/20 hover:bg-[#FCEBED]'
                  : 'bg-blue-600 text-white shadow-blue-600/25 hover:bg-blue-700'
              }`}
            >
              {activeSlide.ctaText}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/shop"
              className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition ${
                isChristmas
                  ? 'border-[#176B45] bg-[#176B45] text-white shadow-sm hover:bg-[#104B32]'
                  : 'border-slate-200 bg-white text-slate-800 shadow-2xs hover:bg-slate-50'
              }`}
            >
              {activeSlide.secondaryCtaText || 'Browse Catalog'}
            </Link>
          </div>

          <div
            className={`mt-9 grid max-w-md grid-cols-3 gap-4 border-t pt-6 ${
              isChristmas ? 'border-white/20' : 'border-slate-200/80'
            }`}
          >
            <div>
              <p
                className={`text-lg font-extrabold sm:text-xl ${
                  isChristmas ? 'text-white' : 'text-slate-900'
                }`}
              >
                {products.length}+
              </p>
              <p
                className={`text-xs ${
                  isChristmas ? 'text-white/75' : 'text-slate-500'
                }`}
              >
                Curated Items
              </p>
            </div>
            <div>
              <p
                className={`text-lg font-extrabold sm:text-xl ${
                  isChristmas ? 'text-white' : 'text-slate-900'
                }`}
              >
                30-Day
              </p>
              <p
                className={`text-xs ${
                  isChristmas ? 'text-white/75' : 'text-slate-500'
                }`}
              >
                Free Returns
              </p>
            </div>
            <div>
              <p
                className={`text-lg font-extrabold sm:text-xl ${
                  isChristmas ? 'text-[#FCEBED]' : 'text-blue-600'
                }`}
              >
                Free
              </p>
              <p
                className={`text-xs ${
                  isChristmas ? 'text-white/75' : 'text-slate-500'
                }`}
              >
                Shipping $50+
              </p>
            </div>
          </div>
        </div>

        {/* Right: Layered Hero Visual + Floating Spotlight Card */}
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-200 shadow-2xl">
            <img
              key={activeSlide.id}
              src={activeSlide.image}
              alt={activeSlide.headline}
              className="h-full w-full object-cover transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />

            {isChristmas && (
              <>
                <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#B91C2C] px-3.5 py-1 text-xs font-bold text-white shadow-md">
                  <Gift className="h-3.5 w-3.5" />
                  Holiday Collection
                </span>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 rounded-2xl bg-white/90 px-2.5 py-1.5 shadow-md backdrop-blur-xs"
                >
                  <SantaOrnament className="h-8 w-8" />
                  <WreathOrnament className="h-7 w-7" />
                  <CandyCaneOrnament className="h-7 w-6" />
                </div>
              </>
            )}
          </div>

          {featuredProduct && (
            <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 shadow-xl backdrop-blur-md sm:absolute sm:right-6 sm:bottom-5 sm:left-6 sm:mt-0">
              <Link
                to={`/product/${featuredProduct.id}`}
                className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-100"
              >
                <img
                  src={featuredProduct.image}
                  alt={featuredProduct.name}
                  className="h-full w-full object-cover"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <span
                  className={`text-[10px] font-bold tracking-wider uppercase ${
                    isChristmas ? 'text-[#B91C2C]' : 'text-blue-600'
                  }`}
                >
                  {isChristmas ? 'Holiday Pick' : 'Spotlight'} ·{' '}
                  {featuredProduct.category}
                </span>
                <Link
                  to={`/product/${featuredProduct.id}`}
                  className="block truncate text-sm font-bold text-slate-900 hover:text-[var(--sk-accent)]"
                >
                  {featuredProduct.name}
                </Link>
                <p className="text-sm font-extrabold text-slate-900">
                  {formatCurrency(featuredProduct.price)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(featuredProduct);
                  showToast(`Added ${featuredProduct.name} to cart`);
                }}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition ${
                  isChristmas
                    ? 'bg-[#B91C2C] hover:bg-[#991B1B]'
                    : 'bg-slate-900 hover:bg-blue-600'
                }`}
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Carousel Dots & Arrows */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 pb-6 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={idx === safeIndex ? 'true' : undefined}
              className={`h-2 rounded-full transition-all ${
                idx === safeIndex
                  ? isChristmas
                    ? 'w-8 bg-white'
                    : 'w-8 bg-blue-600'
                  : isChristmas
                    ? 'w-2 bg-white/40 hover:bg-white/75'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className={`rounded-xl border p-2 transition ${
              isChristmas
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className={`rounded-xl border p-2 transition ${
              isChristmas
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
