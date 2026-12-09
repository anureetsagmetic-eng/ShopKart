import { ArrowRight } from 'lucide-react';
import { PROMO_CARDS } from '../data/storefrontData';
import { useLenis } from '../hooks/useLenis';

export function PromoCard({ promo, onSelectCategory }) {
  const { scrollTo } = useLenis();

  const handleClick = () => {
    if (promo.category) {
      onSelectCategory?.(promo.category);
    }
    scrollTo('#catalog', { offset: -80 });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
    >
      <div>
        <span
          className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${promo.accent}`}
        >
          {promo.badge}
        </span>
        <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
          {promo.title}
        </h3>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
          {promo.subtitle}
        </p>
      </div>
      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
        Explore
        <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
      </span>
    </button>
  );
}

export function PromoCardsRow({ onSelectCategory }) {
  return (
    <section
      aria-label="Promotional offers"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {PROMO_CARDS.map((promo) => (
        <PromoCard
          key={promo.id}
          promo={promo}
          onSelectCategory={onSelectCategory}
        />
      ))}
    </section>
  );
}
