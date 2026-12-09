import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Accordion } from '../components/ui/Accordion';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { usePageMeta } from '../hooks/usePageMeta';
import { useToast } from '../hooks/useToast';

const FAQ_ITEMS = [
  {
    title: 'How long does shipping take?',
    content:
      'Standard shipping takes 3–5 business days and is free on orders over $50. Express Air shipping arrives in 1–2 business days.',
  },
  {
    title: 'What is your return policy?',
    content:
      'We offer hassle-free 30-day returns on all unused items in their original packaging. Refunds are processed within 3 business days of receipt.',
  },
  {
    title: 'How do I apply a coupon code?',
    content:
      'Open your Cart drawer or visit the Cart page, enter a code like WELCOME10 or SAVE15, and click Apply before checking out.',
  },
  {
    title: 'Do your electronics come with a warranty?',
    content:
      'Yes! All electronics, audio gear, and photography equipment include a 2-year manufacturer warranty.',
  },
  {
    title: 'How can I track my order?',
    content:
      'Sign in to your ShopKart account and open the Orders tab to view your real-time order status timeline.',
  },
];

const PAGE_META = {
  about: {
    title: 'About ShopKart',
    subtitle: 'Thoughtfully curated essentials for modern living.',
  },
  contact: {
    title: 'Contact Us',
    subtitle: 'Have a question? Our support team responds within 24 hours.',
  },
  faq: {
    title: 'Frequently Asked Questions',
    subtitle: 'Quick answers on shipping, returns, warranties, and orders.',
  },
  'shipping-returns': {
    title: 'Shipping & Returns',
    subtitle: 'Fast dispatch, transparent rates, and 30-day free returns.',
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How ShopKart protects and respects your personal data.',
  },
  terms: {
    title: 'Terms of Service',
    subtitle: 'The terms governing your use of the ShopKart storefront.',
  },
};

export function StaticPage({ type = 'about' }) {
  const meta = PAGE_META[type] || PAGE_META.about;
  usePageMeta(`${meta.title} — ShopKart`, meta.subtitle);

  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      setError('Please fill in your name, a valid email, and a message.');
      return;
    }
    setError('');
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
    showToast('Message sent! We will reply shortly.');
  };

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumbs items={[{ label: meta.title }]} />

      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {meta.title}
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
          {meta.subtitle}
        </p>
      </div>

      {type === 'about' && (
        <div className="space-y-8">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 leading-relaxed text-slate-600 shadow-2xs sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <p>
              ShopKart was founded with a simple goal: bring together
              dependable electronics, timeless wardrobe staples, clean beauty,
              and enduring home goods in one clutter-free storefront.
            </p>
            <p className="mt-4">
              Every product in our 70+ item catalog is vetted for build quality,
              everyday utility, and honest pricing—backed by 30-day free returns
              and responsive human support.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-100 pt-6 text-center dark:border-slate-800">
              <div>
                <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                  70+
                </p>
                <p className="text-xs font-medium text-slate-500">
                  Curated Products
                </p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                  50k+
                </p>
                <p className="text-xs font-medium text-slate-500">
                  Happy Customers
                </p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                  30-Day
                </p>
                <p className="text-xs font-medium text-slate-500">
                  Free Returns
                </p>
              </div>
            </div>
          </div>

          <Link
            to="/shop"
            className="inline-flex rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            Explore the Catalog
          </Link>
        </div>
      )}

      {type === 'contact' && (
        <div className="grid gap-8 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">Email</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    support@shopkart.demo
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">Phone</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    +1 (800) 555-0194
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Headquarters
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    410 Market St, San Francisco, CA
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs md:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            {sent ? (
              <div className="flex flex-col items-center py-8 text-center">
                <CheckCircle2 className="h-12 w-12 text-emerald-500" />
                <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                  Message Received
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Thanks for reaching out! Our team will reply within 1
                  business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-400">
                    Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Johnson"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-400">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 dark:text-slate-400">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                {error && (
                  <p className="text-xs font-medium text-rose-600">{error}</p>
                )}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {type === 'faq' && <Accordion items={FAQ_ITEMS} />}

      {(type === 'shipping-returns' ||
        type === 'privacy' ||
        type === 'terms') && (
        <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-6 text-sm leading-relaxed text-slate-600 shadow-2xs sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          {type === 'shipping-returns' && (
            <>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Shipping Policy
              </h2>
              <p>
                Orders over $50 qualify for free standard shipping (3–5 business
                days). Express 1–2 day shipping is available at checkout for
                $14.99.
              </p>
              <h2 className="pt-2 text-lg font-bold text-slate-900 dark:text-white">
                30-Day Hassle-Free Returns
              </h2>
              <p>
                If you are not completely satisfied, return any unused item in
                its original packaging within 30 days of delivery for a full
                refund to your original payment method.
              </p>
            </>
          )}
          {type === 'privacy' && (
            <>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Data &amp; Local Storage
              </h2>
              <p>
                ShopKart stores your cart, wishlist, recently viewed items, and
                account preferences locally in your browser. We do not sell or
                share personal data with third-party advertisers.
              </p>
            </>
          )}
          {type === 'terms' && (
            <>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Storefront Terms
              </h2>
              <p>
                All prices are listed in USD and include applicable promotional
                discounts at checkout. Product availability and pricing are
                subject to change without prior notice.
              </p>
            </>
          )}
        </div>
      )}
    </main>
  );
}
