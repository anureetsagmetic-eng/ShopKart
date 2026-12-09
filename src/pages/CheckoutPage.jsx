import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Lock,
  MapPin,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EmptyState } from '../components/ui/EmptyState';
import { FREE_SHIPPING_THRESHOLD } from '../context/CartContext';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { useNavigation } from '../hooks/useNavigation';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatCurrency } from '../utils/formatCurrency';

const STEPS = [
  { id: 1, label: 'Address', icon: MapPin },
  { id: 2, label: 'Shipping', icon: Truck },
  { id: 3, label: 'Payment', icon: CreditCard },
  { id: 4, label: 'Review', icon: Check },
];

export function CheckoutPage() {
  usePageMeta('Checkout — ShopKart', 'Complete your ShopKart order securely.');

  const {
    items,
    subtotal,
    discountAmount,
    finalSubtotal,
    appliedCoupon,
    clearCart,
    recordOrder,
  } = useCart();
  const { user } = useAuth();
  const { navigate } = useNavigation();

  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardLast4, setCardLast4] = useState('4242');
  const [error, setError] = useState('');

  const standardShippingCost =
    finalSubtotal >= FREE_SHIPPING_THRESHOLD || finalSubtotal === 0 ? 0 : 9.99;
  const shippingCost =
    shippingMethod === 'express' ? 14.99 : standardShippingCost;
  const tax = finalSubtotal * 0.08;
  const total = finalSubtotal + shippingCost + tax;

  if (items.length === 0) {
    return (
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Add some items to your cart before proceeding to checkout."
          actionLabel="Browse Shop"
          actionTo="/shop"
        />
      </main>
    );
  }

  const handleNextStep = () => {
    setError('');
    if (step === 1) {
      if (
        !fullName.trim() ||
        !email.trim() ||
        !address.trim() ||
        !city.trim() ||
        !postalCode.trim()
      ) {
        setError('Please fill in all required address fields.');
        return;
      }
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const handlePlaceOrder = () => {
    const order = {
      id: `SK-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      status: 'Processing',
      customer: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        postalCode: postalCode.trim(),
      },
      shippingMethod,
      paymentMethod,
      items: [...items],
      subtotal,
      discountAmount,
      shipping: shippingCost,
      tax,
      total,
    };

    recordOrder(order);
    clearCart();
    navigate('/order-success');
  };

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[{ label: 'Cart', to: '/cart' }, { label: 'Checkout' }]}
      />

      <h1 className="mb-6 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
        Checkout
      </h1>

      {/* Progress Stepper */}
      <ol className="mb-8 grid grid-cols-4 gap-2 sm:gap-4">
        {STEPS.map(({ id, label, icon: Icon }) => {
          const isCompleted = step > id;
          const isCurrent = step === id;
          return (
            <li
              key={id}
              className={`flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                isCurrent
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : isCompleted
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'border-slate-200 bg-white text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{label}</span>
            </li>
          );
        })}
      </ol>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {step === 1 && (
            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                1. Shipping Address
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-400">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Johnson"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-400">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-400">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 555-0199"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-400">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="123 Market Street, Apt 4B"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-400">
                    City *
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="San Francisco"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-400">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="94103"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>
            </section>
          )}

          {step === 2 && (
            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                2. Delivery Method
              </h2>
              <div className="mt-4 space-y-3">
                <button
                  type="button"
                  onClick={() => setShippingMethod('standard')}
                  className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                    shippingMethod === 'standard'
                      ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50'
                      : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      Standard Shipping (3–5 business days)
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Free on orders over {formatCurrency(FREE_SHIPPING_THRESHOLD)}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {standardShippingCost === 0
                      ? 'Free'
                      : formatCurrency(standardShippingCost)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShippingMethod('express')}
                  className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                    shippingMethod === 'express'
                      ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50'
                      : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      Express Air Shipping (1–2 business days)
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Priority tracked delivery
                    </p>
                  </div>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {formatCurrency(14.99)}
                  </span>
                </button>
              </div>
            </section>
          )}

          {step === 3 && (
            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                3. Payment (Mock Demo)
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  { id: 'card', label: 'Credit / Debit Card' },
                  { id: 'upi', label: 'UPI / Wallet' },
                  { id: 'cod', label: 'Cash on Delivery' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                      paymentMethod === opt.id
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {paymentMethod === 'card' && (
                <div className="mt-4 grid gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-2 dark:bg-slate-800/60">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                      Mock Card Ending In
                    </label>
                    <input
                      type="text"
                      maxLength={4}
                      value={cardLast4}
                      onChange={(e) => setCardLast4(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              )}
            </section>
          )}

          {step === 4 && (
            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                4. Review &amp; Confirm
              </h2>
              <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                  <p className="font-bold text-slate-900 dark:text-white">
                    Delivering to {fullName}
                  </p>
                  <p>
                    {address}, {city} {postalCode}
                  </p>
                  <p className="text-xs text-slate-500">{email}</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                  <p>
                    <strong>Shipping:</strong>{' '}
                    {shippingMethod === 'express'
                      ? 'Express Air (1–2 days)'
                      : 'Standard (3–5 days)'}
                  </p>
                  <p className="mt-1">
                    <strong>Payment:</strong>{' '}
                    {paymentMethod === 'card'
                      ? `Mock Card •••• ${cardLast4 || '4242'}`
                      : paymentMethod.toUpperCase()}
                  </p>
                </div>
              </div>
            </section>
          )}

          {error && (
            <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
              {error}
            </div>
          )}

          <div className="flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
            ) : (
              <Link
                to="/cart"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Cart
              </Link>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePlaceOrder}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
              >
                <Lock className="h-4 w-4" />
                Place Order · {formatCurrency(total)}
              </button>
            )}
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Order Summary
            </h2>
            <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-3 py-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 shrink-0 rounded-xl bg-slate-100 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      Qty: {item.quantity} × {formatCurrency(item.price)}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm dark:border-slate-800">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal</span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 dark:text-emerald-400">
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span>-{formatCurrency(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Shipping</span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {shippingCost === 0 ? 'Free' : formatCurrency(shippingCost)}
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
          </div>
        </aside>
      </div>
    </main>
  );
}
