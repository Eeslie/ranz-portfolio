'use client'

import { useEffect, useMemo, useRef } from 'react'

export default function SunGlow() {
  const canvasRef = useRef(null)
  const spots = useMemo(
    () =>
      Array.from({ length: 140 }, (_, i) => ({
        id: i,
        x: 0.12 + Math.random() * 0.76,
        y: Math.random() * 0.62,
        size: Math.random() * 1.8 + 0.45,
        speedX: (Math.random() - 0.5) * 0.05,
        speedY: Math.random() * 0.04 + 0.012,
        phase: Math.random() * Math.PI * 2,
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

      spots.forEach((spot) => {
        const driftX = Math.sin(frame * 0.01 + spot.phase) * 10
        let x = (spot.x + frame * spot.speedX * 0.001) % 1
        if (x < 0) x += 1
        let y = (spot.y + frame * spot.speedY * 0.0011) % 0.75
        x = x * width + driftX
        y = y * height

        const nx = x / width - 0.5
        const ny = y / height
        const inSun = Math.exp(-(nx * nx) / 0.16 - (ny * ny) / 0.22)
        if (inSun < 0.12) return

        const twinkle = 0.2 + Math.sin(frame * 0.045 + spot.phase) * 0.14
        ctx.beginPath()
        ctx.fillStyle = `rgba(70, 40, 0, ${Math.max(0.08, twinkle * inSun)})`
        ctx.arc(x, y, spot.size, 0, Math.PI * 2)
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
  }, [spots])

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[78%] overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_90%_at_top,rgba(255,214,0,0.88)_0%,rgba(255,224,40,0.55)_28%,rgba(255,235,100,0.22)_48%,rgba(255,245,180,0.08)_62%,transparent_78%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
