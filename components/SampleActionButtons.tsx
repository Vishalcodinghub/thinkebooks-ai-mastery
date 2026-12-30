'use client';

import { ArrowUpRight, Check, ShoppingBag } from 'lucide-react';
import type { EbookProduct } from '@/lib/ebooks';
import { useCart } from './CartProvider';

export function SampleActionButtons({ ebook }: { ebook: EbookProduct }) {
  const { hasItem, toggleItem } = useCart();
  const inCart = hasItem(ebook.slug);

  return (
    <div className="mt-5 space-y-2.5">
      <a
        href={ebook.paymentLinkUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#b9a5ff] px-5 py-3 text-[14.5px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff] tabular-nums"
      >
        <span>Buy now · ₹{ebook.priceInr}</span>
        <ArrowUpRight className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
      </a>

      <button
        type="button"
        onClick={() => toggleItem(ebook.slug)}
        aria-pressed={inCart}
        className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-5 py-2.5 text-[14px] font-semibold transition-colors ${
          inCart
            ? 'border-[#b9a5ff]/45 bg-[#b9a5ff]/[0.12] text-[#dfd5ff]'
            : 'border-white/[0.12] bg-[#0b0913] text-[#e5e0f4] hover:border-[#b9a5ff]/45'
        }`}
      >
        {inCart ? (
          <>
            <Check className="h-4 w-4 text-[#b9a5ff]" strokeWidth={2.5} aria-hidden="true" />
            <span>Added to Cart · Remove</span>
          </>
        ) : (
          <>
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Add to Cart</span>
          </>
        )}
      </button>
    </div>
  );
}
