import { ShoppingBag, ShoppingCart } from 'lucide-react';
import { useCart } from '../hooks/useCart';

export function Header() {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-85"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/25">
            <ShoppingBag className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold tracking-tight">
            Shop<span className="text-indigo-600">Kart</span>
          </span>
        </a>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          aria-label={`Open cart with ${totalItems} items`}
          className="relative inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]"
        >
          <ShoppingCart className="h-5 w-5 text-slate-700" />
          <span className="hidden sm:inline">Cart</span>
          {totalItems > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1.5 text-xs font-semibold text-white">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
