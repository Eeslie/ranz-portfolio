'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function ProjectImageClicker({ images }) {
  const [index, setIndex] = useState(0)

  if (!images?.length) return null

  const current = images[index]
  const nextIndex = (index + 1) % images.length

  const showNext = () => {
    setIndex(nextIndex)
  }

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={showNext}
        aria-label={`View next screen (${index + 1} of ${images.length})`}
        className="group relative block w-full overflow-hidden rounded-[1.5rem] bg-stone-100 text-left ring-1 ring-stone-900/5 transition hover:ring-stone-900/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
      >
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          width={1920}
          height={1080}
          quality={95}
          className="h-auto w-full object-contain"
          sizes="(max-width: 1400px) 100vw, 1400px"
          priority={index === 0}
        />
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-medium tracking-[0.04em] text-white opacity-90 backdrop-blur-sm md:bottom-4 md:right-4 md:text-xs">
          <span className="sm:hidden">
            Next · {index + 1}/{images.length}
          </span>
          <span className="hidden sm:inline">
            Click for next · {index + 1}/{images.length}
          </span>
        </span>
      </button>
    </div>
  )
}
