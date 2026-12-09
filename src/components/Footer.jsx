import { CreditCard, ShieldCheck, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-slate-900 dark:text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <span className="font-display text-lg font-bold tracking-tight">
                Shop<span className="text-indigo-600 dark:text-indigo-400">Kart</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Curated everyday essentials across Electronics, Fashion, Beauty,
              Home &amp; Kitchen, and Sports.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="#twitter"
                onClick={(e) => e.preventDefault()}
                aria-label="ShopKart on X"
                className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-indigo-400"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="ShopKart on Instagram"
                className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-indigo-400"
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
                className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-indigo-400"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wide text-slate-900 uppercase dark:text-white">
              Customer Service
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/about" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">
                  About ShopKart
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/shipping-returns" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <Link to="/faq" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">
                  Help &amp; FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wide text-slate-900 uppercase dark:text-white">
              Policies &amp; Account
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/privacy" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/shop" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">
                  Browse Full Catalog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wide text-slate-900 uppercase dark:text-white">
              We Accept
            </h3>
            <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
              100% secure encrypted checkout with major payment providers.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['VISA', 'Mastercard', 'Amex', 'UPI', 'PayPal'].map((method) => (
                <span
                  key={method}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                >
                  <CreditCard className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
                  {method}
                </span>
              ))}
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              SSL Secured Shopping
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800">
          <p>&copy; {new Date().getFullYear()} ShopKart. All rights reserved.</p>
          <p>Built with React Router, Tailwind CSS &amp; Lenis</p>
        </div>
      </div>
    </footer>
  );
}
