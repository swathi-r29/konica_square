export default function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="mb-8 max-w-xl">
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-base leading-relaxed text-reef-100/75 sm:text-lg">{text}</p>}
    </div>
  )
}
