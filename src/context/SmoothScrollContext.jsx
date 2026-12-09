import Lenis from 'lenis';
import {
  createContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

export const SmoothScrollContext = createContext(null);

export function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateScrollMetrics = (scrollY) => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      setScrollProgress(progress);
      setShowBackToTop(scrollY > 600);
    };

    if (prefersReducedMotion) {
      const handleNativeScroll = () => updateScrollMetrics(window.scrollY);
      window.addEventListener('scroll', handleNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleNativeScroll);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', ({ scroll }) => {
      updateScrollMetrics(scroll);
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target, options = {}) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, options);
      return;
    }
    if (typeof target === 'number') {
      window.scrollTo({
        top: target,
        behavior: options.immediate ? 'auto' : 'smooth',
      });
    } else if (typeof target === 'string') {
      const el = document.querySelector(target);
      if (el) {
        const offset = options.offset ?? 0;
        const top = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({
          top,
          behavior: options.immediate ? 'auto' : 'smooth',
        });
      }
    }
  }, []);

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const resize = useCallback(() => {
    lenisRef.current?.resize();
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{
        lenis: lenisRef.current,
        scrollProgress,
        showBackToTop,
        scrollTo,
        stop,
        start,
        resize,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
