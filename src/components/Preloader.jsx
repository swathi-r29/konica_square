import { useEffect, useState } from 'react'
import BrandLogo from './BrandLogo.jsx'

export default function Preloader() {
  const [progress, setProgress] = useState(0)
  const [fading, setFading] = useState(false)
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
    return sessionStorage.getItem('konica_loaded') === '1'
  })

  useEffect(() => {
    if (done) return

    const start = performance.now()
    const duration = 1150

    let rafId
    const tick = (now) => {
      const elapsed = now - start
      const pct = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(pct)
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick)
      } else {
        setFading(true)
        sessionStorage.setItem('konica_loaded', '1')
        setTimeout(() => setDone(true), 420)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [done])

  if (done) return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#031015] px-6 text-white transition-opacity duration-400 ${fading ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
    >
      {/* Bioluminescent aqua radial glow behind emblem */}
      <div className="relative flex flex-col items-center">
        <div
          className="pointer-events-none absolute -inset-16 rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(34,211,238,0.28) 0%, rgba(16,185,129,0.14) 45%, transparent 72%)',
          }}
        />

        {/* Brand emblem */}
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-teal-400/50 bg-[#051820] shadow-[0_0_45px_rgba(45,212,191,0.28)]">
          <BrandLogo size={58} />
        </div>

        <p className="relative mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Konica <span className="text-cyan-300">Square</span>
        </p>
        <p className="relative mt-1 text-xs font-semibold uppercase tracking-[0.26em] text-reef-100/70">
          Aquarium &amp; Pets
        </p>
      </div>

      {/* Playful aquatic loading tagline + cyan-emerald progress bar */}
      <p className="mt-10 font-display text-lg font-bold italic text-cyan-300 sm:text-xl">
        Preparing the tanks...
      </p>

      <div className="mt-4 h-2 w-64 overflow-hidden rounded-full bg-white/10 sm:w-80">
        <div
          className="h-full rounded-full bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-300 transition-[width] duration-75 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
