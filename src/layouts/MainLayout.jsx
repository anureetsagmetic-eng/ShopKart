import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { CartDrawer } from '../components/CartDrawer';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { BackToTopButton } from '../components/StorefrontSections';
import { SeasonalDecorations } from '../components/campaigns/SeasonalDecorations';
import { ToastContainer } from '../components/ui/ToastContainer';
import { useLenis } from '../hooks/useLenis';

export function MainLayout() {
  const location = useLocation();
  const { scrollTo } = useLenis();

  useEffect(() => {
    scrollTo(0, { immediate: true });
  }, [location.pathname, scrollTo]);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--sk-bg)] text-[var(--sk-text)]">
      <SeasonalDecorations />
      <AnnouncementBar />
      <Header />
      <div
        key={location.pathname}
        className="route-transition flex flex-1 flex-col"
      >
        <Outlet />
      </div>
      <Footer />
      <CartDrawer />
      <BackToTopButton />
      <ToastContainer />
    </div>
  );
}
