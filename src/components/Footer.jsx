import { CreditCard, ShieldCheck, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { SnowCrystalSvg } from './campaigns/ChristmasOrnaments';

const FOOTER_SNOWFLAKES = [
  { left: '8%', size: 22, opacity: 0.65, duration: '9s', delay: '0s' },
  { left: '22%', size: 76, opacity: 0.28, duration: '14s', delay: '1.5s', large: true },
  { left: '38%', size: 26, opacity: 0.55, duration: '10.5s', delay: '2.8s' },
  { left: '56%', size: 20, opacity: 0.7, duration: '9.5s', delay: '0.9s' },
  { left: '74%', size: 80, opacity: 0.25, duration: '15s', delay: '3.2s', large: true },
  { left: '89%', size: 24, opacity: 0.6, duration: '11s', delay: '2.1s' },
];

export function Footer() {
  const { isChristmas } = useTheme();

  return (
    <footer
      className={`relative overflow-hidden border-t border-[var(--sk-border)] text-[var(--sk-text-muted)] transition-colors duration-300 ${
        isChristmas ? 'bg-[#F7F9F7]' : 'bg-slate-50'
      }`}
    >
      {isChristmas && (
        <div
          aria-hidden="true"
          className="sk-christmas-enter pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          {FOOTER_SNOWFLAKES.map((flake, idx) => (
            <span
              key={idx}
              className={`sk-footer-snowflake select-none ${
                flake.large ? 'h-12 w-12 sm:h-20 sm:w-20' : ''
              }`}
              style={{
                left: flake.left,
                ...(flake.large
                  ? {}
                  : { width: `${flake.size}px`, height: `${flake.size}px` }),
                '--sk-flake-opacity': flake.opacity,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
              }}
            >
              <SnowCrystalSvg className="h-full w-full" />
            </span>
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-[var(--sk-text)]"
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl text-white ${
                  isChristmas ? 'bg-[#B91C2C]' : 'bg-blue-600'
                }`}
              >
                <ShoppingBag className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight">
                Shop
                <span className={isChristmas ? 'text-[#176B45]' : 'text-blue-600'}>
                  Kart
                </span>
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--sk-text-muted)]">
              {isChristmas
                ? 'Thoughtful holiday gifts, festive favourites and everyday essentials wrapped for the season.'
                : 'Contemporary technology, audio, apparel, and everyday essentials engineered for modern life.'}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="#twitter"
                onClick={(e) => e.preventDefault()}
                aria-label="ShopKart on X"
                className="rounded-lg border border-[var(--sk-border)] bg-white p-2 text-[var(--sk-text-muted)] transition hover:border-[var(--sk-accent)] hover:text-[var(--sk-accent)]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="ShopKart on Instagram"
                className="rounded-lg border border-[var(--sk-border)] bg-white p-2 text-[var(--sk-text-muted)] transition hover:border-[var(--sk-accent)] hover:text-[var(--sk-accent)]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                aria-label="ShopKart on Facebook"
                className="rounded-lg border border-[var(--sk-border)] bg-white p-2 text-[var(--sk-text-muted)] transition hover:border-[var(--sk-accent)] hover:text-[var(--sk-accent)]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-wider text-[var(--sk-text)] uppercase">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/shop" className="hover:text-[var(--sk-accent)]">
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/category/electronics"
                  className="hover:text-[var(--sk-accent)]"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  to="/category/audio"
                  className="hover:text-[var(--sk-accent)]"
                >
                  Audio
                </Link>
              </li>
              <li>
                <Link
                  to="/category/fashion"
                  className="hover:text-[var(--sk-accent)]"
                >
                  Fashion
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-[var(--sk-text)] uppercase">
              Customer Service
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-[var(--sk-accent)]">
                  About ShopKart
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--sk-accent)]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/shipping-returns"
                  className="hover:text-[var(--sk-accent)]"
                >
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[var(--sk-accent)]">
                  Help &amp; FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-[var(--sk-text)] uppercase">
              Policies &amp; Payment
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/privacy" className="hover:text-[var(--sk-accent)]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[var(--sk-accent)]">
                  Terms of Service
                </Link>
              </li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {['VISA', 'Mastercard', 'Amex', 'UPI', 'PayPal'].map((method) => (
                <span
                  key={method}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--sk-border)] bg-white px-2.5 py-1 text-[11px] font-semibold text-[var(--sk-text)]"
                >
                  <CreditCard
                    className={`h-3 w-3 ${
                      isChristmas ? 'text-[#176B45]' : 'text-blue-600'
                    }`}
                  />
                  {method}
                </span>
              ))}
            </div>
            <div
              className={`mt-3 inline-flex items-center gap-1.5 text-xs font-medium ${
                isChristmas ? 'text-[#176B45]' : 'text-emerald-600'
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              SSL Encrypted Checkout
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[var(--sk-border)] pt-6 text-xs text-[var(--sk-text-muted)] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} ShopKart. All rights reserved.</p>
          <p>
            {isChristmas
              ? 'Holiday Campaign · Winter Wonderland'
              : 'Modern Tech & Lifestyle Storefront'}
          </p>
        </div>
      </div>
    </footer>
  );
}
