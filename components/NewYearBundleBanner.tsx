'use client';

import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { NEW_YEAR_BUNDLE_OFFER } from '@/lib/ebooks';
import { useCart } from './CartProvider';

export function NewYearBundleBanner() {
  const { addBundle, isBundleApplied } = useCart();

  return (
    <div className="ny-banner relative z-40 border-b border-amber-300/25 bg-[linear-gradient(90deg,#1a1208_0%,#211635_50%,#1a1208_100%)] text-[#fff8e7]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 py-2.5 text-center sm:px-8 sm:text-left">
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[12.5px] leading-snug sm:text-[13.5px]">
          <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold tracking-[0.14em] text-amber-300 uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{NEW_YEAR_BUNDLE_OFFER.label}</span>
          </span>
          <span className="hidden text-white/25 sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="text-[#f5eedc]">
            Buy the{' '}
            <strong className="font-semibold text-white">
              Set of {NEW_YEAR_BUNDLE_OFFER.bookCount} eBooks
            </strong>{' '}
            <span className="text-white/55 line-through tabular-nums">
              ₹{NEW_YEAR_BUNDLE_OFFER.regularTotalInr}
            </span>{' '}
            for just{' '}
            <strong className="font-display font-extrabold text-amber-300 tabular-nums">
              ₹{NEW_YEAR_BUNDLE_OFFER.priceInr}
            </strong>
          </span>
          <span className="rounded bg-amber-400/20 px-1.5 py-0.5 text-[11px] font-bold text-amber-200 tabular-nums">
            Save ₹{NEW_YEAR_BUNDLE_OFFER.savingsInr}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => addBundle(true)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-amber-300 px-3 py-1 text-[12px] font-bold text-[#140e06] transition-colors hover:bg-amber-200 tabular-nums"
          >
            <span>
              {isBundleApplied
                ? `View ₹${NEW_YEAR_BUNDLE_OFFER.priceInr} Bundle`
                : `Grab ₹${NEW_YEAR_BUNDLE_OFFER.priceInr} Deal`}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
          </button>
          <Link
            href="/#new-year-offer"
            className="hidden text-[12px] font-medium text-amber-200/90 underline underline-offset-4 transition-colors hover:text-white md:inline"
          >
            See details
          </Link>
        </div>
      </div>
    </div>
  );
}
