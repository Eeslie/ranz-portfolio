'use client'

import { useEffect } from 'react'

const SCROLL_KEY = 'portfolio-ranz-scroll-y'

function getHeaderOffset() {
  if (typeof document === 'undefined') return 0
  const value = getComputedStyle(document.documentElement).getPropertyValue('--header-h')
  const parsed = parseFloat(value)
  return Number.isFinite(parsed) ? parsed : 68
}

function scrollToTarget(id) {
  const target = document.getElementById(id)
  if (!target) return

  const offset = getHeaderOffset()
  const top = target.getBoundingClientRect().top + window.scrollY - offset

  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
}

function restoreScrollPosition() {
  if (window.location.hash) return

  const saved = sessionStorage.getItem(SCROLL_KEY)
  if (saved == null) return

  const y = Number.parseInt(saved, 10)
  if (!Number.isFinite(y) || y < 0) return

  const apply = () => window.scrollTo({ top: y, behavior: 'auto' })
  apply()
  requestAnimationFrame(apply)
  window.setTimeout(apply, 50)
  window.setTimeout(apply, 150)
}

export default function SmoothScroll({ children }) {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    restoreScrollPosition()

    const saveScroll = () => {
      sessionStorage.setItem(SCROLL_KEY, String(Math.round(window.scrollY)))
    }

    window.addEventListener('scroll', saveScroll, { passive: true })
    window.addEventListener('pagehide', saveScroll)

    return () => {
      saveScroll()
      window.removeEventListener('scroll', saveScroll)
      window.removeEventListener('pagehide', saveScroll)
    }
  }, [])

  useEffect(() => {
    const onClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]')
      if (!anchor) return

      const href = anchor.getAttribute('href')
      if (!href || href === '#') return

      const id = decodeURIComponent(href.slice(1))
      if (!id || !document.getElementById(id)) return

      event.preventDefault()
      scrollToTarget(id)
      window.history.pushState(null, '', `#${id}`)
      sessionStorage.setItem(SCROLL_KEY, String(Math.round(window.scrollY)))
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.hash) return undefined
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!document.getElementById(id)) return undefined

    const timer = window.setTimeout(() => scrollToTarget(id), 100)
    return () => window.clearTimeout(timer)
  }, [])

  return children
}
