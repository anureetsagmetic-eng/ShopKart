import { christmasConfig } from './config';

// Configurable seasonal demo discounts on existing products.
// Only applied when Christmas Mode is active and christmasDeals is enabled.
export const CHRISTMAS_DEALS_CONFIG = [
  { productId: 1, discountPercent: 20, badgeLabel: 'Christmas Deal' },
  { productId: 2, discountPercent: 15, badgeLabel: 'Holiday Offer' },
  { productId: 7, discountPercent: 20, badgeLabel: 'Stocking Stuffer' },
  { productId: 8, discountPercent: 15, badgeLabel: 'Gift Deal' },
  { productId: 9, discountPercent: 25, badgeLabel: 'Festive Sale' },
  { productId: 5, discountPercent: 18, badgeLabel: 'Holiday Pick' },
];

export function applyChristmasDeal(product, isChristmas) {
  if (
    !product ||
    !isChristmas ||
    !christmasConfig.active ||
    !christmasConfig.features.christmasDeals
  ) {
    return product;
  }

  const deal = CHRISTMAS_DEALS_CONFIG.find(
    (item) => String(item.productId) === String(product.id)
  );
  if (!deal) return product;

  const baseOriginal =
    product.originalPrice && product.originalPrice > product.price
      ? product.originalPrice
      : product.price;
  const discountedPrice = Number(
    (baseOriginal * (1 - deal.discountPercent / 100)).toFixed(2)
  );

  return {
    ...product,
    originalPrice: baseOriginal,
    price: discountedPrice,
    discountPercent: deal.discountPercent,
    badge: deal.badgeLabel,
    isChristmasDeal: true,
    isDemoDeal: true,
  };
}

export function getChristmasDealProducts(allProducts, isChristmas) {
  if (
    !isChristmas ||
    !christmasConfig.active ||
    !christmasConfig.features.christmasDeals
  ) {
    return [];
  }

  return CHRISTMAS_DEALS_CONFIG.map((deal) => {
    const base = allProducts.find(
      (p) => String(p.id) === String(deal.productId)
    );
    return base ? applyChristmasDeal(base, true) : null;
  }).filter(Boolean);
}
