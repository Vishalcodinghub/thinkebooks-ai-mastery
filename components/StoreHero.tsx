'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import { EBOOKS } from '@/lib/ebooks';
import { EbookCover } from './EbookCover';

export function StoreHero() {
  const [automationBook, claudeBook, studentBook] = EBOOKS;

  return (
    <section className="relative overflow-hidden border-b border-[#0b1640]/[0.06] bg-[#f6f8fc]">
      {/* Subtle dual-tone ambient gradients matching ThinkEbooks palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(13,71,200,0.14)_0%,rgba(246,248,252,0)_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-60px] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.09)_0%,rgba(246,248,252,0)_72%)] blur-2xl"
      />

      <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 px-5 pt-14 pb-16 sm:px-8 sm:pt-18 sm:pb-22 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
        {/* Left column — editorial headline & actions */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-4 text-[12px] font-semibold tracking-[0.14em] text-[#c2410c] uppercase">
            ThinkEbooks Digital Library <span className="mx-1.5 text-[#0b1640]/25">·</span> 2027 Editions
          </p>

          <h1 className="font-display text-[clamp(2.45rem,5.2vw,4.15rem)] leading-[1.04] font-extrabold tracking-[-0.035em] text-[#0b1640] [text-wrap:balance]">
            Practical AI guides.{' '}
            <span className="bg-gradient-to-r from-[#0d47c8] via-[#4f3287] to-[#ea580c] bg-clip-text text-transparent">
              Built to be used.
            </span>
          </h1>

          <p className="mt-5 max-w-[50ch] text-[16.5px] leading-[1.68] text-[#46506b] sm:text-[17.5px]">
            Clear, hands-on PDF eBooks for AI automation, mastering Claude, and smarter student studying — no fluff, no recurring fees, ready on any device.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="#library"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#ea580c] to-[#d9480f] px-7 py-3.5 text-[15.5px] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(234,88,12,0.55)] transition-all duration-150 hover:from-[#c2410c] hover:to-[#b4390a] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <span>Explore all 3 eBooks</span>
              <ArrowRight className="h-4.5 w-4.5" strokeWidth={2.2} aria-hidden="true" />
            </Link>

            <Link
              href={`/ebooks/${claudeBook.slug}`}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-[#0b1640]/14 bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0b1640] transition-colors duration-150 hover:border-[#0d47c8] hover:text-[#0d47c8] whitespace-nowrap shrink-0"
            >
              <span>See Mastering Claude</span>
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#0b1640]/[0.08] pt-6 text-[13.5px] font-medium text-[#46506b]">
            <span className="inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#0d47c8]" aria-hidden="true" />
              <span className="tabular-nums">371 total pages</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#0d47c8]" aria-hidden="true" />
              <span className="tabular-nums">Starting at ₹79</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-[#0d47c8]" aria-hidden="true" />
              <span>Instant PDF delivery</span>
            </span>
          </div>
        </motion.div>

        {/* Right column — fanned 3-book shelf showcase */}
        <div className="relative mx-auto flex w-full max-w-[520px] items-end justify-center pt-6 pb-8 sm:pt-10 sm:pb-10">
          {/* Subtle architectural orbit behind the trio */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#0b1640]/[0.07] sm:h-[420px] sm:w-[420px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 h-8 w-[82%] -translate-x-1/2 rounded-full bg-[#0b1640]/18 blur-xl"
          />

          <div className="relative z-10 flex items-end justify-center">
            {/* Left book — Student's AI Prompt Bible */}
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: -7 }}
              animate={{ opacity: 1, y: 0, rotate: -7 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -12, rotate: -4, zIndex: 30 }}
              className="relative z-10 -mr-10 mb-2 origin-bottom-right sm:-mr-12"
            >
              <Link
                href={`/ebooks/${studentBook.slug}`}
                aria-label={`View ${studentBook.title}`}
                className="block rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d47c8]"
              >
                <EbookCover
                  ebook={studentBook}
                  size="card"
                  className="h-[195px] sm:h-[245px] lg:h-[262px]"
                />
              </Link>
            </motion.div>

            {/* Center featured book — Mastering Claude */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -12, zIndex: 30 }}
              className="relative z-20"
            >
              <Link
                href={`/ebooks/${claudeBook.slug}`}
                aria-label={`View ${claudeBook.title}`}
                className="block rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d47c8]"
              >
                <EbookCover
                  ebook={claudeBook}
                  priority
                  size="card"
                  className="h-[225px] sm:h-[285px] lg:h-[304px]"
                />
              </Link>
            </motion.div>

            {/* Right book — AI & Automation Mastery 2027 (transparent 3D cutout) */}
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: 6 }}
              animate={{ opacity: 1, y: 0, rotate: 6 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -12, rotate: 3, zIndex: 30 }}
              className="relative z-10 -ml-10 mb-1 origin-bottom-left sm:-ml-12"
            >
              <Link
                href={`/ebooks/${automationBook.slug}`}
                aria-label={`View ${automationBook.title}`}
                className="block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d47c8]"
              >
                <EbookCover
                  ebook={automationBook}
                  size="card"
                  className="h-[208px] sm:h-[258px] lg:h-[276px]"
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
