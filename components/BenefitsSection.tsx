'use client';

import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { GUIDE_BENEFITS } from '@/lib/config';

export function BenefitsSection() {
  return (
    <section
      id="benefits"
      className="scroll-mt-16 bg-[linear-gradient(125deg,#081236_0%,#0d2163_58%,#1a1f52_100%)] py-20 text-white sm:py-28"
    >
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-3 text-[12px] font-semibold tracking-[0.14em] text-[#fb923c] uppercase">
            Made to be useful
          </p>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-bold tracking-[-0.03em] text-white [text-wrap:balance]">
            Understand it.
            <br />
            <span className="text-[#fb923c]">Then put it to work.</span>
          </h2>
          <p className="mt-5 max-w-[50ch] text-[16px] leading-[1.68] text-white/75">
            No need to be a developer or an AI expert to get started. The aim is to make modern AI concepts easier to understand and easier to apply.
          </p>

          <ul className="mt-9 space-y-5 border-t border-white/12 pt-8">
            {GUIDE_BENEFITS.map((benefit) => (
              <li key={benefit.title} className="flex items-start gap-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#ea580c]/25 text-[#fb923c]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <div>
                  <strong className="block font-display text-[15.5px] font-semibold text-white">
                    {benefit.title}
                  </strong>
                  <small className="mt-0.5 block text-[14px] leading-relaxed text-white/70">
                    {benefit.description}
                  </small>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-white/12 bg-[linear-gradient(150deg,rgba(255,255,255,0.07)_0%,rgba(234,88,12,0.14)_100%)] p-8 backdrop-blur-sm sm:p-11"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none font-display text-[4.5rem] leading-none font-bold text-[#fb923c]/50 select-none"
          >
            “
          </div>
          <blockquote className="relative z-10 -mt-3 font-display text-[1.45rem] leading-[1.35] font-semibold tracking-[-0.02em] text-white sm:text-[1.7rem]">
            The best tool is the one that helps you do meaningful work — simply and consistently.
          </blockquote>
          <div className="relative z-10 mt-8 h-[1px] w-14 bg-[#fb923c]/75" />
          <div className="relative z-10 mt-4 flex items-center justify-between gap-4">
            <small className="text-[11.5px] font-semibold tracking-[0.14em] text-white/68 uppercase">
              The ThinkEbooks approach
            </small>
            <span
              aria-hidden="true"
              className="font-display text-[1.35rem] font-extrabold tracking-tight text-white/30"
            >
              T<span className="text-[#38bdf8]/70">E</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
