'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { EbookFaqItem } from '@/lib/ebooks';

interface FaqSectionProps {
  items: EbookFaqItem[];
}

export function FaqSection({ items }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="mx-auto max-w-[1200px] scroll-mt-20 border-t border-white/[0.08] px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-[0.4fr_0.6fr] lg:gap-14">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
            Questions
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(1.85rem,3.4vw,2.45rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-white">
            Frequently asked.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#9c96b0]">
            Quick answers about PDF delivery, devices, and one-time Razorpay payments.
          </p>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.question}>
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-[1rem] font-semibold text-white">
                      {item.question}
                    </span>
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#12101c] text-[#b9a5ff]">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-10 text-[14.5px] leading-[1.68] text-[#a5a0b8]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
