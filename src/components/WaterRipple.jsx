import { useEffect, useRef, useState } from 'react'

const INTERACTIVE_SELECTOR =
  'button, [role="button"], a.btn, a[class*="btn"], a[class*="rounded-full"], a[href^="tel:"], a[href*="wa.me"], footer a'

/**
 * Purely visual clipped concentric button click ripple (600ms, sized relative to each button).
 * Uses a deterministic timeout map per ripple ID and never blocks React Router navigation.
 */
export default function WaterRipple() {
  const [ripples, setRipples] = useState([])
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )
  const nextId = useRef(0)
  const timers = useRef(new Map())

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (reduced) {
      timers.current.forEach((t) => clearTimeout(t))
      timers.current.clear()
      setRipples([])
      return
    }

    const onPointerDown = (e) => {
      const target = e.target instanceof Element ? e.target.closest(INTERACTIVE_SELECTOR) : null
      if (!target) return
      if (e.clientX === 0 && e.clientY === 0) return

      const rect = target.getBoundingClientRect()
      const computed = window.getComputedStyle(target)
      const baseSize = Math.max(48, Math.round(Math.max(rect.width, rect.height) * 0.7))
      const id = ++nextId.current

      setRipples((prev) => [
        ...prev.slice(-4),
        {
          id,
          boxLeft: rect.left,
          boxTop: rect.top,
          boxWidth: rect.width,
          boxHeight: rect.height,
          borderRadius: computed.borderRadius || '9999px',
          baseSize,
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        },
      ])

      const timeout = setTimeout(() => {
        timers.current.delete(id)
        setRipples((prev) => prev.filter((r) => r.id !== id))
      }, 640)
      timers.current.set(id, timeout)
    }

    document.addEventListener('pointerdown', onPointerDown, { capture: true, passive: true })
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, { capture: true })
      timers.current.forEach((t) => clearTimeout(t))
      timers.current.clear()
    }
  }, [reduced])

  if (reduced) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {ripples.map((r) => (
        <div
          key={r.id}
          style={{
            left: `${r.boxLeft}px`,
            top: `${r.boxTop}px`,
            width: `${r.boxWidth}px`,
            height: `${r.boxHeight}px`,
            borderRadius: r.borderRadius,
          }}
          className="pointer-events-none fixed overflow-hidden"
        >
          {/* Inner bright teal wave */}
          <span
            style={{
              left: `${r.x}px`,
              top: `${r.y}px`,
              width: `${r.baseSize}px`,
              height: `${r.baseSize}px`,
              background:
                'radial-gradient(circle, rgba(45, 212, 191, 0.55) 0%, rgba(45, 212, 191, 0.2) 55%, transparent 100%)',
            }}
            className="animate-water-ripple absolute rounded-full"
          />
          {/* Outer crisp white rim */}
          <span
            style={{
              left: `${r.x}px`,
              top: `${r.y}px`,
              width: `${r.baseSize}px`,
              height: `${r.baseSize}px`,
              borderColor: 'rgba(255, 255, 255, 0.8)',
              boxShadow: '0 0 14px rgba(45, 212, 191, 0.5)',
            }}
            className="animate-water-ripple absolute rounded-full border-2"
          />
        </div>
      ))}
    </div>
  )
}
