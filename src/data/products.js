import { products as baseProducts } from '../services/products';
import { categoryToSlug } from '../utils/formatCurrency';

const DEFAULT_SPECS = {
  Electronics: {
    Warranty: '2-Year Limited Warranty',
    Connectivity: 'USB-C / Wireless',
    Material: 'Anodized Aluminum & Matte Polycarbonate',
    InTheBox: 'Device, Braided Cable, Quick Start Guide',
  },
  Fashion: {
    Fit: 'Modern Tailored Fit',
    Care: 'Gentle wash or spot clean',
    Origin: 'Ethically Crafted',
    Packaging: 'Recycled Kraft Dust Bag',
  },
  Audio: {
    Drivers: '40mm Custom Dynamic',
    Battery: 'Up to 30 Hours Playback',
    Connectivity: 'Bluetooth 5.3 + Multipoint',
    Warranty: '2-Year Audio Care',
  },
  'Home & Kitchen': {
    Care: 'Hand wash recommended',
    Material: 'Food-Grade / Artisanal Finish',
    Warranty: '5-Year Craftsmanship Guarantee',
  },
  Beauty: {
    Formulation: 'Dermatologist Tested, Cruelty-Free',
    Origin: 'Small-Batch Botanical Blend',
    ShelfLife: '24 Months',
  },
  Sports: {
    Durability: 'Sweat & Impact Resistant',
    Usage: 'Indoor & Outdoor Training',
    Warranty: '1-Year Performance Guarantee',
  },
  Photography: {
    Mount: 'Universal 1/4"-20 & Multi-System',
    Build: 'Weather-Sealed Precision Alloy',
    Warranty: '2-Year Optics Warranty',
  },
};

export const catalogProducts = baseProducts.map((p) => ({
  ...p,
  images: p.images?.length
    ? p.images
    : [
        p.image,
        `${p.image}&sat=-20`,
        `${p.image}&bri=5`,
      ],
  specs: p.specs || DEFAULT_SPECS[p.category] || DEFAULT_SPECS.Electronics,
  tags: p.tags || [
    p.category.toLowerCase(),
    p.badge ? p.badge.toLowerCase() : 'featured',
  ],
  description:
    p.description ||
    `Thoughtfully designed ${p.name.toLowerCase()} crafted for reliable everyday performance and modern style.`,
}));

export function getProducts() {
  return catalogProducts;
}

export function getProductById(id) {
  const numId = Number(id);
  return catalogProducts.find((p) => p.id === numId || String(p.id) === String(id)) || null;
}

export function getProductsByCategory(categoryOrSlug) {
  if (!categoryOrSlug || categoryOrSlug === 'All') return catalogProducts;
  const normalized = categoryOrSlug.toLowerCase();
  return catalogProducts.filter(
    (p) =>
      p.category.toLowerCase() === normalized ||
      categoryToSlug(p.category) === normalized
  );
}

export function getRelatedProducts(product, limit = 6) {
  if (!product) return catalogProducts.slice(0, limit);
  return catalogProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}
