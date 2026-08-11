'use client'

import { useEffect, useMemo, useRef } from 'react'

export default function Starfield({ className = '' }) {
  const canvasRef = useRef(null)
  const stars = useMemo(
    () =>
      Array.from({ length: 120 }, (_, i) => ({
        id: i,
        x: Math.random(),
        y: Math.random(),
        size: Math.random() * 1.6 + 0.4,
        speed: Math.random() * 0.08 + 0.02,
        twinkle: Math.random() * Math.PI * 2,
      })),
    []
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d')
    let frame = 0
    let raf = 0
    let running = true

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      if (!running) return
      const { width, height } = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, width, height)
      frame += 1

      stars.forEach((star) => {
        const y = ((star.y + frame * star.speed * 0.0015) % 1) * height
        const x = star.x * width + Math.sin(frame * 0.01 + star.twinkle) * 4
        const alpha = 0.35 + Math.sin(frame * 0.04 + star.twinkle) * 0.35
        ctx.beginPath()
        ctx.fillStyle = `rgba(255,255,255,${Math.max(0.15, alpha)})`
        ctx.arc(x, y, star.size, 0, Math.PI * 2)
        ctx.fill()
      })

      raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [stars])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`.trim()}
    />
  )
}
