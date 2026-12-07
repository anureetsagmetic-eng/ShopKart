import { CartDrawer } from '../components/CartDrawer';
import { Header } from '../components/Header';
import { ProductCard } from '../components/ProductCard';
import { products } from '../services/products';

export function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Featured Products
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Curated everyday essentials with a clean, modern design.
            </p>
          </div>
          <span className="text-sm font-medium text-slate-500">
            Showing {products.length} products
          </span>
        </div>

        <section
          aria-label="Product catalog"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      </main>

      <footer className="border-t border-slate-200/80 bg-white py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} ShopKart. All rights reserved.
      </footer>

      <CartDrawer />
    </div>
  );
}
