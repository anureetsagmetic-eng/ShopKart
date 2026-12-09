import { Check, Copy, Tag } from 'lucide-react';
import { useState } from 'react';
import { COUPONS } from '../data/storefrontData';
import { useToast } from '../hooks/useToast';

export function CouponStrip() {
  const { showToast } = useToast();
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard fallback ignored in restricted contexts
    }
    setCopiedCode(code);
    showToast(`Copied coupon ${code}`);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section
      aria-label="Available discount coupons"
      className="relative rounded-2xl border border-[#E4DED3] bg-[#EAE4D9] p-5 sm:px-6 sm:py-5 dark:border-stone-800 dark:bg-[#23201C]"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25231F] text-[#F5F1E9] dark:bg-[#78816B]">
            <Tag className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-[#25231F] dark:text-[#F5F1E9]">
              Seasonal Savings at Checkout
            </h2>
            <p className="text-xs text-[#77736B] dark:text-[#A8A298]">
              Click any code to copy and apply it in your cart.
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
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#E4DED3] bg-white px-3.5 py-2 text-left transition hover:border-[#78816B] active:scale-[0.98] dark:border-stone-700 dark:bg-stone-900"
              >
                <div>
                  <span className="block font-mono text-xs font-bold text-[#25231F] dark:text-[#F5F1E9]">
                    {coupon.code}
                  </span>
                  <span className="block text-[11px] text-[#77736B] dark:text-[#A8A298]">
                    {coupon.description}
                  </span>
                </div>
                {isCopied ? (
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#52745A]/15 px-2 py-0.5 text-[11px] font-semibold text-[#52745A]">
                    <Check className="h-3 w-3" />
                    Copied!
                  </span>
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#77736B]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
