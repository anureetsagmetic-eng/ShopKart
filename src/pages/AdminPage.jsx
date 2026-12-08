import {
  ArrowLeft,
  Package,
  Plus,
  RotateCcw,
  Star,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigation } from '../hooks/useNavigation';
import { useProducts } from '../hooks/useProducts';

export function AdminPage() {
  const { products, categories, addProduct, deleteProduct, resetProducts } =
    useProducts();
  const { navigate } = useNavigation();

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const totalReviews = products.reduce(
    (sum, p) => sum + (p.reviews?.length || 0),
    0
  );
  const avgPrice =
    products.length > 0
      ? products.reduce((sum, p) => sum + p.price, 0) / products.length
      : 0;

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
      category: category || 'General',
      image,
      description,
    });

    setName('');
    setPrice('');
    setCategory('');
    setImage('');
    setDescription('');
    setSuccessMsg('Product added to catalog!');
    setTimeout(() => setSuccessMsg(''), 2500);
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
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage your product catalog: add new products or remove existing
            ones.
          </p>
        </div>

        <button
          type="button"
          onClick={resetProducts}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Default Catalog
        </button>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <span className="text-xs font-medium text-slate-500">
            Total Products
          </span>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {products.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <span className="text-xs font-medium text-slate-500">Categories</span>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {Math.max(0, categories.length - 1)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <span className="text-xs font-medium text-slate-500">Avg. Price</span>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            ${avgPrice.toFixed(2)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <span className="text-xs font-medium text-slate-500">
            Total Reviews
          </span>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {totalReviews}
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <section className="lg:col-span-4">
          <form
            onSubmit={handleAdd}
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
          >
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <Plus className="h-5 w-5 text-indigo-600" />
              Add New Product
            </h2>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Product Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Wireless Studio Speaker"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Price ($) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="99.99"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Category
                  </label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="Audio"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Image URL (Optional)
                </label>
                <input
                  type="url"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Description (Optional)
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief product highlight..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              {error && (
                <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                  {error}
                </p>
              )}
              {successMsg && (
                <p className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
                  {successMsg}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                <Plus className="h-4 w-4" />
                Add Product
              </button>
            </div>
          </form>
        </section>

        <section className="lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <Package className="h-5 w-5 text-indigo-600" />
                Product Inventory ({products.length})
              </h2>
            </div>

            {products.length === 0 ? (
              <div className="p-12 text-center text-sm text-slate-500">
                No products in catalog. Add one using the form or reset to
                defaults.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-14 w-14 shrink-0 rounded-xl bg-slate-100 object-cover"
                      />
                      <div>
                        <h3 className="text-sm font-semibold text-slate-900">
                          {product.name}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                            {product.category}
                          </span>
                          <span className="font-semibold text-slate-900">
                            ${product.price.toFixed(2)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                            {(product.rating ?? 4.5).toFixed(1)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteProduct(product.id)}
                      aria-label={`Delete ${product.name}`}
                      className="inline-flex items-center justify-center gap-1.5 self-end rounded-xl border border-rose-200 bg-rose-50/70 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-100 sm:self-auto"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
