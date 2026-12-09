import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

const STYLES = {
  success:
    'border-emerald-200 bg-white text-slate-900 dark:border-emerald-800 dark:bg-slate-900 dark:text-slate-100',
  error:
    'border-rose-200 bg-white text-slate-900 dark:border-rose-800 dark:bg-slate-900 dark:text-slate-100',
  info: 'border-indigo-200 bg-white text-slate-900 dark:border-indigo-800 dark:bg-slate-900 dark:text-slate-100',
};

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed right-4 bottom-20 z-50 flex w-full max-w-xs flex-col gap-2 sm:right-6"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={`pointer-events-auto flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium shadow-lg ${
            STYLES[toast.type] || STYLES.success
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-500" />
          ) : toast.type === 'info' ? (
            <Info className="h-4 w-4 shrink-0 text-indigo-500" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
          )}
          <span className="flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={() => removeToast(toast.id)}
            aria-label="Dismiss notification"
            className="rounded-md p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
