import { useEffect, useRef, useState } from 'react'

export default function FoodShowcase() {
  const videoRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches && videoRef.current) {
      videoRef.current.pause()
    }
  }, [])

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10
    setTilt({ x, y })
  }

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative mx-auto flex w-full max-w-[440px] items-center justify-center select-none"
    >
      {/* Pulsing bioluminescent teal aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 animate-pulse rounded-full bg-teal-400/20 blur-3xl"
      />

      {/* Seamless feathered video showcase */}
      <div
        style={{
          transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
          transition: 'transform 220ms ease-out',
        }}
        className="relative z-10 w-full overflow-hidden rounded-3xl"
      >
        <video
          ref={videoRef}
          src="/photos/gemini.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="TAIYO Fish Food & Pet Nutrition animated showcase"
          style={{
            maskImage: 'radial-gradient(ellipse 82% 82% at 50% 50%, black 56%, transparent 98%)',
            WebkitMaskImage: 'radial-gradient(ellipse 82% 82% at 50% 50%, black 56%, transparent 98%)',
          }}
          className="h-[260px] w-full scale-[1.12] object-cover object-center contrast-105 saturate-115 sm:h-[310px]"
        />
      </div>
    </div>
  )
}
