'use client'

import { useMessageRequest } from '@/components/Contact/MessageRequestContext'
import { useViewMode } from '@/components/theme/ViewModeContext'
import Starfield from '@/components/theme/Starfield'

function SunIcon({ className = '' }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.2" fill="currentColor" />
      <path
        d="M12 1.8v2.4M12 19.8V22.2M3.8 3.8l1.7 1.7M18.5 18.5l1.7 1.7M1.8 12h2.4M19.8 12h2.4M3.8 20.2l1.7-1.7M18.5 5.5l1.7-1.7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.5 14.2A8.4 8.4 0 0 1 9.8 3.5 8.6 8.6 0 1 0 20.5 14.2Z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function Header() {
  const { openModal } = useMessageRequest()
  const { mode, isDark, goWorks, goStory } = useViewMode()

  const onWorks = (event) => {
    event.preventDefault()
    goWorks()
    // Full Works view from the top (hero + sun), not mid-page #works heading
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 40)
  }

  const onStory = (event) => {
    event.preventDefault()
    goStory()
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 40)
  }

  return (
    <header
      className={`sticky top-0 z-[1000] w-full border-b ${
        isDark
          ? 'border-white/10 bg-[#050505]/90 text-white backdrop-blur-md'
          : 'border-[#e5e5e3] bg-white text-[#1a1a1a]'
      }`}
    >
      {isDark ? (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(70,40,110,0.35),transparent_65%)]" />
          <Starfield />
        </div>
      ) : null}

      <nav
        className="relative grid h-[var(--header-h)] w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-[var(--site-inset)] sm:gap-3"
        aria-label="Primary"
      >
        <button
          type="button"
          onClick={openModal}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-medium leading-none tracking-[0.03em] transition sm:gap-2 sm:px-2.5 md:text-[12px] ${
            isDark
              ? 'border border-[#c9a227]/70 bg-transparent text-[#e8c84a] hover:bg-white/5'
              : 'border border-[#f3e38a] bg-[#ffe566] text-[#2a2a28] shadow-[0_0_14px_rgba(255,210,0,0.3)] hover:bg-[#ffdf40]'
          }`}
        >
          <span
            className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${
              isDark ? 'bg-[#e8c84a] sun-glow' : 'bg-[#ffcc00] sun-glow'
            }`}
            aria-hidden="true"
          />
          <span className="sm:hidden">Open</span>
          <span className="hidden sm:inline">Open to projects</span>
        </button>

        <a
          href={isDark ? '#story' : '#home'}
          className={`min-w-0 justify-self-center truncate px-1 text-center font-semibold leading-none tracking-[0.03em] ${
            isDark
              ? 'text-[14px] text-white sm:text-[17px] md:text-[18px]'
              : 'text-[14px] text-[#1a1a1a] sm:text-[17px] md:text-[18px]'
          }`}
        >
          <span className="md:hidden">Ranz</span>
          <span className="hidden md:inline">Ranz Gerard Silvestre</span>
        </a>

        <div
          className={`inline-flex shrink-0 items-center justify-self-end rounded-full p-0.5 text-[11px] font-medium leading-none tracking-[0.03em] md:text-[12px] ${
            isDark
              ? 'border border-white/15 bg-white/10'
              : 'border border-[#e5e5e3] bg-[#f3f3f1]'
          }`}
          role="tablist"
          aria-label="Portfolio views"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'works'}
            onClick={onWorks}
            className={`inline-flex items-center gap-1 rounded-full px-2 py-1 transition sm:gap-1.5 sm:px-2.5 ${
              mode === 'works'
                ? isDark
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'bg-[#171717] text-white shadow-sm'
                : isDark
                  ? 'text-white/55 hover:text-white'
                  : 'text-[#6b6b67] hover:text-[#1a1a1a]'
            }`}
          >
            <SunIcon className={mode === 'works' && !isDark ? 'text-[#ffd000]' : ''} />
            Works
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'story'}
            onClick={onStory}
            className={`inline-flex items-center gap-1 rounded-full px-2 py-1 transition sm:gap-1.5 sm:px-2.5 ${
              mode === 'story'
                ? isDark
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'bg-[#171717] text-white shadow-sm'
                : isDark
                  ? 'text-white/55 hover:text-white'
                  : 'text-[#6b6b67] hover:text-[#1a1a1a]'
            }`}
          >
            <MoonIcon />
            Story
          </button>
        </div>
      </nav>
    </header>
  )
}
