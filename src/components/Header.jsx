import {
  ArrowRight,
  ChevronDown,
  Gift,
  Heart,
  LogOut,
  Menu,
  Search,
  Shield,
  ShoppingBag,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { useLenis } from '../hooks/useLenis';
import { useProducts } from '../hooks/useProducts';
import { useTheme } from '../hooks/useTheme';
import { useWishlist } from '../hooks/useWishlist';
import { categoryToSlug, formatCurrency } from '../utils/formatCurrency';
import { ThemeToggle } from './common/ThemeToggle';

const CATEGORY_PREVIEW = {
  Electronics: {
    tagline: '4K monitors, SSDs & desk tech',
    image:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
  },
  Fashion: {
    tagline: 'Apparel, footwear & everyday carry',
    image:
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80',
  },
  Audio: {
    tagline: 'ANC headphones, earbuds & mics',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
  },
  'Home & Kitchen': {
    tagline: 'Cookware, lighting & living',
    image:
      'https://images.unsplash.com/photo-1556909128-2293de4be38e?auto=format&fit=crop&w=600&q=80',
  },
  Beauty: {
    tagline: 'Skincare serums & fragrances',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
  },
  Sports: {
    tagline: 'Yoga mats, weights & bottles',
    image:
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=600&q=80',
  },
  Photography: {
    tagline: 'Cameras, prime lenses & tripods',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
  },
};

export function Header() {
  const { totalItems, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, logout } = useAuth();
  const { products, categories } = useProducts();
  const { scrollProgress, scrollTo, stop, start } = useLenis();
  const { isChristmas } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [hoveredCat, setHoveredCat] = useState('Electronics');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const prevTotalRef = useRef(totalItems);

  const isAdmin = user?.role === 'admin';
  const pureCategories = categories.filter((c) => c !== 'All');

  useEffect(() => {
    if (totalItems > prevTotalRef.current) {
      setCartBounce(true);
      const t = setTimeout(() => setCartBounce(false), 450);
      prevTotalRef.current = totalItems;
      return () => clearTimeout(t);
    }
    prevTotalRef.current = totalItems;
  }, [totalItems]);

  useEffect(() => {
    if (mobileMenuOpen) {
      stop();
      return () => start();
    }
  }, [mobileMenuOpen, stop, start]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    setSearchFocused(false);
  }, [location.pathname, location.search]);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [products, searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchFocused(false);
    setMobileMenuOpen(false);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const navLinkClass = (path) => {
    const active =
      path === '/'
        ? location.pathname === '/'
        : location.pathname.startsWith(path);
    return `rounded-lg px-3 py-2 text-sm font-medium transition ${
      active
        ? 'bg-[var(--sk-accent-soft)] text-[var(--sk-accent-text)]'
        : 'text-[var(--sk-text-muted)] hover:bg-[var(--sk-bg-alt)] hover:text-[var(--sk-text)]'
    }`;
  };

  const preview = CATEGORY_PREVIEW[hoveredCat] || CATEGORY_PREVIEW.Electronics;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand & Primary Links */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 text-[var(--sk-text)] transition-opacity hover:opacity-85"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--sk-accent)] text-white shadow-sm">
              <ShoppingBag className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight">
              Shop<span className="text-[var(--sk-accent)]">Kart</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            <Link to="/shop" className={navLinkClass('/shop')}>
              Shop
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setMegaMenuOpen(true)}
              onMouseLeave={() => setMegaMenuOpen(false)}
            >
              <button
                type="button"
                aria-expanded={megaMenuOpen}
                onClick={() => setMegaMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <span>Categories</span>
                <ChevronDown
                  className={`h-4 w-4 transition ${
                    megaMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {megaMenuOpen && (
                <div className="absolute top-full left-0 z-40 mt-1 grid w-[540px] grid-cols-12 gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
                  <div className="col-span-6 space-y-1">
                    <Link
                      to="/shop"
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/60"
                    >
                      <span>All Products</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {pureCategories.map((cat) => (
                      <Link
                        key={cat}
                        to={`/category/${categoryToSlug(cat)}`}
                        onMouseEnter={() => setHoveredCat(cat)}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <span>{cat}</span>
                        <ArrowRight className="h-3.5 w-3.5 opacity-40" />
                      </Link>
                    ))}
                  </div>
                  <div className="col-span-6 flex flex-col justify-between overflow-hidden rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
                    <div className="aspect-[4/3] overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-700">
                      <img
                        src={preview.image}
                        alt={hoveredCat}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="mt-2.5">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {hoveredCat}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {preview.tagline}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/about" className={navLinkClass('/about')}>
              About
            </Link>

            {isChristmas && (
              <Link
                to="/#christmas-collection"
                onClick={() => {
                  if (location.pathname === '/') {
                    const el = document.getElementById('christmas-collection');
                    if (el) scrollTo(el, { offset: -80 });
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FCEBED] px-3 py-2 text-sm font-semibold text-[#B91C2C] transition hover:bg-[#B91C2C] hover:text-white"
              >
                <Gift className="h-3.5 w-3.5" />
                <span>Christmas Collection</span>
              </Link>
            )}

            {isAdmin && (
              <Link to="/admin" className={navLinkClass('/admin')}>
                <span className="inline-flex items-center gap-1">
                  <Shield className="h-3.5 w-3.5" />
                  Admin
                </span>
              </Link>
            )}
          </nav>
        </div>

        {/* Center/Right: Search Bar */}
        <div className="relative hidden flex-1 md:block md:max-w-sm lg:max-w-md">
          <form onSubmit={handleSearchSubmit}>
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 160)}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search electronics, audio, gear..."
              aria-label="Search ShopKart"
              className="w-full rounded-full border border-slate-200/80 bg-slate-100/90 py-2 pr-4 pl-10 text-sm text-slate-900 placeholder-slate-500 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </form>

          {searchFocused && suggestions.length > 0 && (
            <div className="absolute top-full right-0 left-0 z-40 mt-1.5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {suggestions.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/product/${item.id}`}
                      className="flex items-center gap-3 px-3.5 py-2.5 text-sm transition hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-9 w-9 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-slate-900 dark:text-white">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {item.category} · {formatCurrency(item.price)}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onMouseDown={handleSearchSubmit}
                className="w-full border-t border-slate-100 bg-slate-50 px-3.5 py-2 text-left text-xs font-semibold text-blue-600 hover:bg-blue-50 dark:border-slate-800 dark:bg-slate-800/70 dark:text-blue-400"
              >
                View all results for &ldquo;{searchQuery}&rdquo;
              </button>
            </div>
          )}
        </div>

        {/* Right: Utility Icons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <ThemeToggle className="hidden sm:inline-flex" />

          <Link
            to="/wishlist"
            aria-label={`Open wishlist with ${wishlistCount} items`}
            className="relative inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Heart className="h-4 w-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--sk-promo)] px-1 text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <div className="hidden items-center md:flex">
            {user ? (
              <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900">
                <Link
                  to="/account"
                  className="flex items-center gap-1.5 font-medium text-slate-800 hover:text-blue-600 dark:text-slate-100"
                >
                  <User className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span className="max-w-[90px] truncate">{user.name}</span>
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  aria-label="Log out"
                  title="Log out"
                  className="rounded-lg p-1 text-slate-500 transition hover:bg-slate-200 hover:text-slate-800 dark:hover:bg-slate-800"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <User className="h-4 w-4" />
                <span>Sign In</span>
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open cart with ${totalItems} items`}
            className={`relative inline-flex items-center gap-2 rounded-xl bg-[var(--sk-accent)] px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--sk-accent-hover)] active:scale-[0.98] ${
              cartBounce ? 'animate-cart-bounce' : ''
            }`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-[var(--sk-accent)]">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll-progress bar */}
      <div aria-hidden="true" className="h-0.5 w-full bg-[var(--sk-bg-subtle)]">
        <div
          className="h-full bg-[var(--sk-accent)] transition-[width] duration-75"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {mobileMenuOpen && (
        <div
          data-lenis-prevent
          className="max-h-[78vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <form onSubmit={handleSearchSubmit} className="relative mb-3 md:hidden">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              aria-label="Mobile search"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </form>

          <div className="flex flex-col gap-1">
            <Link to="/shop" className={`${navLinkClass('/shop')} block`}>
              Shop All
            </Link>
            <Link to="/cart" className={`${navLinkClass('/cart')} block`}>
              Full Cart Page
            </Link>
            <Link to="/about" className={`${navLinkClass('/about')} block`}>
              About ShopKart
            </Link>

            {isChristmas && (
              <div className="space-y-1 rounded-xl bg-[#FCEBED]/70 p-1.5">
                <Link
                  to="/#christmas-collection"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#B91C2C] hover:bg-white"
                >
                  <Gift className="h-4 w-4" />
                  Christmas Collection
                </Link>
                <Link
                  to="/#christmas-deals"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#176B45] hover:bg-white"
                >
                  <Gift className="h-4 w-4" />
                  Christmas Deals
                </Link>
              </div>
            )}

            <div className="my-2 border-y border-slate-100 py-2 dark:border-slate-800">
              <p className="px-3 pb-1.5 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Categories
              </p>
              <div className="grid grid-cols-2 gap-1">
                {pureCategories.map((cat) => (
                  <Link
                    key={cat}
                    to={`/category/${categoryToSlug(cat)}`}
                    className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>

            {isAdmin && (
              <Link to="/admin" className={`${navLinkClass('/admin')} block`}>
                Admin Dashboard
              </Link>
            )}

            <div className="mt-2 border-t border-slate-100 pt-3 dark:border-slate-800">
              <div className="mb-3 px-1">
                <ThemeToggle className="w-full justify-center" />
              </div>
              {user ? (
                <div className="flex items-center justify-between px-3 py-2">
                  <Link
                    to="/account"
                    className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-white"
                  >
                    <User className="h-4 w-4 text-blue-600" />
                    {user.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Log Out
                  </button>
                </div>
              ) : (
                <Link to="/login" className={`${navLinkClass('/login')} block`}>
                  Sign In / Register
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
