import { createContext, useCallback, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const NavigationContext = createContext(null);

const PAGE_TO_PATH = {
  home: '/',
  shop: '/shop',
  wishlist: '/wishlist',
  auth: '/login',
  login: '/login',
  register: '/register',
  checkout: '/checkout',
  'order-success': '/order-success',
  admin: '/admin',
  cart: '/cart',
  account: '/account',
};

const PATH_TO_PAGE = {
  '/': 'home',
  '/shop': 'shop',
  '/wishlist': 'wishlist',
  '/login': 'auth',
  '/register': 'auth',
  '/checkout': 'checkout',
  '/order-success': 'order-success',
  '/admin': 'admin',
  '/cart': 'cart',
  '/account': 'account',
};

export function NavigationProvider({ children }) {
  const routerNavigate = useNavigate();
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const currentPage = useMemo(() => {
    if (location.pathname.startsWith('/admin')) return 'admin';
    if (location.pathname.startsWith('/category')) return 'shop';
    if (location.pathname.startsWith('/product')) return 'product';
    return PATH_TO_PAGE[location.pathname] || 'home';
  }, [location.pathname]);

  const navigate = useCallback(
    (target) => {
      const path = target.startsWith('/')
        ? target
        : PAGE_TO_PATH[target] || '/';
      routerNavigate(path);
    },
    [routerNavigate]
  );

  return (
    <NavigationContext.Provider
      value={{
        currentPage,
        navigate,
        selectedCategory,
        setSelectedCategory,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}
