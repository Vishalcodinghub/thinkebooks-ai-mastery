'use client';

import { ArrowUpRight, Asterisk, Clock, Command, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { GUIDE_TOPICS } from '@/lib/config';
import { cn } from '@/lib/utils';

const AUDIENCE_LIST = [
  'Built for curious minds',
  'Students',
  'Creators',
  'Freelancers',
  'Business owners',
];

function TopicIcon({ name }: { name: 'sparkles' | 'clock' | 'command' | 'workflow' }) {
  switch (name) {
    case 'sparkles':
      return <Asterisk className="h-5 w-5" strokeWidth={2} aria-hidden="true" />;
    case 'clock':
      return <Clock className="h-5 w-5" strokeWidth={2} aria-hidden="true" />;
    case 'command':
      return <Command className="h-5 w-5" strokeWidth={2} aria-hidden="true" />;
    case 'workflow':
      return <TrendingUp className="h-5 w-5" strokeWidth={2} aria-hidden="true" />;
  }
}

export function TopicsSection() {
  return (
    <>
      <section aria-label="Audience" className="border-y border-[#0b1640]/[0.08] bg-white/75">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-center gap-x-6 gap-y-2.5 px-5 py-4 text-[12px] font-semibold tracking-[0.12em] text-[#46506b] uppercase sm:justify-between sm:px-8">
          {AUDIENCE_LIST.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-6">
              <span>{item}</span>
              {idx < AUDIENCE_LIST.length - 1 && (
                <span aria-hidden="true" className="hidden text-[#ea580c] sm:inline">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </section>

      <section
        id="inside"
        className="mx-auto max-w-[1180px] scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <p className="mb-3 text-[12px] font-semibold tracking-[0.14em] text-[#c2410c] uppercase">
              A look inside
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0b1640] [text-wrap:balance]">
              Less hype. More <span className="text-[#0d47c8]">how-to.</span>
            </h2>
          </div>
          <p className="max-w-[52ch] text-[15.5px] leading-[1.68] text-[#46506b] lg:justify-self-end">
            AI is moving fast. This guide is designed to help you understand where it fits into real work — and how to start using it with confidence.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {GUIDE_TOPICS.map((topic, idx) => (
            <motion.a
              key={topic.number}
              href="#buy"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn(
                'group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl p-7 transition-all duration-200 hover:-translate-y-0.5 sm:p-8',
                topic.featured
                  ? 'bg-[linear-gradient(135deg,#0b1640_0%,#112a86_62%,#c2410c_145%)] text-white shadow-[0_20px_42px_-20px_rgba(11,22,64,0.55)]'
                  : 'border border-[#0b1640]/[0.09] bg-white text-[#0b1640] hover:border-[#0d47c8]/40'
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-xl',
                      topic.featured
                        ? 'bg-white/12 text-[#fb923c]'
                        : 'bg-[#eef3fc] text-[#0d47c8]'
                    )}
                  >
                    <TopicIcon name={topic.icon} />
                  </span>
                  <span
                    className={cn(
                      'font-display text-[13px] font-semibold tabular-nums',
                      topic.featured ? 'text-white/65' : 'text-[#646f8a]'
                    )}
                  >
                    {topic.number}
                  </span>
                </div>

                <ArrowUpRight
                  aria-hidden="true"
                  className={cn(
                    'h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
                    topic.featured ? 'text-[#fb923c]' : 'text-[#646f8a] group-hover:text-[#ea580c]'
                  )}
                />
              </div>

              <div className="mt-10">
                <h3 className="font-display text-[1.35rem] leading-[1.22] font-bold tracking-[-0.02em]">
                  {topic.title}
                </h3>
                <p
                  className={cn(
                    'mt-2.5 max-w-[46ch] text-[15px] leading-[1.62]',
                    topic.featured ? 'text-white/80' : 'text-[#46506b]'
                  )}
                >
                  {topic.description}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        <p className="mt-6 text-[13px] text-[#646f8a]">
          The topics above are an overview of the guide’s focus, not a promise of specific outcomes.
        </p>
      </section>
    </>
  );
}
