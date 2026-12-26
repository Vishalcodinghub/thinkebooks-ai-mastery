import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { EBOOKS } from '@/lib/ebooks';
import { BrandMark } from './BrandMark';

interface FinalCtaAndFooterProps {
  eyebrow?: string;
  headingLine1?: string;
  headingLine2?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function FinalCtaAndFooter({
  eyebrow = 'ThinkEbooks',
  headingLine1 = 'Build sharper AI skills,',
  headingLine2 = 'one guide at a time.',
  ctaLabel = 'Explore the Library',
  ctaHref = '/ebooks',
}: FinalCtaAndFooterProps) {
  const year = new Date().getFullYear();

  return (
    <>
      <section className="bg-[linear-gradient(115deg,#081236_0%,#0d2a85_64%,#c2410c_142%)] py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <p className="mb-3 text-[12px] font-semibold tracking-[0.14em] text-[#fb923c] uppercase">
              {eyebrow}
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.85rem)] leading-[1.08] font-bold tracking-[-0.03em] text-white [text-wrap:balance]">
              {headingLine1}
              <br />
              {headingLine2}
            </h2>
          </div>

          <Link
            href={ctaHref}
            className="inline-flex min-h-[52px] items-center gap-2.5 rounded-xl bg-white px-7 py-3.5 text-[15px] font-semibold text-[#0b1640] shadow-[0_14px_28px_-14px_rgba(8,18,54,0.45)] transition-all duration-150 hover:bg-[#fb923c] hover:text-[#0b1640] active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            {ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-[#0b1640]/[0.08] bg-[#f6f8fc]">
        <div className="mx-auto max-w-[1180px] px-5 py-12 sm:px-8">
          <div className="grid gap-10 pb-10 sm:grid-cols-[1.3fr_1fr_1fr]">
            <div>
              <Link href="/" aria-label="ThinkEbooks home" className="inline-flex">
                <BrandMark />
              </Link>
              <p className="mt-3 max-w-[32ch] text-[14px] leading-[1.6] text-[#46506b]">
                Practical digital guides for students, professionals, creators, and builders. One-time pricing, instant PDF downloads.
              </p>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold tracking-[0.12em] text-[#0b1640] uppercase">
                eBooks
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#46506b]">
                {EBOOKS.map((book) => (
                  <li key={book.slug}>
                    <Link
                      href={`/ebooks/${book.slug}`}
                      className="transition-colors hover:text-[#0d47c8]"
                    >
                      {book.title}{' '}
                      <span className="tabular-nums text-[#646f8a]">· ₹{book.priceInr}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold tracking-[0.12em] text-[#0b1640] uppercase">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#46506b]">
                <li>
                  <Link href="/" className="transition-colors hover:text-[#0d47c8]">
                    Store home
                  </Link>
                </li>
                <li>
                  <Link href="/ebooks" className="transition-colors hover:text-[#0d47c8]">
                    All eBooks
                  </Link>
                </li>
                <li>
                  <Link href="/#why" className="transition-colors hover:text-[#0d47c8]">
                    Why ThinkEbooks
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="transition-colors hover:text-[#0d47c8]">
                    FAQs
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-3 border-t border-[#0b1640]/[0.08] pt-6 text-[13px] text-[#646f8a] sm:flex-row sm:items-center">
            <p>Useful ideas for a changing world.</p>
            <span className="tabular-nums">© {year} ThinkEbooks. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
