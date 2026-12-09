import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta(
    'Page Not Found — ShopKart',
    'The page you are looking for could not be found on ShopKart.'
  );

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-[var(--sk-accent-soft)] text-[var(--sk-accent)] shadow-xs">
        <svg
          viewBox="0 0 64 64"
          className="h-14 w-14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="24" className="text-slate-100" />
          <path d="M22 26h.01M42 26h.01" strokeWidth="4" />
          <path d="M23 42c2.5-3 6-4.5 9-4.5s6.5 1.5 9 4.5" />
        </svg>
      </div>

      <p className="mt-6 text-sm font-bold tracking-widest text-[var(--sk-accent)] uppercase">
        404 Error
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-500 dark:text-slate-400">
        The link may be broken or the page may have been moved. Head back to
        our storefront or browse the full catalog.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--sk-accent)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--sk-accent-hover)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-xs transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ShoppingBag className="h-4 w-4" />
          Browse Shop
        </Link>
      </div>
    </main>
  );
}
