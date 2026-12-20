'use client';

import { ArrowDown, ArrowRight, ArrowUpRight, IndianRupee, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { BookMockup } from './BookMockup';

const TRUST_ITEMS = [
  {
    icon: Zap,
    title: 'Digital eBook',
    detail: 'Read on your devices',
  },
  {
    icon: IndianRupee,
    title: 'One-time payment',
    detail: 'No subscription',
  },
  {
    icon: ArrowUpRight,
    title: 'Instant delivery',
    detail: 'After payment confirmation',
  },
];

export function HeroSection() {
  return (
    <section className="mx-auto max-w-[1180px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20 lg:pt-14 lg:pb-20">
      <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-5 text-[12px] font-semibold tracking-[0.14em] text-[#c2410c] uppercase">
            The practical AI playbook <span className="mx-1.5 text-[#0b1640]/25">·</span> 2027 Edition
          </p>

          <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.04] font-extrabold tracking-[-0.035em] text-[#0b1640] [text-wrap:balance]">
            Make AI work
            <br />
            <span className="bg-gradient-to-r from-[#0d47c8] via-[#4f3287] to-[#ea580c] bg-clip-text text-transparent">
              for your everyday.
            </span>
          </h1>

          <p className="mt-6 max-w-[56ch] text-[16px] leading-[1.68] text-[#46506b] sm:text-[17.5px]">
            A clear, practical guide to AI tools, productivity, AI agents and business automation — made to help you spend less time on repetitive work and more time on what matters.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#buy"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#0b1640] to-[#0d47c8] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(13,71,200,0.55)] transition-all duration-150 hover:from-[#ea580c] hover:to-[#c2410c] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              Get instant access
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#inside"
              className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#0b1640]/25 pb-1 text-[15px] font-medium text-[#0b1640] transition-colors duration-150 hover:border-[#ea580c] hover:text-[#c2410c] whitespace-nowrap shrink-0"
            >
              Explore the guide
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 border-t border-[#0b1640]/10 pt-7 sm:grid-cols-3 sm:gap-6">
            {TRUST_ITEMS.map(({ icon: Icon, title, detail }) => (
              <div key={title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#0b1640]/10 bg-white text-[#0d47c8]">
                  <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="leading-snug">
                  <strong className="block text-[13.5px] font-semibold text-[#0b1640]">
                    {title}
                  </strong>
                  <small className="block text-[12.5px] text-[#46506b]">{detail}</small>
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="flex items-center justify-center lg:justify-end">
          <BookMockup />
        </div>
      </div>
    </section>
  );
}
