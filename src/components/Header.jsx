import {
  Heart,
  LogOut,
  Menu,
  Shield,
  ShoppingBag,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { useNavigation } from '../hooks/useNavigation';
import { useWishlist } from '../hooks/useWishlist';

export function Header() {
  const { totalItems, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, logout } = useAuth();
  const { currentPage, navigate } = useNavigation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page) => {
    navigate(page);
    setMobileMenuOpen(false);
  };

  const navItemClass = (page) =>
    `inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
      currentPage === page
        ? 'bg-indigo-50 text-indigo-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-85"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/25">
            <ShoppingBag className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold tracking-tight">
            Shop<span className="text-indigo-600">Kart</span>
          </span>
        </button>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 md:flex"
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={navItemClass('home')}
          >
            Shop
          </button>

          <button
            type="button"
            onClick={() => handleNav('wishlist')}
            className={navItemClass('wishlist')}
          >
            <Heart className="h-4 w-4" />
            <span>Wishlist</span>
            {wishlistCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1.5 text-xs font-semibold text-white">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNav('admin')}
            className={navItemClass('admin')}
          >
            <Shield className="h-4 w-4" />
            <span>Admin</span>
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            {user ? (
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm">
                <User className="h-4 w-4 text-indigo-600" />
                <span className="max-w-[120px] truncate font-medium text-slate-800">
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={logout}
                  aria-label="Log out"
                  title="Log out"
                  className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => handleNav('auth')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs transition hover:bg-slate-50"
              >
                <User className="h-4 w-4" />
                <span>Sign In</span>
              </button>
            )}
          </div>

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

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`${navItemClass('home')} w-full justify-start`}
            >
              Shop
            </button>
            <button
              type="button"
              onClick={() => handleNav('wishlist')}
              className={`${navItemClass('wishlist')} w-full justify-between`}
            >
              <span className="inline-flex items-center gap-1.5">
                <Heart className="h-4 w-4" />
                Wishlist
              </span>
              {wishlistCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1.5 text-xs font-semibold text-white">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className={`${navItemClass('admin')} w-full justify-start`}
            >
              <Shield className="h-4 w-4" />
              Admin Dashboard
            </button>

            <div className="mt-2 border-t border-slate-100 pt-2">
              {user ? (
                <div className="flex items-center justify-between px-3 py-2">
                  <span className="flex items-center gap-2 text-sm font-medium text-slate-800">
                    <User className="h-4 w-4 text-indigo-600" />
                    {user.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Log Out
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => handleNav('auth')}
                  className={`${navItemClass('auth')} w-full justify-start`}
                >
                  <User className="h-4 w-4" />
                  Sign In / Sign Up
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
