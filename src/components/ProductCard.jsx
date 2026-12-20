import { ArrowUpRight } from 'lucide-react'
import Icon from './Icon.jsx'
import { useBusiness } from '../lib/BusinessContext.jsx'

export default function ProductCard({ product }) {
  const { business, contactHref } = useBusiness()
  const hasWA = Boolean(business.whatsapp)
  const out = product.in_stock === false
  const hasImage = Boolean(product.image_url)

  return (
    <article
      className={`aqua-card-shine group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#06181f]/85 backdrop-blur-md ${
        out ? 'opacity-60' : ''
      }`}
    >
      {!out && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 transition-transform duration-300 group-hover:scale-x-100"
        />
      )}

      {hasImage ? (
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#041218]">
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#06181f] via-[#06181f]/50 to-transparent"
          />
          <div className="absolute right-3 top-3">
            {out ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#041218]/80 px-3 py-1 text-xs font-semibold text-reef-100/75 backdrop-blur-md">
                Sold out
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#041218]/75 px-3 py-1 text-xs font-semibold text-reef-100 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {product.category}
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="relative grid aspect-[4/3] w-full place-items-center overflow-hidden bg-[#041218]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 45%, rgba(45, 212, 191, 0.22) 0%, rgba(13, 148, 136, 0.08) 45%, rgba(4, 18, 24, 0) 75%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-36 w-36 rounded-full border border-teal-400/15 transition-transform duration-500 group-hover:scale-110"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-52 w-52 rounded-full border border-teal-400/10 transition-transform duration-700 group-hover:scale-105"
          />
          <span
            className={`relative z-10 grid h-20 w-20 place-items-center rounded-3xl border transition-all duration-300 ${
              out
                ? 'border-white/10 bg-white/5 text-reef-100/60'
                : 'border-teal-400/30 bg-[#061e26]/90 text-[#2dd4bf] shadow-[0_0_30px_rgba(45,212,191,0.2)] group-hover:scale-110 group-hover:border-teal-300/60 group-hover:text-white'
            }`}
          >
            <Icon name={product.icon} size={36} />
          </span>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#06181f] via-[#06181f]/50 to-transparent"
          />
          <div className="absolute right-3 top-3">
            {out ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#041218]/80 px-3 py-1 text-xs font-semibold text-reef-100/75 backdrop-blur-md">
                Sold out
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#041218]/75 px-3 py-1 text-xs font-semibold text-reef-100 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {product.category}
              </span>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">

        <h3 className="font-display text-lg font-bold leading-snug text-white">{product.name}</h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-reef-100/75">{product.note}</p>

        {!out && (
          <div className="mt-5 border-t border-white/10 pt-4">
            <a
              href={contactHref(`Hi, is "${product.name}" available?`)}
              target={hasWA ? '_blank' : undefined}
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-bold text-[#2dd4bf] transition-all duration-200 group-hover:translate-x-1 group-hover:text-white"
            >
              <span>{hasWA ? 'Ask on WhatsApp' : 'Call to check stock'}</span>
              <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        )}
      </div>
    </article>
  )
}
