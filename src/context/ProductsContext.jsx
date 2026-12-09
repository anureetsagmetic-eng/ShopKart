import { createContext, useEffect, useMemo, useState } from 'react';
import { products as initialProducts } from '../services/products';

export const ProductsContext = createContext(null);

const PRODUCTS_KEY = 'shopkart_products';
const CATALOG_VERSION_KEY = 'shopkart_catalog_version';
const CURRENT_CATALOG_VERSION = '7';

const DEFAULT_REVIEWS = {
  1: [
    {
      id: 'r1-1',
      author: 'Aarav M.',
      rating: 5,
      comment: 'Crystal clear sound and the ANC blocks out my entire commute.',
      date: '2026-10-14',
    },
    {
      id: 'r1-2',
      author: 'Sophia L.',
      rating: 4,
      comment: 'Super comfortable earcups even after 4 hours of work.',
      date: '2026-11-02',
    },
  ],
  2: [
    {
      id: 'r2-1',
      author: 'Liam K.',
      rating: 5,
      comment: 'Minimalist look goes with everything and battery lasts all week.',
      date: '2026-10-20',
    },
  ],
  3: [
    {
      id: 'r3-1',
      author: 'Maya R.',
      rating: 5,
      comment: 'Lightweight, great arch support for daily 5k runs.',
      date: '2026-11-11',
    },
    {
      id: 'r3-2',
      author: 'Noah T.',
      rating: 4,
      comment: 'True to size and very breathable mesh.',
      date: '2026-11-18',
    },
  ],
  4: [
    {
      id: 'r4-1',
      author: 'Elena V.',
      rating: 4,
      comment: 'Love the retro frame and polarized lenses work great in bright sun.',
      date: '2026-09-29',
    },
  ],
  6: [
    {
      id: 'r6-1',
      author: 'Marcus W.',
      rating: 5,
      comment: 'Tactile switches feel crisp and wireless latency is zero.',
      date: '2026-11-22',
    },
  ],
  41: [
    {
      id: 'r41-1',
      author: 'Priya S.',
      rating: 5,
      comment: 'Sharp 4K text and single-cable USB-C charging is a game changer.',
      date: '2026-11-25',
    },
  ],
  49: [
    {
      id: 'r49-1',
      author: 'Hannah C.',
      rating: 5,
      comment: 'Incredibly soft cashmere knit without any itchiness.',
      date: '2026-11-28',
    },
  ],
  53: [
    {
      id: 'r53-1',
      author: 'Chloe D.',
      rating: 5,
      comment: 'Noticed brighter skin within two weeks. Absorbs quickly.',
      date: '2026-11-30',
    },
  ],
  60: [
    {
      id: 'r60-1',
      author: 'Daniel B.',
      rating: 5,
      comment: 'Heats evenly and cleans up easily. Built like a tank.',
      date: '2026-12-01',
    },
  ],
  65: [
    {
      id: 'r65-1',
      author: 'Samira K.',
      rating: 5,
      comment: 'Best grip I have ever had on a cork mat, zero slipping.',
      date: '2026-12-02',
    },
  ],
};

function enrichProduct(product) {
  const reviews = product.reviews ?? DEFAULT_REVIEWS[product.id] ?? [];
  const reviewCount = reviews.length;
  const rating =
    reviewCount > 0
      ? Number(
          (
            reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount
          ).toFixed(1)
        )
      : null;

  const originalPrice = product.originalPrice ?? product.oldPrice;
  const discountPercent =
    product.discountPercent ??
    (originalPrice && originalPrice > product.price
      ? Math.round(((originalPrice - product.price) / originalPrice) * 100)
      : undefined);

  return {
    ...product,
    reviews,
    reviewCount,
    rating,
    originalPrice,
    discountPercent,
    stock: product.stock ?? 15,
  };
}

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(PRODUCTS_KEY);
      const savedVersion = localStorage.getItem(CATALOG_VERSION_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          if (savedVersion === CURRENT_CATALOG_VERSION) {
            return parsed.map(enrichProduct);
          }
          const defaultById = new Map(initialProducts.map((p) => [p.id, p]));
          const syncedParsed = parsed.map((p) => {
            const def = defaultById.get(p.id);
            if (!def) return p;
            return {
              ...p,
              category: def.category,
              image: def.image,
              originalPrice: def.originalPrice,
              discountPercent: def.discountPercent,
              badge: def.badge,
              stock: def.stock,
              description: def.description ?? p.description,
            };
          });
          const existingIds = new Set(parsed.map((p) => p.id));
          const missingDefaults = initialProducts.filter(
            (p) => !existingIds.has(p.id)
          );
          localStorage.setItem(CATALOG_VERSION_KEY, CURRENT_CATALOG_VERSION);
          return [...syncedParsed, ...missingDefaults].map(enrichProduct);
        }
      }
      localStorage.setItem(CATALOG_VERSION_KEY, CURRENT_CATALOG_VERSION);
    } catch {
      // Fallback to initial products
    }
    return initialProducts.map(enrichProduct);
  });

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage errors
    }
  }, [products]);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(products.map((p) => p.category).filter(Boolean))
    );
    return ['All', ...unique];
  }, [products]);

  const addProduct = ({
    name,
    price,
    originalPrice,
    category,
    image,
    description,
    badge,
    stock,
  }) => {
    const newProduct = enrichProduct({
      id: Date.now(),
      name: name.trim(),
      price: Number(price),
      ...(originalPrice && Number(originalPrice) > Number(price)
        ? { originalPrice: Number(originalPrice) }
        : {}),
      category: category.trim() || 'Electronics',
      ...(badge ? { badge } : {}),
      stock: stock !== undefined && stock !== '' ? Number(stock) : 15,
      image:
        image.trim() ||
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
      description: description?.trim() || '',
      reviews: [],
    });
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  };

  const deleteProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const updateProduct = (productId, updates) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        return enrichProduct({
          ...p,
          ...updates,
          price:
            updates.price !== undefined ? Number(updates.price) : p.price,
          stock:
            updates.stock !== undefined ? Number(updates.stock) : p.stock,
        });
      })
    );
  };

  const addReview = (productId, { author, rating, comment }) => {
    setProducts((prev) =>
      prev.map((product) => {
        if (product.id !== productId) return product;
        const newReview = {
          id: `rev-${Date.now()}`,
          author: author.trim() || 'Anonymous',
          rating: Number(rating),
          comment: comment.trim(),
          date: new Date().toISOString().split('T')[0],
        };
        const updatedReviews = [newReview, ...(product.reviews || [])];
        return enrichProduct({
          ...product,
          reviews: updatedReviews,
        });
      })
    );
  };

  const resetProducts = () => {
    setProducts(initialProducts.map(enrichProduct));
  };

  return (
    <ProductsContext.Provider
      value={{
        products,
        categories,
        addProduct,
        updateProduct,
        deleteProduct,
        addReview,
        resetProducts,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}
