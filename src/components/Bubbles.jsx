// Decorative rising bubbles (the one signature motion on the site).
const bubbles = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37 + 8) % 96}%`,
  size: 8 + ((i * 13) % 26),
  delay: `${(i * 1.7) % 9}s`,
  duration: `${9 + ((i * 3) % 8)}s`,
}))

export default function Bubbles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {bubbles.map((b, i) => (
        <span key={i} className="absolute -bottom-10 animate-rise rounded-full border border-white/40 bg-white/10"
          style={{ left: b.left, width: b.size, height: b.size, animationDelay: b.delay, animationDuration: b.duration }} />
      ))}
    </div>
  )
}
