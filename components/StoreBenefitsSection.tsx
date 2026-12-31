'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';

const EDITORIAL_NOTES = [
  {
    kicker: 'AI & Automation Mastery 2027',
    quote:
      '“9 parts and 31 chapters moving clearly from everyday AI tools to Zapier, Make, n8n, AI agents, and five step-by-step projects.”',
    meta: '214 pages · Appendices A–I · ₹79',
  },
  {
    kicker: 'Mastering Claude (2027 Edition)',
    quote:
      '“Starts with zero coding background, teaches structured prompting and verification habits, then introduces Claude Code, Projects, and MCP.”',
    meta: '131 pages · Independent guide · ₹99',
  },
  {
    kicker: "The Student's AI Prompt Bible — Part 1",
    quote:
      '“Built around ethical active recall: Try First, Ask AI, Verify, and Rewrite Yourself — with 50 ready prompts and examples.”',
    meta: '26 pages · Part 1 (Prompts 01–50) · ₹99',
  },
  {
    kicker: 'Fifty AI Projects That Get You Noticed',
    quote:
      '“50 business AI projects across 7 domains, 3 complete guided case studies with rubrics and formulas, plus a 31-prompt toolkit.”',
    meta: '158 pages · 2027 Edition · ₹129',
  },
];

export function StoreBenefitsSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-4 pb-20 sm:px-8 sm:pb-24">
      {/* 03 / Inside the editions (honest editorial highlights, zero fabricated reviews) */}
      <div className="mb-10 max-w-[640px]">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
          03 · Inside the Editions
        </p>
        <h2 className="mt-2.5 font-display text-[clamp(2rem,3.8vw,2.85rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-white">
          What’s actually inside.
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {EDITORIAL_NOTES.map((note) => (
          <div
            key={note.kicker}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#110f1a] p-6"
          >
            <p className="font-serif-accent text-[1.42rem] leading-[1.35] italic text-[#f0ecff]">
              {note.quote}
            </p>
            <div className="mt-6 border-t border-white/[0.08] pt-4">
              <p className="text-[13px] font-semibold text-white">{note.kicker}</p>
              <p className="mt-0.5 text-[12px] text-[#8b859e] tabular-nums">{note.meta}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Newsletter Dispatch card matching Screenshot 1 */}
      <div className="mt-16 overflow-hidden rounded-2xl border border-[#b9a5ff]/20 bg-[linear-gradient(125deg,#19142b_0%,#131020_58%,#1d1633_100%)] p-7 sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-[460px]">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#b9a5ff] uppercase">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>The ThinkEbooks Dispatch</span>
            </p>
            <h3 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.25rem)] leading-[1.12] font-extrabold tracking-[-0.025em] text-white">
              Good reads in your inbox.
            </h3>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-[#a5a0b8]">
              Get notified when new AI editions, prompt packs, and Part 2 releases launch.
            </p>
          </div>

          <div className="w-full max-w-[440px]">
            {subscribed ? (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center gap-2.5 rounded-xl border border-[#b9a5ff]/35 bg-[#b9a5ff]/10 px-4 py-3.5 text-[14px] font-medium text-[#ece6ff]"
              >
                <Check className="h-4.5 w-4.5 shrink-0 text-[#b9a5ff]" strokeWidth={2.5} />
                <span>You’re on the list — watch for upcoming ThinkEbooks releases.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address for ThinkEbooks updates"
                  className="h-12 flex-1 rounded-xl border border-white/[0.12] bg-[#0b0913]/90 px-4 text-[14px] text-white placeholder-[#7d7794] outline-none transition-colors focus:border-[#b9a5ff]/60"
                />
                <button
                  type="submit"
                  className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#b9a5ff] px-5 text-[14px] font-semibold text-[#0b0914] transition-colors hover:bg-[#cbbaff] whitespace-nowrap"
                >
                  <span>Subscribe</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
