'use client'

import { services } from '@/data/services'

function ServiceIcon({ type }) {
  const base =
    'flex h-14 w-14 items-center justify-center rounded-2xl border border-stone-200 bg-stone-50 text-stone-800 md:h-16 md:w-16'
  switch (type) {
    case 'globe':
      return (
        <div className={base} aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.5 2.8 4 6 4 9s-1.5 6.2-4 9M12 3c-2.5 2.8-4 6-4 9s1.5 6.2 4 9" />
          </svg>
        </div>
      )
    case 'check':
      return (
        <div className={base} aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 12l2 2 4-4" />
            <rect x="4" y="4" width="16" height="16" rx="4" />
          </svg>
        </div>
      )
    case 'automation':
      return (
        <div className={`${base} relative overflow-hidden`} aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
            <circle cx="12" cy="12" r="4" />
          </svg>
        </div>
      )
    default:
      return (
        <div className={`${base} bg-amber-50`} aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
          </svg>
        </div>
      )
  }
}

export default function Services() {
  return (
    <section id="services" className="border-b border-stone-200 bg-white">
      <div className="site-padding border-b border-stone-200 pb-6 pt-16 md:pb-7 md:pt-[4.5rem]">
        <h3 className="w-full whitespace-nowrap font-serif text-[clamp(1.7rem,4.2cqw,3rem)] font-normal leading-[1.15] tracking-[0.02em] text-stone-950">
          Everything your product needs to be taken seriously
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {services.map((service, index) => (
          <article
            key={service.id}
            className={`group flex min-h-[15.5rem] flex-col justify-between gap-10 border-stone-200 px-[var(--site-inset)] py-4 md:min-h-[16.5rem] md:py-5 ${
              index % 2 === 0 ? 'md:border-r' : ''
            } ${index < 2 ? 'border-b' : ''} border-b last:border-b-0 md:[&:nth-child(3)]:border-b-0`}
          >
            <div className="transition-transform duration-500 group-hover:-translate-y-1">
              <ServiceIcon type={service.icon} />
            </div>
            <div>
              <h3 className="display-card text-stone-900">{service.title}</h3>
              <p className="mt-3.5 max-w-md text-[1rem] leading-[1.55] tracking-[0.03em] text-stone-600">
                {service.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
