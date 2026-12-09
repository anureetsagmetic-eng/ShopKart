import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
      <Link
        to="/"
        className="inline-flex items-center gap-1 transition hover:text-indigo-600 dark:hover:text-indigo-400"
      >
        <Home className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            {isLast || !item.to ? (
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.to}
                className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
