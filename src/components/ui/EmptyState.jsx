import { Link } from 'react-router-dom';

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionTo,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
      {Icon && (
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--sk-accent-soft)] text-[var(--sk-accent)]">
          <Icon className="h-7 w-7" />
        </span>
      )}
      <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-slate-600 dark:text-slate-400">
          {description}
        </p>
      )}
      {actionLabel &&
        (actionTo ? (
          <Link
            to={actionTo}
            className="mt-6 rounded-xl bg-[var(--sk-accent)] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[var(--sk-accent-hover)]"
          >
            {actionLabel}
          </Link>
        ) : onAction ? (
          <button
            type="button"
            onClick={onAction}
            className="mt-6 rounded-xl bg-[var(--sk-accent)] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[var(--sk-accent-hover)]"
          >
            {actionLabel}
          </button>
        ) : null)}
    </div>
  );
}
