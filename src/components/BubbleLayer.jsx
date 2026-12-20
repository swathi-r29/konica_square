import { useEffect, useState } from 'react'

// 28 realistic continuous bubbles: mostly micro (3-8px), some medium (10-16px), rare larger (18-22px)
const bubbles = Array.from({ length: 28 }, (_, i) => {
  let size
  if (i % 9 === 0) {
    size = 18 + (i % 5) // 18px - 22px (rare larger)
  } else if (i % 3 === 0) {
    size = 10 + ((i * 3) % 7) // 10px - 16px (medium)
  } else {
    size = 3 + ((i * 2) % 6) // 3px - 8px (micro-bubbles)
  }

  return {
    id: i,
    left: `${(i * 19 + 5) % 94}%`,
    size,
    duration: `${(5 + ((i * 1.3) % 6)).toFixed(2)}s`, // 5s to 11s
    delay: `${-((i * 0.75) % 9).toFixed(2)}s`, // staggered negative delays so stream is active immediately
    sway: `${(i % 2 === 0 ? 1 : -1) * (10 + (i % 14))}px`,
    opacity: (0.35 + ((i % 5) * 0.08)).toFixed(2),
  }
})

/**
 * Site-wide GPU-accelerated rising bubbles overlay (28 continuous bubbles).
 * Respects prefers-reduced-motion: reduce.
 */
export default function BubbleLayer() {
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

  if (reduced) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      {bubbles.map((b) => (
        <span
          key={b.id}
          style={{
            left: b.left,
            bottom: '-10%',
            width: `${b.size}px`,
            height: `${b.size}px`,
            '--bubble-duration': b.duration,
            '--bubble-delay': b.delay,
            '--bubble-sway': b.sway,
            '--bubble-opacity': b.opacity,
            background:
              'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.85) 0%, rgba(45,212,191,0.28) 42%, rgba(45,212,191,0.06) 75%, rgba(255,255,255,0.3) 100%)',
            boxShadow: 'inset 0 0 4px rgba(255,255,255,0.45)',
          }}
          className="animate-bubble-rise absolute rounded-full border border-white/25"
        />
      ))}
    </div>
  )
}
