import {
  ArrowRight,
  Bookmark,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EmptyState } from '../components/ui/EmptyState';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { FREE_SHIPPING_THRESHOLD } from '../context/CartContext';
import { useCart } from '../hooks/useCart';
import { usePageMeta } from '../hooks/usePageMeta';
import { useToast } from '../hooks/useToast';
import { formatCurrency } from '../utils/formatCurrency';

export function CartPage() {
  usePageMeta(
    'Your Shopping Cart — ShopKart',
    'Review your cart items, apply coupon codes, and proceed to checkout.'
  );

  const {
    items,
    savedForLater,
    subtotal,
    discountAmount,
    finalSubtotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    updateQuantity,
    removeFromCart,
    saveForLater,
    moveSavedToCart,
    removeSavedItem,
  } = useCart();
  const { showToast } = useToast();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - finalSubtotal);
  const progressPct = Math.min(
    100,
    Math.round((finalSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );
  const shipping =
    finalSubtotal >= FREE_SHIPPING_THRESHOLD || finalSubtotal === 0 ? 0 : 9.99;
  const tax = finalSubtotal * 0.08;
  const total = finalSubtotal + shipping + tax;

  const handleCoupon = (e) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    if (!res.ok) {
      setCouponError(res.error);
    } else {
      setCouponError('');
      setCouponInput('');
      showToast(`Applied coupon ${res.coupon.code}`);
    }
  };

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Cart' }]} />

      <h1 className="mb-6 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
        Shopping Cart
      </h1>

      {items.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Looks like you haven't added anything yet. Explore our latest collections!"
          actionLabel="Start Shopping"
          actionTo="/shop"
        />
      ) : (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/60 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
                <Truck className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                {remaining > 0 ? (
                  <span>
                    Add <strong>{formatCurrency(remaining)}</strong> more for
                    FREE shipping!
                  </span>
                ) : (
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    You unlocked FREE standard shipping!
                  </span>
                )}
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    remaining === 0 ? 'bg-emerald-500' : 'bg-indigo-600'
                  }`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-6"
                >
                  <Link
                    to={`/product/${item.id}`}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                          {item.category}
                        </span>
                        <Link
                          to={`/product/${item.id}`}
                          className="block text-base font-bold text-slate-900 hover:text-indigo-600 dark:text-white"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                          {formatCurrency(item.price)} each
                        </p>
                      </div>
                      <span className="text-base font-bold text-slate-900 dark:text-white">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <QuantityStepper
                        size="sm"
                        value={item.quantity}
                        onDecrement={() => updateQuantity(item.id, -1)}
                        onIncrement={() => updateQuantity(item.id, 1)}
                      />

                      <div className="flex items-center gap-4 text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() => {
                            saveForLater(item.id);
                            showToast('Saved for later', { type: 'info' });
                          }}
                          className="inline-flex items-center gap-1 text-slate-600 hover:text-indigo-600 dark:text-slate-400"
                        >
                          <Bookmark className="h-3.5 w-3.5" />
                          Save for later
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Order Summary
              </h2>

              <form onSubmit={handleCoupon} className="mt-4 flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon (WELCOME10)"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-8 text-xs text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Apply
                </button>
              </form>

              {appliedCoupon && (
                <div className="mt-2 flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <span>
                    {appliedCoupon.code} ({appliedCoupon.discountPercent}% off)
                  </span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="underline"
                  >
                    Remove
                  </button>
                </div>
              )}

              {couponError && (
                <p className="mt-2 text-xs font-medium text-rose-600">
                  {couponError}
                </p>
              )}

              <div className="mt-5 space-y-2.5 border-t border-slate-200 pt-4 text-sm dark:border-slate-800">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Subtotal</span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {formatCurrency(subtotal)}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 dark:text-emerald-400">
                    <span>Discount</span>
                    <span>-{formatCurrency(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Shipping</span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {shipping === 0 ? 'Free' : formatCurrency(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Estimated Tax (8%)</span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {formatCurrency(tax)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-white">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      )}

      {savedForLater.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
            Saved for Later ({savedForLater.length})
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {savedForLater.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-700 dark:text-slate-300">
                      {formatCurrency(item.price)}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => moveSavedToCart(item.id)}
                    className="flex-1 rounded-xl bg-slate-900 py-2 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
                  >
                    Move to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSavedItem(item.id)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:border-slate-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
