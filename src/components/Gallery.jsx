import { useEffect, useState } from 'react'
import { X, Expand } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { useGallery } from '../lib/data.js'

export default function Gallery() {
  const items = useGallery()
  const [failed, setFailed] = useState({})
  const [selected, setSelected] = useState(null)
  const shown = items.filter((g) => !failed[g.src])

  useEffect(() => {
    if (!selected) return
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  return (
    <section className={`mx-auto max-w-6xl px-4 py-16 sm:py-20 ${shown.length ? '' : 'hidden'}`}>
      <Reveal>
        <SectionHeading title="Inside the shop" text="Tanks, fish and supplies you can see in person." />
      </Reveal>

      <div className="columns-2 gap-3.5 md:columns-3 lg:columns-4 [&>*]:mb-3.5">
        {items.map((g) => {
          if (failed[g.src]) return null
          return (
            <button
              key={g.src}
              type="button"
              onClick={() => setSelected(g)}
              aria-label={g.alt ? `View photo: ${g.alt}` : 'View shop photo'}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl text-left focus-visible:outline-none"
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                onError={() => setFailed((f) => ({ ...f, [g.src]: true }))}
                className="w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-reef-950/75 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="line-clamp-2 text-xs font-medium text-white">{g.alt}</p>
                <span className="ml-2 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/20 text-white backdrop-blur-sm">
                  <Expand size={13} />
                </span>
              </div>
            </button>
          )
        })}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.alt || 'Shop photo'}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-reef-950/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-3xl bg-reef-950 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close photo"
              className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-reef-950/75 text-white backdrop-blur transition hover:bg-reef-900"
            >
              <X size={20} />
            </button>
            <img
              src={selected.src}
              alt={selected.alt}
              className="max-h-[82vh] w-auto object-contain"
            />
            {selected.alt && (
              <p className="bg-reef-950 px-5 py-3 text-sm text-reef-100">{selected.alt}</p>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
