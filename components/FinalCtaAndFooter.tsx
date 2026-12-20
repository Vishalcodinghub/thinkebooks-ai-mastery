import { ArrowRight } from 'lucide-react';
import { EBOOK_CONFIG } from '@/lib/config';
import { BrandMark } from './BrandMark';

export function FinalCtaAndFooter() {
  const year = new Date().getFullYear();

  return (
    <>
      <section className="bg-[linear-gradient(115deg,#081236_0%,#0d2a85_64%,#c2410c_142%)] py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <p className="mb-3 text-[12px] font-semibold tracking-[0.14em] text-[#fb923c] uppercase">
              ThinkEbooks
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.85rem)] leading-[1.08] font-bold tracking-[-0.03em] text-white [text-wrap:balance]">
              Make your next hour
              <br />
              more productive.
            </h2>
          </div>

          <a
            href="#buy"
            className="inline-flex min-h-[52px] items-center gap-2.5 rounded-xl bg-white px-7 py-3.5 text-[15px] font-semibold text-[#0b1640] shadow-[0_14px_28px_-14px_rgba(8,18,54,0.45)] transition-all duration-150 hover:bg-[#fb923c] hover:text-[#0b1640] active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            Get the eBook · ₹{EBOOK_CONFIG.priceInr}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer className="border-t border-[#0b1640]/[0.08] bg-[#f6f8fc]">
        <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-4 px-5 py-8 text-[13.5px] text-[#46506b] sm:flex-row sm:items-center sm:px-8">
          <a href="#" aria-label="Back to top">
            <BrandMark />
          </a>
          <p className="text-[#46506b]">Useful ideas for a changing world.</p>
          <span className="tabular-nums text-[#646f8a]">
            © {year} ThinkEbooks. All rights reserved.
          </span>
        </div>
      </footer>
    </>
  );
}
