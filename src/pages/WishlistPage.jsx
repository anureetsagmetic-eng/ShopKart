import { ArrowLeft, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useNavigation } from '../hooks/useNavigation';
import { useWishlist } from '../hooks/useWishlist';

export function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart, setIsCartOpen } = useCart();
  const { navigate } = useNavigation();

  const handleMoveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
    setIsCartOpen(true);
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Store
          </button>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Wishlist
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Save your favorite items and move them to your cart anytime.
          </p>
        </div>

        <span className="text-sm font-medium text-slate-500">
          {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
        </span>
      </div>

      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 text-rose-500">
            <Heart className="h-7 w-7" />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            Your wishlist is empty
          </h2>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Tap the heart icon on any product to save it here for later.
          </p>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="mt-6 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            Explore Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {wishlist.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeFromWishlist(product.id)}
                  aria-label={`Remove ${product.name} from wishlist`}
                  className="absolute top-3 right-3 rounded-full bg-white/90 p-2 text-slate-500 shadow-xs backdrop-blur-xs transition hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  {product.category && (
                    <span className="text-xs font-medium text-indigo-600">
                      {product.category}
                    </span>
                  )}
                  <h3 className="mt-1 line-clamp-2 text-base font-semibold text-slate-900">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-lg font-bold text-slate-900">
                    ${product.price.toFixed(2)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleMoveToCart(product)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Move to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
