import {
  BarChart3,
  Edit3,
  LayoutDashboard,
  Package,
  Plus,
  RotateCcw,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { useCart } from '../hooks/useCart';
import { usePageMeta } from '../hooks/usePageMeta';
import { useProducts } from '../hooks/useProducts';
import { useToast } from '../hooks/useToast';
import { formatCurrency } from '../utils/formatCurrency';

function AdminDashboardView() {
  const { products, categories } = useProducts();
  const { orders } = useCart();

  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const lowStockCount = products.filter((p) => p.stock <= 3).length;
  const pureCategories = categories.filter((c) => c !== 'All');

  const categoryStats = pureCategories.map((cat) => {
    const items = products.filter((p) => p.category === cat);
    return { name: cat, count: items.length };
  });
  const maxCount = Math.max(1, ...categoryStats.map((c) => c.count));

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Total Revenue
          </span>
          <p className="mt-1 text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            {formatCurrency(totalRevenue)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Total Orders
          </span>
          <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {orders.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Catalog Products
          </span>
          <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {products.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Low / Out of Stock
          </span>
          <p className="mt-1 text-2xl font-bold text-rose-600">
            {lowStockCount}
          </p>
        </div>
      </div>

      {/* Category Distribution Chart */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <BarChart3 className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          Catalog by Category
        </h2>
        <div className="mt-5 space-y-3">
          {categoryStats.map((cat) => (
            <div key={cat.name} className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>{cat.name}</span>
                <span>{cat.count} products</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${Math.round((cat.count / maxCount) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AdminProductsView() {
  const {
    products,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
    resetProducts,
  } = useProducts();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [stock, setStock] = useState('15');
  const [badge, setBadge] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim() || !price || Number(price) <= 0) {
      setError('Please enter a valid product name and positive price.');
      return;
    }
    setError('');
    addProduct({
      name,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      category: category || 'Electronics',
      stock: Number(stock || 15),
      badge: badge || undefined,
      image,
      description,
    });
    setName('');
    setPrice('');
    setOriginalPrice('');
    setStock('15');
    setBadge('');
    setImage('');
    setDescription('');
    showToast('Product added to catalog');
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingProduct) return;
    updateProduct(editingProduct.id, {
      name: editingProduct.name,
      price: Number(editingProduct.price),
      category: editingProduct.category,
      stock: Number(editingProduct.stock),
      badge: editingProduct.badge || undefined,
    });
    setEditingProduct(null);
    showToast('Product updated');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            resetProducts();
            showToast('Catalog reset to defaults', { type: 'info' });
          }}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Default Catalog
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <section className="lg:col-span-4">
          <form
            onSubmit={handleAdd}
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <Plus className="h-5 w-5 text-indigo-600" />
              Add Product
            </h2>
            <div className="mt-4 space-y-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Product Name *"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Price ($) *"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <input
                  type="number"
                  step="0.01"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value)}
                  placeholder="Old Price ($)"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  {categories
                    .filter((c) => c !== 'All')
                    .map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                </select>
                <input
                  type="number"
                  min="0"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  placeholder="Stock"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <select
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="">No Badge</option>
                <option value="Best Seller">Best Seller</option>
                <option value="New">New</option>
                <option value="Hot Deal">Hot Deal</option>
              </select>
              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="Image URL (optional)"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description (optional)"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              {error && (
                <p className="text-xs font-medium text-rose-600">{error}</p>
              )}
              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Add Product
              </button>
            </div>
          </form>
        </section>

        <section className="lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Products ({products.length})
              </h2>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-12 w-12 shrink-0 rounded-xl object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {product.name}
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span>{product.category}</span>
                        <span>·</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          {formatCurrency(product.price)}
                        </span>
                        <span>·</span>
                        <span>Stock: {product.stock}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <button
                      type="button"
                      onClick={() => setEditingProduct({ ...product })}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteProduct(product.id);
                        showToast('Product deleted', { type: 'info' });
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/60"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setEditingProduct(null)}
            aria-hidden="true"
          />
          <form
            onSubmit={handleSaveEdit}
            className="relative z-10 w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Edit Product
              </h3>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <input
              type="text"
              value={editingProduct.name}
              onChange={(e) =>
                setEditingProduct({ ...editingProduct, name: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                step="0.01"
                value={editingProduct.price}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    price: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <input
                type="number"
                value={editingProduct.stock}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    stock: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Save Changes
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function AdminOrdersView() {
  const { orders, updateOrderStatus } = useCart();
  const { showToast } = useToast();

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Orders ({orders.length})
        </h2>
      </div>

      {orders.length === 0 ? (
        <div className="p-12 text-center text-sm text-slate-500">
          No orders have been placed yet.
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
            >
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  #{order.id} · {order.customer?.fullName}
                </p>
                <p className="text-xs text-slate-500">
                  {order.date} · {order.items?.length || 0} items ·{' '}
                  <strong className="text-slate-900 dark:text-white">
                    {formatCurrency(order.total)}
                  </strong>
                </p>
              </div>

              <select
                value={order.status || 'Processing'}
                onChange={(e) => {
                  updateOrderStatus(order.id, e.target.value);
                  showToast(`Order #${order.id} marked ${e.target.value}`);
                }}
                aria-label={`Update status for order ${order.id}`}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function AdminPage() {
  usePageMeta('Admin Dashboard — ShopKart', 'Manage ShopKart products and orders.');
  const location = useLocation();

  const navLinks = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
    { to: '/admin/products', label: 'Products', icon: Package },
    { to: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  ];

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Admin' }]} />

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Admin Console
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Monitor store metrics, manage products, and update order statuses.
          </p>
        </div>

        <nav className="flex flex-wrap gap-2">
          {navLinks.map(({ to, label, icon: Icon, exact }) => {
            const active = exact
              ? location.pathname === to
              : location.pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>

      <Routes>
        <Route index element={<AdminDashboardView />} />
        <Route path="products" element={<AdminProductsView />} />
        <Route path="orders" element={<AdminOrdersView />} />
      </Routes>
    </main>
  );
}
