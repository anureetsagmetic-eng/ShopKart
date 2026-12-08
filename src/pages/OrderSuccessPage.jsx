import { CheckCircle2, Package, ShoppingBag } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useNavigation } from '../hooks/useNavigation';

export function OrderSuccessPage() {
  const { lastOrder } = useCart();
  const { navigate } = useNavigation();

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-12 sm:py-16">
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </span>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Order Confirmed!
          </h1>
          <p className="mt-2 max-w-md text-sm text-slate-600">
            Thank you for shopping with ShopKart. Your order has been received
            and is being prepared for shipment.
          </p>
        </div>

        {lastOrder && (
          <div className="mt-8 space-y-6">
            <div className="grid gap-4 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-3">
              <div>
                <span className="block text-xs font-medium text-slate-500">
                  Order Number
                </span>
                <span className="mt-0.5 block font-bold text-slate-900">
                  #{lastOrder.id}
                </span>
              </div>
              <div>
                <span className="block text-xs font-medium text-slate-500">
                  Order Date
                </span>
                <span className="mt-0.5 block font-semibold text-slate-900">
                  {lastOrder.date}
                </span>
              </div>
              <div>
                <span className="block text-xs font-medium text-slate-500">
                  Total Paid
                </span>
                <span className="mt-0.5 block font-bold text-indigo-600">
                  ${lastOrder.total.toFixed(2)}
                </span>
              </div>
            </div>

            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Package className="h-4 w-4 text-indigo-600" />
                Shipping To
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                {lastOrder.customer.fullName} · {lastOrder.customer.address},{' '}
                {lastOrder.customer.city} {lastOrder.customer.postalCode}
              </p>
            </div>

            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Items Ordered ({lastOrder.items.length})
              </h2>
              <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200/80 px-4">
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
                        <p className="font-semibold text-slate-900">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-semibold text-slate-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            <ShoppingBag className="h-4 w-4" />
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
