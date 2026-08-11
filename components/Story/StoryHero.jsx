'use client'

import Starfield from '@/components/theme/Starfield'

export default function StoryHero() {
  return (
    <section
      id="story"
      className="relative flex min-h-[calc(100svh-var(--header-h))] flex-col overflow-hidden border-b border-white/10 bg-[#050505]"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(70,40,110,0.45)_0%,rgba(10,10,16,0.2)_40%,transparent_70%)]"
        aria-hidden="true"
      />
      <Starfield />

      <div className="site-padding relative z-10 mt-auto w-full pb-8 md:pb-10">
        <h1 className="max-w-4xl font-serif text-[clamp(2.1rem,5.2cqw,3.75rem)] font-normal leading-[1.12] tracking-[0.01em] text-white">
          I build and test products that feel clear, dependable, and ready for real users.
        </h1>
        <p className="mt-5 max-w-2xl font-serif text-base italic leading-relaxed tracking-[0.02em] text-white/65 md:text-lg">
          BSIT Cum Laude · Web development · QA testing &amp; automation · Web3 &amp; e-commerce
        </p>
        <p className="mt-10 text-center font-serif text-sm italic tracking-[0.04em] text-white/45">
          — How I got here —
        </p>
      </div>
    </section>
  )
}
