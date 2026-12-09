import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HERO_SLIDES } from '../data/storefrontData';
import { categoryToSlug } from '../utils/formatCurrency';

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const touchStartX = useRef(null);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, nextSlide]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const onScroll = () => {
      const offset = Math.min(60, window.scrollY * 0.14);
      setParallaxOffset(offset);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [prefersReducedMotion]);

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
      className="relative w-full overflow-hidden bg-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      <div
        className={`flex ${
          prefersReducedMotion
            ? ''
            : 'transition-transform duration-500 ease-out'
        }`}
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${HERO_SLIDES.length}`}
            aria-hidden={idx !== activeIndex}
            className={`relative min-w-full bg-gradient-to-r ${slide.gradient}`}
          >
            <img
              src={slide.image}
              alt=""
              style={
                prefersReducedMotion
                  ? undefined
                  : { transform: `translateY(${parallaxOffset}px) scale(1.06)` }
              }
              className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-luminosity transition-transform duration-75"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/60 to-transparent" />

            <div className="relative mx-auto flex min-h-[360px] max-w-7xl flex-col justify-center px-6 py-14 sm:min-h-[430px] sm:px-10 lg:px-8">
              <div className="max-w-xl">
                <span className="inline-block rounded-full bg-indigo-500/25 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-200 uppercase backdrop-blur-xs">
                  {slide.eyebrow}
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {slide.headline}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {slide.subtext}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to={`/category/${categoryToSlug(slide.category)}`}
                    tabIndex={idx === activeIndex ? 0 : -1}
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-900/40 transition hover:bg-indigo-500 active:scale-[0.98]"
                  >
                    {slide.ctaText}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/shop"
                    tabIndex={idx === activeIndex ? 0 : -1}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
                  >
                    Browse All
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute top-1/2 left-3 hidden -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white backdrop-blur-xs transition hover:bg-white/30 sm:inline-flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute top-1/2 right-3 hidden -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white backdrop-blur-xs transition hover:bg-white/30 sm:inline-flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            aria-current={idx === activeIndex ? 'true' : undefined}
            className={`h-2 rounded-full transition-all ${
              idx === activeIndex
                ? 'w-7 bg-white'
                : 'w-2 bg-white/45 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
