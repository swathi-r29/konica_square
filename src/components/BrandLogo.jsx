export default function BrandLogo({ size = 36, className = '' }) {
  return (
    <img
      src="/photos/logo-fish.jpg"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`shrink-0 scale-110 object-contain mix-blend-lighten ${className}`}
    />
  )
}
