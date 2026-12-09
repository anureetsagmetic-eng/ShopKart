import { Check, Copy, Tag } from 'lucide-react';
import { useState } from 'react';
import { COUPONS } from '../data/storefrontData';

export function CouponStrip() {
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard fallback ignored in restricted contexts
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section
      aria-label="Available discount coupons"
      className="relative rounded-2xl border border-dashed border-indigo-300 bg-indigo-50/60 p-4 sm:px-6 sm:py-5 dark:border-indigo-800 dark:bg-indigo-950/30"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <Tag className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Extra Savings at Checkout
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Click any coupon code to copy and apply it in your cart.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {COUPONS.map((coupon) => {
            const isCopied = copiedCode === coupon.code;
            return (
              <button
                key={coupon.code}
                type="button"
                onClick={() => handleCopy(coupon.code)}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white px-3.5 py-2 text-left shadow-2xs transition hover:border-indigo-400 hover:bg-indigo-50/50 active:scale-[0.98]"
              >
                <div>
                  <span className="block font-mono text-xs font-bold text-indigo-700">
                    {coupon.code}
                  </span>
                  <span className="block text-[11px] text-slate-600">
                    {coupon.description}
                  </span>
                </div>
                {isCopied ? (
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                    <Check className="h-3 w-3" />
                    Copied!
                  </span>
                ) : (
                  <Copy className="h-3.5 w-3.5 text-slate-400" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
