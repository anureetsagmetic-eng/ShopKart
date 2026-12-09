import {
  CheckCircle2,
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  ShoppingCart,
  Trash2,
  User,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EmptyState } from '../components/ui/EmptyState';
import { Tabs } from '../components/ui/Tabs';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { usePageMeta } from '../hooks/usePageMeta';
import { useToast } from '../hooks/useToast';
import { useWishlist } from '../hooks/useWishlist';
import { formatCurrency } from '../utils/formatCurrency';

const ADDRESSES_KEY = 'shopkart_addresses';
const TIMELINE_STEPS = ['Order Placed', 'Processing', 'Shipped', 'Delivered'];

function getStepIndex(status) {
  if (status === 'Delivered') return 3;
  if (status === 'Shipped') return 2;
  if (status === 'Processing') return 1;
  return 0;
}

export function AccountPage() {
  usePageMeta('My Account — ShopKart', 'Manage your profile, orders, and addresses.');

  const { user, logout } = useAuth();
  const { orders, addToCart } = useCart();
  const { wishlist, removeFromWishlist } = useWishlist();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('orders');
  const [addresses, setAddresses] = useState(() => {
    try {
      const saved = localStorage.getItem(ADDRESSES_KEY);
      return saved
        ? JSON.parse(saved)
        : [
            {
              id: 'addr-1',
              label: 'Home',
              street: '123 Market Street, Apt 4B',
              city: 'San Francisco',
              postalCode: '94103',
            },
          ];
    } catch {
      return [];
    }
  });
  const [label, setLabel] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(ADDRESSES_KEY, JSON.stringify(addresses));
    } catch {
      // Ignore storage errors
    }
  }, [addresses]);

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!street.trim() || !city.trim() || !postalCode.trim()) return;
    setAddresses((prev) => [
      {
        id: `addr-${Date.now()}`,
        label: label.trim() || 'Saved Address',
        street: street.trim(),
        city: city.trim(),
        postalCode: postalCode.trim(),
      },
      ...prev,
    ]);
    setLabel('');
    setStreet('');
    setCity('');
    setPostalCode('');
    showToast('Address saved');
  };

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'My Account' }]} />

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-lg font-bold text-white">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </span>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {user?.name}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {user?.email}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>

      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'orders', label: `Orders (${orders.length})` },
          { id: 'profile', label: 'Profile' },
          { id: 'addresses', label: `Addresses (${addresses.length})` },
          { id: 'wishlist', label: `Wishlist (${wishlist.length})` },
        ]}
      />

      <div className="mt-6">
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <EmptyState
                icon={Package}
                title="No orders yet"
                description="Once you place an order, you can track its delivery status here."
                actionLabel="Browse Shop"
                actionTo="/shop"
              />
            ) : (
              orders.map((order) => {
                const currentIdx = getStepIndex(order.status);
                return (
                  <div
                    key={order.id}
                    className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
                      <div>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          Order #{order.id}
                        </span>
                        <span className="ml-3 text-xs text-slate-500">
                          {order.date}
                        </span>
                      </div>
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                        {order.status || 'Processing'} ·{' '}
                        {formatCurrency(order.total)}
                      </span>
                    </div>

                    {/* Status timeline */}
                    <div className="my-5 grid grid-cols-4 gap-2">
                      {TIMELINE_STEPS.map((stepLabel, idx) => {
                        const done = idx <= currentIdx;
                        return (
                          <div key={stepLabel} className="text-center">
                            <div
                              className={`mx-auto flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                                done
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-slate-200 text-slate-500 dark:bg-slate-800'
                              }`}
                            >
                              <CheckCircle2 className="h-4 w-4" />
                            </div>
                            <p
                              className={`mt-1.5 text-[11px] font-semibold ${
                                done
                                  ? 'text-slate-900 dark:text-white'
                                  : 'text-slate-400'
                              }`}
                            >
                              {stepLabel}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800/60"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-9 w-9 rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-semibold text-slate-900 dark:text-white">
                              {item.name}
                            </p>
                            <p className="text-slate-500">
                              Qty: {item.quantity}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="max-w-lg rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <User className="h-5 w-5 text-indigo-600" />
              Profile Information
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                <dt className="text-slate-500">Full Name</dt>
                <dd className="font-semibold text-slate-900 dark:text-white">
                  {user?.name}
                </dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                <dt className="text-slate-500">Email</dt>
                <dd className="font-semibold text-slate-900 dark:text-white">
                  {user?.email}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Account Role</dt>
                <dd className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700 uppercase dark:bg-indigo-950/60 dark:text-indigo-300">
                  {user?.role || 'customer'}
                </dd>
              </div>
            </dl>
          </div>
        )}

        {activeTab === 'addresses' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="flex items-start justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 text-indigo-600" />
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {addr.label}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                        {addr.street}, {addr.city} {addr.postalCode}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setAddresses((prev) =>
                        prev.filter((a) => a.id !== addr.id)
                      )
                    }
                    aria-label="Delete address"
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleAddAddress}
              className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs lg:col-span-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                <Plus className="h-4 w-4 text-indigo-600" />
                Add Address
              </h2>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="Label (e.g. Home, Office)"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="Street Address *"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City *"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="Postal Code *"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Save Address
              </button>
            </form>
          </div>
        )}

        {activeTab === 'wishlist' &&
          (wishlist.length === 0 ? (
            <EmptyState
              icon={Heart}
              title="No saved items"
              description="Save items you love while browsing."
              actionLabel="Explore Shop"
              actionTo="/shop"
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {wishlist.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <Link to={`/product/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="aspect-[4/3] w-full rounded-xl object-cover"
                    />
                    <h3 className="mt-3 line-clamp-1 text-sm font-bold text-slate-900 dark:text-white">
                      {product.name}
                    </h3>
                    <p className="text-sm font-bold text-indigo-600">
                      {formatCurrency(product.price)}
                    </p>
                  </Link>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(product);
                        removeFromWishlist(product.id);
                        showToast(`Moved ${product.name} to cart`);
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-slate-900 py-2 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      Add to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(product.id)}
                      aria-label="Remove from wishlist"
                      className="rounded-xl border border-slate-200 px-2.5 text-rose-600 dark:border-slate-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ))}
      </div>
    </main>
  );
}
