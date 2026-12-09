import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROMO_CARDS } from '../data/storefrontData';
import { categoryToSlug } from '../utils/formatCurrency';

export function PromoCard({ promo }) {
  const targetPath =
    promo.category && promo.category !== 'All'
      ? `/category/${categoryToSlug(promo.category)}`
      : '/shop';

  return (
    <Link
      to={targetPath}
      className="group flex flex-col justify-between px-4 py-5 text-left transition hover:bg-[#EAE4D9]/50 dark:hover:bg-stone-800/40"
    >
      <div>
        <span className="text-[10px] font-bold tracking-[0.16em] text-[#B96848] uppercase">
          {promo.badge}
        </span>
        <h3 className="mt-1.5 text-base font-bold text-[#25231F] group-hover:text-[#78816B] dark:text-[#F5F1E9]">
          {promo.title}
        </h3>
        <p className="mt-1 text-xs text-[#77736B] dark:text-[#A8A298]">
          {promo.subtitle}
        </p>
      </div>
      <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold tracking-wider text-[#25231F] uppercase dark:text-[#F5F1E9]">
        Explore
        <ArrowRight className="h-3 w-3 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function PromoCardsRow() {
  return (
    <section
      aria-label="Promotional offers"
      className="grid grid-cols-1 divide-y divide-[#E4DED3] border-y border-[#E4DED3] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4 dark:divide-stone-800 dark:border-stone-800"
    >
      {PROMO_CARDS.map((promo) => (
        <PromoCard key={promo.id} promo={promo} />
      ))}
    </section>
  );
}
