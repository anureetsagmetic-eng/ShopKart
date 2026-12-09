export function formatCurrency(amount, { currency = 'USD', locale = 'en-US' } = {}) {
  const value = Number(amount) || 0;
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function categoryToSlug(category) {
  return encodeURIComponent(
    category.toLowerCase().replace(/&/g, 'and').replace(/\s+/g, '-')
  );
}

export function slugToCategory(slug, categories = []) {
  if (!slug) return 'All';
  const normalized = decodeURIComponent(slug).toLowerCase();
  const match = categories.find(
    (cat) => categoryToSlug(cat) === normalized || cat.toLowerCase() === normalized
  );
  return match || 'All';
}
