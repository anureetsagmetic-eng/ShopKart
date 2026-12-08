import { CartDrawer } from './components/CartDrawer';
import { Header } from './components/Header';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { NavigationProvider } from './context/NavigationContext';
import { ProductsProvider } from './context/ProductsContext';
import { WishlistProvider } from './context/WishlistContext';
import { useNavigation } from './hooks/useNavigation';
import { AdminPage } from './pages/AdminPage';
import { AuthPage } from './pages/AuthPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { Home } from './pages/Home';
import { OrderSuccessPage } from './pages/OrderSuccessPage';
import { WishlistPage } from './pages/WishlistPage';

function AppShell() {
  const { currentPage } = useNavigation();

  const renderPage = () => {
    switch (currentPage) {
      case 'wishlist':
        return <WishlistPage />;
      case 'auth':
        return <AuthPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'order-success':
        return <OrderSuccessPage />;
      case 'admin':
        return <AdminPage />;
      case 'home':
      default:
        return <Home />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />
      <div className="flex flex-1 flex-col">{renderPage()}</div>
      <footer className="border-t border-slate-200/80 bg-white py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} ShopKart. All rights reserved.
      </footer>
      <CartDrawer />
    </div>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <AuthProvider>
        <ProductsProvider>
          <WishlistProvider>
            <CartProvider>
              <AppShell />
            </CartProvider>
          </WishlistProvider>
        </ProductsProvider>
      </AuthProvider>
    </NavigationProvider>
  );
}
