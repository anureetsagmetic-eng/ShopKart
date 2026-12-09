import { createContext, useEffect, useMemo, useState } from 'react';
import { COUPONS } from '../data/storefrontData';

export const CartContext = createContext(null);

const CART_KEY = 'shopkart_cart';
const SAVED_KEY = 'shopkart_saved_for_later';
const ORDERS_KEY = 'shopkart_orders';
export const FREE_SHIPPING_THRESHOLD = 50;

const INITIAL_SAMPLE_ORDERS = [
  {
    id: 'SK-842190',
    date: 'Dec 2, 2026',
    status: 'Delivered',
    customer: {
      fullName: 'Priya Sharma',
      email: 'priya@example.com',
      address: '410 Market St',
      city: 'San Francisco',
      postalCode: '94105',
    },
    paymentMethod: 'card',
    items: [
      {
        id: 1,
        name: 'Wireless Noise-Canceling Headphones',
        price: 199.99,
        quantity: 1,
        image:
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
      },
    ],
    subtotal: 199.99,
    shipping: 0,
    tax: 16.0,
    total: 215.99,
  },
];

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [savedForLater, setSavedForLater] = useState(() => {
    try {
      const saved = localStorage.getItem(SAVED_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDERS_KEY);
      return saved ? JSON.parse(saved) : INITIAL_SAMPLE_ORDERS;
    } catch {
      return INITIAL_SAMPLE_ORDERS;
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(savedForLater));
    } catch {
      // Ignore storage errors
    }
  }, [savedForLater]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  const addToCart = (product, qty = 1) => {
    if (product.stock === 0) return;
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
  };

  const saveForLater = (productId) => {
    const target = items.find((i) => i.id === productId);
    if (!target) return;
    setItems((prev) => prev.filter((i) => i.id !== productId));
    setSavedForLater((prev) =>
      prev.some((i) => i.id === productId) ? prev : [target, ...prev]
    );
  };

  const moveSavedToCart = (productId) => {
    const target = savedForLater.find((i) => i.id === productId);
    if (!target) return;
    setSavedForLater((prev) => prev.filter((i) => i.id !== productId));
    addToCart(target, target.quantity || 1);
  };

  const removeSavedItem = (productId) => {
    setSavedForLater((prev) => prev.filter((i) => i.id !== productId));
  };

  const recordOrder = (order) => {
    const withStatus = { ...order, status: order.status || 'Processing' };
    setLastOrder(withStatus);
    setOrders((prev) => [withStatus, ...prev]);
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const applyCoupon = (rawCode) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      return { ok: false, error: 'Enter a coupon code.' };
    }
    const found = COUPONS.find((c) => c.code === code);
    if (!found) {
      return { ok: false, error: 'Invalid coupon code.' };
    }
    if (found.minSubtotal && subtotal < found.minSubtotal) {
      return {
        ok: false,
        error: `Requires a minimum subtotal of $${found.minSubtotal}.`,
      };
    }
    setAppliedCoupon(found);
    return { ok: true, coupon: found };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.minSubtotal && subtotal < appliedCoupon.minSubtotal) {
      return 0;
    }
    return Number(((subtotal * appliedCoupon.discountPercent) / 100).toFixed(2));
  }, [appliedCoupon, subtotal]);

  const finalSubtotal = Math.max(0, subtotal - discountAmount);

  const value = {
    items,
    savedForLater,
    orders,
    totalItems,
    subtotal,
    discountAmount,
    finalSubtotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    saveForLater,
    moveSavedToCart,
    removeSavedItem,
    clearCart,
    lastOrder,
    setLastOrder,
    recordOrder,
    updateOrderStatus,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
