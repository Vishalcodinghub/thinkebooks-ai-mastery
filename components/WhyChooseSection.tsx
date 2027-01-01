'use client';

import Link from 'next/link';
import {
  ArrowUpRight,
  BadgeIndianRupee,
  BookOpen,
  Compass,
  Download,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { motion } from 'motion/react';
import { EBOOKS, NEW_YEAR_BUNDLE_OFFER, TOTAL_CATALOG_PAGES } from '@/lib/ebooks';

const WHY_REASONS = [
  {
    icon: Wrench,
    title: 'Actionable from page one',
    description:
      'Skip generic theory. Every edition packs step-by-step workflows, copy-ready prompt frameworks, checklists, and guided exercises you can apply immediately.',
  },
  {
    icon: Compass,
    title: 'Free-first, zero coding required',
    description:
      'Start with tools you already know — Google Sheets, Excel, ChatGPT, Gemini, or Claude. No programming background or expensive API setup needed to begin.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'One-time pricing, zero subscriptions',
    description: `Pay once and keep forever. Individual PDFs range from ₹79 to ₹99 — or get all ${NEW_YEAR_BUNDLE_OFFER.bookCount} AI editions together for ₹${NEW_YEAR_BUNDLE_OFFER.priceInr} in the New Year Offer.`,
  },
  {
    icon: Download,
    title: 'Instant offline PDF access',
    description:
      'After completing payment on Razorpay, you land straight on your download page. Read smoothly offline on any phone, tablet, or laptop.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest limits & safety habits',
    description:
      'Free vs. paid tool limits are labeled clearly, sample datasets are marked synthetic, and every guide teaches verification before trusting AI outputs.',
  },
  {
    icon: BookOpen,
    title: 'Read real samples before buying',
    description:
      'Every single eBook includes a free preview excerpt so you can judge the writing clarity, depth, and practical structure before spending a rupee.',
  },
];

export function WhyChooseSection() {
  return (
    <section
      id="why-thinkebooks"
      aria-labelledby="why-thinkebooks-heading"
      className="mx-auto max-w-[1200px] scroll-mt-20 border-t border-white/[0.08] px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-[620px]">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
            04 · Why Choose ThinkEbooks
          </p>
          <h2
            id="why-thinkebooks-heading"
            className="mt-2.5 font-display text-[clamp(2rem,3.8vw,2.85rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-white"
          >
            Built to be used,{' '}
            <span className="font-serif-accent font-medium italic text-[#b9a5ff]">
              not just read.
            </span>
          </h2>
          <p className="mt-3 max-w-[56ch] text-[15.5px] leading-[1.68] text-[#a5a0b8]">
            Practical digital guides crafted for students, freelancers, and working professionals who want clear workflows instead of hype.
          </p>
        </div>

        <Link
          href="/ebooks"
          className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-semibold text-[#b9a5ff] transition-colors hover:text-[#dfd5ff]"
        >
          <span>Explore all {EBOOKS.length} editions</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {WHY_REASONS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-2xl border border-white/[0.08] bg-[#110f1a] p-6 transition-colors hover:border-[#b9a5ff]/35 hover:bg-[#141122]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#b9a5ff]/25 bg-[#b9a5ff]/10 text-[#b9a5ff] transition-colors group-hover:bg-[#b9a5ff]/15">
                <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-[1.15rem] font-bold tracking-[-0.02em] text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-[#a5a0b8]">
                {item.description}
              </p>
            </motion.article>
          );
        })}
      </div>

      {/* Concise factual proof strip (zero invented stats) */}
      <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-white/[0.08] bg-[#12101c] p-6 sm:grid-cols-3 sm:divide-x sm:divide-white/[0.08]">
        <div className="sm:pr-6">
          <p className="font-display text-[1.75rem] leading-none font-extrabold text-white tabular-nums">
            {TOTAL_CATALOG_PAGES} pages
          </p>
          <p className="mt-1.5 text-[13px] text-[#9c96b0]">
            Across {EBOOKS.length} downloadable digital PDF guides
          </p>
        </div>
        <div className="sm:px-6">
          <p className="font-display text-[1.75rem] leading-none font-extrabold text-white tabular-nums">
            50+ projects
          </p>
          <p className="mt-1.5 text-[13px] text-[#9c96b0]">
            Guided automation builds & business AI case briefs
          </p>
        </div>
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center sm:pl-6">
          <div>
            <p className="font-display text-[1.75rem] leading-none font-extrabold text-amber-300 tabular-nums">
              ₹{NEW_YEAR_BUNDLE_OFFER.priceInr} bundle
            </p>
            <p className="mt-1.5 text-[13px] text-[#9c96b0]">
              New Year Offer · Save ₹{NEW_YEAR_BUNDLE_OFFER.savingsInr} on the {NEW_YEAR_BUNDLE_OFFER.bookCount} AI guides
            </p>
          </div>
          <Link
            href="/#new-year-offer"
            className="inline-flex shrink-0 items-center gap-1 self-start text-[13px] font-semibold text-amber-300 hover:text-amber-200 sm:self-center"
          >
            <span>View offer</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
