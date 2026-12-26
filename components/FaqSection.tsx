'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { STORE_FAQS, type EbookFaqItem } from '@/lib/ebooks';

interface FaqSectionProps {
  items?: EbookFaqItem[];
  subtitle?: string;
}

export function FaqSection({
  items = STORE_FAQS,
  subtitle = 'Quick answers about digital delivery, payments, and reading your guides.',
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="mx-auto max-w-[1180px] scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="grid items-start gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div>
          <p className="mb-3 text-[12px] font-semibold tracking-[0.14em] text-[#c2410c] uppercase">
            Good to know
          </p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0b1640] [text-wrap:balance]">
            Questions, <span className="text-[#0d47c8]">answered.</span>
          </h2>
          <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.65] text-[#46506b]">
            {subtitle}
          </p>
        </div>

        <div className="divide-y divide-[#0b1640]/10 border-y border-[#0b1640]/10">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left transition-colors hover:text-[#0d47c8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d47c8]"
                >
                  <span className="font-display text-[1.05rem] leading-snug font-semibold text-[#0b1640]">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 ${
                      isOpen
                        ? 'rotate-45 border-[#0d47c8] bg-[#0d47c8] text-white'
                        : 'border-[#0b1640]/14 bg-white text-[#0b1640]'
                    }`}
                  >
                    <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[62ch] pb-5 pr-10 text-[15px] leading-[1.68] text-[#46506b]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
