'use client'

import SunGlow from '@/components/Hero/SunGlow'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-var(--header-h))] flex-col border-b border-[#e5e5e3] bg-white"
    >
      <SunGlow />

      <div className="site-padding relative z-10 mt-auto w-full pb-5 md:pb-6">
        <h1 className="display-hero max-w-none text-stone-950">
          <span className="block md:whitespace-nowrap">
            Hey! I&apos;m Ranz, a developer who brings
          </span>
          <span className="block md:whitespace-nowrap">
            trusted clarity into your web experiences.
          </span>
        </h1>
        <p className="display-sub mt-4 max-w-3xl text-stone-500">
          Web development, QA testing, and automation for products that need to look sharp and ship
          reliably.
        </p>
      </div>
    </section>
  )
}
