import { Check } from 'lucide-react';

const STORE_BENEFITS = [
  {
    title: 'Plain language, practical structure',
    description:
      'Every guide breaks down tools, prompts, and workflows step by step — no unnecessary jargon.',
  },
  {
    title: 'Real prompts, exercises & projects',
    description:
      'Fill-in-the-blank prompt libraries, chapter exercises, checklists, and worked examples you can try today.',
  },
  {
    title: 'Honest about scope and limits',
    description:
      'Clear edition notes, independent disclaimers, and verification habits so you always know what you get.',
  },
  {
    title: 'One-time pricing, yours to keep',
    description:
      'Pay once via Razorpay and download standard PDF files for offline reading on any phone, tablet, or laptop.',
  },
];

export function StoreBenefitsSection() {
  return (
    <section
      id="why"
      className="relative overflow-hidden bg-[linear-gradient(135deg,#081236_0%,#0d2163_58%,#131f52_100%)] py-20 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.22)_0%,transparent_72%)] blur-2xl"
      />

      <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <p className="mb-3 text-[12px] font-semibold tracking-[0.14em] text-[#fb923c] uppercase">
            Why ThinkEbooks
          </p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.08] font-bold tracking-[-0.03em] text-white [text-wrap:balance]">
            Learn clearly. Apply immediately. Pay once.
          </h2>

          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {STORE_BENEFITS.map((item) => (
              <li key={item.title} className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#fb923c]/18 text-[#fb923c]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-[1.02rem] font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[14.5px] leading-[1.6] text-white/75">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside className="rounded-2xl border border-white/12 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-9">
          <p className="text-[11.5px] font-semibold tracking-[0.14em] text-[#fb923c] uppercase">
            Reader promise
          </p>
          <blockquote className="mt-4 font-display text-[clamp(1.35rem,2.3vw,1.75rem)] leading-[1.3] font-bold tracking-[-0.02em] text-white">
            “Good AI guides don’t promise magic — they give you clear methods, honest limits, and prompts worth keeping.”
          </blockquote>
          <div className="mt-7 grid grid-cols-3 gap-4 border-t border-white/14 pt-6">
            <div>
              <span className="block font-display text-[1.5rem] font-extrabold text-white tabular-nums">
                3
              </span>
              <span className="text-[12.5px] text-white/65">Digital guides</span>
            </div>
            <div>
              <span className="block font-display text-[1.5rem] font-extrabold text-white tabular-nums">
                371
              </span>
              <span className="text-[12.5px] text-white/65">Total pages</span>
            </div>
            <div>
              <span className="block font-display text-[1.5rem] font-extrabold text-[#fb923c] tabular-nums">
                ₹79+
              </span>
              <span className="text-[12.5px] text-white/65">One-time price</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
