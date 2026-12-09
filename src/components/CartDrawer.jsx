import {
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { FREE_SHIPPING_THRESHOLD } from '../context/CartContext';
import { useCart } from '../hooks/useCart';
import { useLenis } from '../hooks/useLenis';
import { useNavigation } from '../hooks/useNavigation';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80';

export function CartDrawer() {
  const {
    items,
    subtotal,
    discountAmount,
    finalSubtotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
  } = useCart();
  const { navigate } = useNavigation();
  const { stop, start } = useLenis();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState('');

  useEffect(() => {
    if (isCartOpen) {
      stop();
      return () => start();
    }
  }, [isCartOpen, stop, start]);

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - finalSubtotal
  );
  const shippingProgressPct = Math.min(
    100,
    Math.round((finalSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('checkout');
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    if (!res.ok) {
      setCouponMsg(res.error);
    } else {
      setCouponMsg(`Applied ${res.coupon.code} (${res.coupon.discountPercent}% off)!`);
      setCouponInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--sk-border)] px-6 py-4">
          <h2 className="text-lg font-semibold text-[var(--sk-text)]">Your Cart</h2>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
            className="rounded-lg p-1.5 text-[var(--sk-text-muted)] transition hover:bg-[var(--sk-bg-subtle)] hover:text-[var(--sk-text)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length > 0 && (
          <div className="border-b border-[var(--sk-border)] bg-[var(--sk-bg-alt)] px-6 py-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--sk-text)]">
              <Truck className="h-4 w-4 text-[var(--sk-accent)]" />
              {remainingForFreeShipping > 0 ? (
                <span>
                  Add{' '}
                  <strong className="text-[var(--sk-text)]">
                    ${remainingForFreeShipping.toFixed(2)}
                  </strong>{' '}
                  more for free shipping
                </span>
              ) : (
                <span className="font-semibold text-[var(--sk-secondary)]">
                  You unlocked FREE shipping!
                </span>
              )}
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--sk-bg-subtle)]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${shippingProgressPct}%`,
                  backgroundColor:
                    remainingForFreeShipping === 0
                      ? 'var(--sk-secondary)'
                      : 'var(--sk-accent)',
                }}
              />
            </div>
          </div>
        )}

        <div data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-slate-500">
              <ShoppingBag className="mb-3 h-12 w-12 text-slate-300" />
              <p className="text-base font-medium text-slate-900">
                Your cart is empty
              </p>
              <p className="mt-1 text-sm">
                Add some products from the store to see them here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200/70">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="h-20 w-20 shrink-0 rounded-xl bg-slate-100 object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-900">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-slate-500 transition hover:text-orange-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-slate-200">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-slate-500 hover:bg-slate-50"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-slate-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 text-slate-500 hover:bg-slate-50"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-slate-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[var(--sk-border)] bg-[var(--sk-bg-alt)] px-6 py-4">
            <form onSubmit={handleApplyCoupon} className="mb-3 flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Coupon code (e.g. WELCOME10)"
                  aria-label="Coupon code"
                  className="w-full rounded-xl border border-[var(--sk-border)] bg-white py-2 pr-3 pl-8 text-xs text-[var(--sk-text)] outline-none focus:border-[var(--sk-accent)]"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl border border-[var(--sk-border)] bg-white px-3.5 py-2 text-xs font-semibold text-[var(--sk-text)] transition hover:bg-[var(--sk-bg-subtle)]"
              >
                Apply
              </button>
            </form>

            {appliedCoupon && (
              <div className="mb-2 flex items-center justify-between rounded-lg bg-[var(--sk-accent-soft)] px-3 py-1.5 text-xs font-medium text-[var(--sk-secondary)]">
                <span>
                  {appliedCoupon.code} ({appliedCoupon.discountPercent}% off)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    removeCoupon();
                    setCouponMsg('');
                  }}
                  className="underline"
                >
                  Remove
                </button>
              </div>
            )}

            {couponMsg && !appliedCoupon && (
              <p className="mb-2 text-xs font-medium text-[var(--sk-promo)]">
                {couponMsg}
              </p>
            )}

            <div className="space-y-1 text-sm">
              <div className="flex items-center justify-between text-[var(--sk-text-muted)]">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex items-center justify-between text-[var(--sk-secondary)]">
                  <span>Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex items-center justify-between pt-1 text-base font-bold text-[var(--sk-text)]">
                <span>Total</span>
                <span>${finalSubtotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 w-full rounded-xl bg-[var(--sk-accent)] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--sk-accent-hover)] active:scale-[0.99]"
            >
              Checkout
            </button>
            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                navigate('/cart');
              }}
              className="mt-2 w-full rounded-xl border border-[var(--sk-border)] bg-white py-2.5 text-xs font-semibold text-[var(--sk-text)] transition hover:bg-[var(--sk-bg-subtle)]"
            >
              View Full Cart
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
