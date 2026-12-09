import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EmptyState } from '../components/ui/EmptyState';
import { PriceTag } from '../components/ui/PriceTag';
import { useCart } from '../hooks/useCart';
import { usePageMeta } from '../hooks/usePageMeta';
import { useToast } from '../hooks/useToast';
import { useWishlist } from '../hooks/useWishlist';

export function WishlistPage() {
  usePageMeta(
    'My Wishlist — ShopKart',
    'View your saved favorite items and move them to your cart.'
  );

  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart, setIsCartOpen } = useCart();
  const { showToast } = useToast();

  const handleMoveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
    showToast(`Moved ${product.name} to cart`);
    setIsCartOpen(true);
  };

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Wishlist' }]} />

      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            My Wishlist
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Save your favorite items and move them to your cart anytime.
          </p>
        </div>
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
        </span>
      </div>

      {wishlist.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Tap the heart icon on any product to save it here for later."
          actionLabel="Explore Products"
          actionTo="/shop"
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {wishlist.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <Link to={`/product/${product.id}`} className="block h-full w-full">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => removeFromWishlist(product.id)}
                  aria-label={`Remove ${product.name} from wishlist`}
                  className="absolute top-3 right-3 rounded-full bg-white/90 p-2 text-slate-500 shadow-xs backdrop-blur-xs transition hover:bg-rose-50 hover:text-rose-600 dark:bg-slate-900/90 dark:text-slate-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  {product.category && (
                    <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      {product.category}
                    </span>
                  )}
                  <Link to={`/product/${product.id}`} className="block">
                    <h2 className="mt-1 line-clamp-2 text-base font-semibold text-slate-900 hover:text-indigo-600 dark:text-white">
                      {product.name}
                    </h2>
                  </Link>
                  <div className="mt-2">
                    <PriceTag
                      price={product.price}
                      originalPrice={product.originalPrice}
                      discountPercent={product.discountPercent}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleMoveToCart(product)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Move to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
