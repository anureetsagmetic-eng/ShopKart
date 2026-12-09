export const ANNOUNCEMENTS = [
  'Free shipping on orders over $50 — Shop now!',
  'Use code WELCOME10 for 10% off your first order',
  'Winter Sale: Up to 40% off Electronics & Fashion',
  '30-Day Hassle-Free Returns & Secure Checkout',
];

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    eyebrow: 'Winter Collection 2026',
    headline: 'Elevate Your Everyday Tech & Gear',
    subtext:
      'Discover flagship monitors, wireless audio, and smart essentials engineered for modern living.',
    ctaText: 'Shop Electronics',
    category: 'Electronics',
    gradient: 'from-slate-900 via-indigo-950 to-indigo-800',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'slide-2',
    eyebrow: 'New Season Arrivals',
    headline: 'Effortless Style, Crafted to Last',
    subtext:
      'Explore breathable linen, cashmere knits, footwear, and everyday accessories at up to 30% off.',
    ctaText: 'Explore Fashion',
    category: 'Fashion',
    gradient: 'from-slate-900 via-slate-800 to-indigo-900',
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'slide-3',
    eyebrow: 'Kitchen & Living',
    headline: 'Warm Spaces, Smarter Kitchens',
    subtext:
      'Upgrade your home with cast iron cookware, gooseneck kettles, and minimalist lighting.',
    ctaText: 'Shop Home & Kitchen',
    category: 'Home & Kitchen',
    gradient: 'from-indigo-950 via-slate-900 to-slate-800',
    image:
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'slide-4',
    eyebrow: 'Active & Outdoors',
    headline: 'Gear Up for Every Workout',
    subtext:
      'Cork yoga mats, adjustable dumbbells, and insulated bottles built for daily performance.',
    ctaText: 'Shop Sports',
    category: 'Sports',
    gradient: 'from-slate-900 via-indigo-900 to-slate-900',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=80',
  },
];

export const PROMO_CARDS = [
  {
    id: 'promo-audio',
    title: 'Flat 20% Off Audio',
    subtitle: 'Headphones, earbuds & studio mics',
    badge: 'Limited Time',
    category: 'Audio',
    accent: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
  },
  {
    id: 'promo-fashion',
    title: 'Up to 25% Off Fashion',
    subtitle: 'Apparel, footwear & everyday bags',
    badge: 'Season Sale',
    category: 'Fashion',
    accent: 'bg-rose-50 text-rose-700 border-rose-200/70',
  },
  {
    id: 'promo-beauty',
    title: 'Glow Essentials',
    subtitle: 'Serums, fragrances & skincare sets',
    badge: 'New Arrivals',
    category: 'Beauty',
    accent: 'bg-amber-50 text-amber-800 border-amber-200/70',
  },
  {
    id: 'promo-returns',
    title: '30-Day Free Returns',
    subtitle: 'Shop risk-free with instant refunds',
    badge: 'ShopKart Promise',
    category: 'All',
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
  },
];

export const DEAL_OF_THE_DAY = {
  productId: 1,
  badge: 'Deal of the Day',
  soldCount: 38,
  totalStock: 50,
  discountPercent: 30,
  originalPrice: 285.0,
  dealPrice: 199.99,
};

export const COUPONS = [
  {
    code: 'WELCOME10',
    description: '10% off any order',
    discountPercent: 10,
  },
  {
    code: 'SAVE15',
    description: '15% off orders over $100',
    discountPercent: 15,
    minSubtotal: 100,
  },
  {
    code: 'WINTER20',
    description: '20% off orders over $200',
    discountPercent: 20,
    minSubtotal: 200,
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Priya Sharma',
    role: 'Verified Buyer · Electronics',
    rating: 5,
    quote:
      'Ordered the 4K monitor and wireless headphones — arrived in two days with immaculate packaging. Easily my go-to store now.',
  },
  {
    id: 't2',
    name: 'Daniel Brooks',
    role: 'Verified Buyer · Home & Kitchen',
    rating: 5,
    quote:
      'The Cast Iron Dutch Oven and gooseneck kettle feel heirloom-quality. Checkout with the coupon code was effortless.',
  },
  {
    id: 't3',
    name: 'Hannah Chen',
    role: 'Verified Buyer · Fashion',
    rating: 5,
    quote:
      'Love how easy it is to save items to my wishlist and compare reviews. The cashmere crewneck exceeded expectations.',
  },
];
