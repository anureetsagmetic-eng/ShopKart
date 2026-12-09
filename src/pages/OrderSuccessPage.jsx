import { CheckCircle2, Package, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatCurrency } from '../utils/formatCurrency';

export function OrderSuccessPage() {
  usePageMeta('Order Confirmed — ShopKart', 'Thank you for your ShopKart order.');
  const { lastOrder } = useCart();

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12 sm:py-16">
      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
            <CheckCircle2 className="h-9 w-9" />
          </span>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Order Confirmed!
          </h1>
          <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
            Thank you for shopping with ShopKart. Your order has been received
            and is being prepared for shipment.
          </p>
        </div>

        {lastOrder && (
          <div className="mt-8 space-y-6">
            <div className="grid gap-4 rounded-2xl bg-slate-50 p-4 text-sm sm:grid-cols-3 dark:bg-slate-800/60">
              <div>
                <span className="block text-xs font-medium text-slate-500">
                  Order Number
                </span>
                <span className="mt-0.5 block font-bold text-slate-900 dark:text-white">
                  #{lastOrder.id}
                </span>
              </div>
              <div>
                <span className="block text-xs font-medium text-slate-500">
                  Order Date
                </span>
                <span className="mt-0.5 block font-semibold text-slate-900 dark:text-white">
                  {lastOrder.date}
                </span>
              </div>
              <div>
                <span className="block text-xs font-medium text-slate-500">
                  Total Paid
                </span>
                <span className="mt-0.5 block font-bold text-indigo-600 dark:text-indigo-400">
                  {formatCurrency(lastOrder.total)}
                </span>
              </div>
            </div>

            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Package className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                Shipping To
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                {lastOrder.customer.fullName} · {lastOrder.customer.address},{' '}
                {lastOrder.customer.city} {lastOrder.customer.postalCode}
              </p>
            </div>

            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Items Ordered ({lastOrder.items.length})
              </h2>
              <ul className="mt-3 divide-y divide-slate-100 rounded-2xl border border-slate-200/80 px-4 dark:divide-slate-800 dark:border-slate-800">
                {lastOrder.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between py-3 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-10 w-10 rounded-lg bg-slate-100 object-cover"
                      />
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            <ShoppingBag className="h-4 w-4" />
            Continue Shopping
          </Link>
          <Link
            to="/account"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            View My Orders
          </Link>
        </div>
      </div>
    </main>
  );
}
