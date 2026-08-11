'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useMessageRequest } from '@/components/Contact/MessageRequestContext'
import { useViewMode } from '@/components/theme/ViewModeContext'

const storyImages = [
  {
    src: '/img/story/chainport.png',
    alt: 'ChainPort by Dcentralab',
    className: 'left-[2%] top-[0%] z-[1] w-[82%] -rotate-3 sm:w-[86%]',
  },
  {
    src: '/img/story/ldoll.png',
    alt: 'Living Doll e-commerce',
    className: 'right-[0%] top-[28%] z-[2] w-[80%] rotate-2 sm:top-[30%] sm:w-[84%]',
  },
  {
    src: '/img/story/varley.png',
    alt: 'Varley',
    className: 'left-[4%] top-[54%] z-[3] w-[84%] -rotate-1 sm:top-[56%] sm:w-[88%]',
  },
]

export default function About() {
  const { openModal } = useMessageRequest()
  const { isDark, goStory } = useViewMode()
  const [lightbox, setLightbox] = useState(null)

  const openStoryMode = () => {
    goStory()
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 40)
  }

  useEffect(() => {
    if (!lightbox) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLightbox(null)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightbox])

  if (isDark) {
    return (
      <section id="about" className="border-b border-white/10 bg-[#050505] py-14 md:py-20">
        <div className="site-padding mx-auto grid max-w-6xl items-start gap-10 md:grid-cols-2 md:gap-12">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md sm:aspect-auto sm:h-[36rem] md:mx-0 md:h-full md:min-h-[36rem]">
            {storyImages.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightbox(item)}
                aria-label={`View ${item.alt} full screen`}
                className={`group absolute overflow-hidden rounded-xl shadow-[0_18px_50px_rgba(0,0,0,0.55)] ring-1 ring-white/10 transition duration-300 hover:z-10 hover:scale-[1.03] hover:ring-white/35 focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 ${item.className}`}
              >
                <div className="relative aspect-[16/10] w-full bg-stone-900">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover object-top transition duration-500 group-hover:brightness-110"
                    sizes="(max-width: 768px) 90vw, 400px"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />
                  <span className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] text-white opacity-100 backdrop-blur-sm transition [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100">
                    View
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="min-w-0">
            <p className="font-serif text-sm italic tracking-[0.04em] text-white/55">How I got here</p>
            <div className="mt-5 space-y-4 text-[1.02rem] leading-[1.65] tracking-[0.02em] text-white/80 md:text-[1.08rem]">
              <p>
                I&apos;m a BSIT Cum Laude graduate with nearly two years of experience in QA testing
                and automation. I&apos;ve helped Web3 products and e-commerce websites ship with
                confidence through careful manual coverage and reliable automated suites.
              </p>
              <p>
                As a web developer, I also build modern interfaces and manage the systems behind
                them — including database work with MySQL and Supabase, and media workflows with
                Cloudinary — so products stay structured, scalable, and ready for real users.
              </p>
            </div>

            <div className="mt-10 border-t border-white/15 pt-8">
              <p className="font-serif text-sm italic tracking-[0.04em] text-white/55">Where I stand</p>
              <ul className="mt-4 divide-y divide-white/10">
                <li className="flex flex-col gap-1 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <p className="font-medium text-white">Living Doll E-commerce | Web Developer</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/50">
                      Fully developed an E-commerce with Payment Integration and Inventory
                      Management
                    </p>
                  </div>
                  <span className="shrink-0 text-sm text-white/40">Ongoing</span>
                </li>
                <li className="flex flex-col gap-1 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <p className="font-medium text-white">
                      QA Testing &amp; Automation — Dcentralab &amp; Varley
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/50">
                      Handled and monitored 40 tickets a day and tested all website behavior.
                    </p>
                  </div>
                  <span className="shrink-0 text-sm text-white/40">~2 yrs</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={openModal}
              className="mt-8 inline-flex w-auto shrink-0 items-center justify-center self-start rounded-full border border-white/20 bg-white px-6 py-2.5 text-[15px] font-medium tracking-[0.04em] text-stone-900 transition hover:bg-white/90"
            >
              Let&apos;s talk
            </button>
          </div>
        </div>

        {lightbox ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.alt}
            className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-8"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close full screen image"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 md:right-6 md:top-6"
            >
              <span aria-hidden="true" className="text-2xl leading-none">
                ×
              </span>
            </button>

            <div
              className="relative h-[min(85vh,900px)] w-full max-w-6xl overflow-hidden rounded-xl ring-1 ring-white/15"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                className="object-contain bg-black"
                sizes="100vw"
                priority
              />
            </div>
          </div>
        ) : null}
      </section>
    )
  }

  return (
    <section id="about" className="border-b border-stone-200 bg-[#f7f7f5] py-12 md:py-16">
      <div className="site-padding mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-10">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl bg-stone-200 md:mx-0 md:max-w-none">
          <Image
            src="/img/my-pic.jpeg"
            alt="Ranz — Web Developer & QA Tester"
            fill
            className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 380px"
          />
        </div>

        <div className="min-w-0">
          <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-stone-400">
            Story
          </p>
          <h2 className="mt-2 text-[clamp(1.85rem,3.2cqw,2.5rem)] font-medium leading-[1.15] tracking-[0.03em] text-stone-900">
            BSIT Cum Laude — developer &amp; QA
          </h2>
          <div className="mt-4 space-y-3 text-[1.05rem] leading-[1.55] tracking-[0.03em] text-stone-600 md:text-[1.12rem]">
            <p>
              I&apos;m a BSIT Cum Laude graduate with nearly two years of experience in QA testing
              and automation — helping Web3 products and e-commerce sites ship with confidence
              through careful manual coverage and reliable automated suites.
            </p>
            <p>
              As a web developer, I also build modern interfaces and manage the data behind them —
              from database design and organization to keeping applications structured, scalable,
              and ready for real users.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openModal}
              className="inline-flex w-auto shrink-0 items-center justify-center rounded-full border border-stone-900/15 bg-stone-900 px-6 py-2.5 text-[15px] font-medium tracking-[0.04em] text-white transition hover:bg-stone-800"
            >
              Let&apos;s talk
            </button>
            <span className="select-none text-stone-300" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={openStoryMode}
              className="inline-flex w-auto shrink-0 items-center justify-center rounded-full border border-stone-900/15 bg-white px-6 py-2.5 text-[15px] font-medium tracking-[0.04em] text-stone-900 transition hover:bg-stone-100"
            >
              Learn my story
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
