import { useEffect, useRef, useState } from 'react'

/**
 * Pure procedural flowing-water caustic shimmer (SVG feTurbulence) + cursor-reactive ripples (z-10).
 * Zero extra background video, zero hard stripes/wireframes, respects prefers-reduced-motion.
 */
export default function WaterSurface() {
  const canvasRef = useRef(null)
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (reduced) return

    const canvas = canvasRef.current
    if (!canvas) return
    const parent = canvas.parentElement?.parentElement
    if (!parent) return

    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let rafId = 0
    let lastFrame = 0
    let lastRippleAt = 0
    const ripples = []

    const resize = () => {
      const rect = parent.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    const onMouseMove = (e) => {
      const now = performance.now()
      if (now - lastRippleAt < 110) return
      lastRippleAt = now
      const rect = parent.getBoundingClientRect()
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        start: now,
        duration: 750,
      })
      if (ripples.length > 8) ripples.shift()
    }

    parent.addEventListener('mousemove', onMouseMove, { passive: true })

    const draw = (now) => {
      rafId = requestAnimationFrame(draw)
      if (document.hidden || now - lastFrame < 32) return
      lastFrame = now

      ctx.clearRect(0, 0, width, height)
      if (ripples.length === 0) return

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]
        const p = (now - r.start) / r.duration
        if (p >= 1) {
          ripples.splice(i, 1)
          continue
        }
        const ease = 1 - Math.pow(1 - p, 3)
        const radius = 10 + ease * 60
        const alpha = (1 - p) * 0.65

        ctx.strokeStyle = `rgba(45, 212, 191, ${alpha.toFixed(3)})`
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.ellipse(r.x, r.y, radius * 1.15, radius * 0.85, 0, 0, Math.PI * 2)
        ctx.stroke()

        if (p > 0.12) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.45).toFixed(3)})`
          ctx.lineWidth = 0.9
          ctx.beginPath()
          ctx.ellipse(r.x, r.y, radius * 0.72, radius * 0.54, 0, 0, Math.PI * 2)
          ctx.stroke()
        }
      }
    }

    rafId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      parent.removeEventListener('mousemove', onMouseMove)
    }
  }, [reduced])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {/* Procedural organic flowing water-caustic texture (no extra video, no hard stripes) */}
      {!reduced && (
        <svg className="animate-water-caustic absolute -inset-16 h-[125%] w-[125%] opacity-[0.18] mix-blend-screen">
          <defs>
            <filter id="aquaCausticFlow" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.011 0.022"
                numOctaves="3"
                seed="7"
                result="noise"
              />
              <feColorMatrix
                in="noise"
                type="matrix"
                values="
                  0 0 0 0 0.18
                  0 0 0 0 0.83
                  0 0 0 0 0.75
                  0 0 0 1.4 -0.35"
              />
            </filter>
          </defs>
          <rect width="100%" height="100%" filter="url(#aquaCausticFlow)" />
        </svg>
      )}

      {/* Cursor-reactive water ripples (fine pointer only) */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
