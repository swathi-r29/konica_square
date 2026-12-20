import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, X, ArrowRight, Ruler } from 'lucide-react'
import ProductCard from '../components/ProductCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { categories } from '../data/products.js'
import { useProducts } from '../lib/data.js'
import { useBusiness } from '../lib/BusinessContext.jsx'

export default function Shop() {
  const products = useProducts()
  const { business, contactHref } = useBusiness()
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCat = searchParams.get('category')
  const [active, setActive] = useState(
    initialCat && categories.includes(initialCat) ? initialCat : 'All'
  )
  const [query, setQuery] = useState('')
  const [inStockOnly, setInStockOnly] = useState(false)

  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat && categories.includes(cat)) {
      setActive(cat)
    } else if (!cat) {
      setActive('All')
    }
  }, [searchParams])

  const selectCategory = (cat) => {
    setActive(cat)
    if (cat === 'All') {
      searchParams.delete('category')
      setSearchParams(searchParams, { replace: true })
    } else {
      setSearchParams({ category: cat }, { replace: true })
    }
  }

  const q = query.trim().toLowerCase()
  const list = products
    .filter((p) => {
      if (active !== 'All' && p.category !== active) return false
      if (inStockOnly && p.in_stock === false) return false
      if (q && !p.name.toLowerCase().includes(q) && !(p.note || '').toLowerCase().includes(q)) {
        return false
      }
      return true
    })
    .sort((a, b) => {
      const catDiff = categories.indexOf(a.category) - categories.indexOf(b.category)
      return catDiff !== 0 ? catDiff : a.id - b.id
    })

  return (
    <div className="relative overflow-hidden bg-[#040d12]">
      {/* Radial teal atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 70% at 75% 20%, rgba(20, 184, 166, 0.25) 0%, rgba(4, 13, 18, 0) 70%)',
        }}
      />

      <section className="relative mx-auto max-w-6xl px-4 pb-20 pt-24 sm:pt-28">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.2em] text-teal-400">
                <span className="h-[2px] w-6 bg-teal-400" />
                <span>Live Catalogue • {business.city}</span>
              </p>
              <p
                style={{ fontFamily: "'Kaushan Script', cursive" }}
                className="text-2xl text-[#f5b041] sm:text-3xl"
              >
                Fresh in the tanks today,
              </p>
              <h1 className="mt-1 font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl">
                <span className="text-white">Browse </span>
                <span className="text-outline-white">Our </span>
                <span className="text-[#2dd4bf]">Stock.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base text-slate-300">
                Stock changes daily. Tap any item to confirm availability on WhatsApp or call the shop before you drop by.
              </p>
            </div>

            <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-white/15 bg-[#04171c]/80 px-4 py-2 text-xs font-semibold text-slate-200 backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span>Showing {list.length} {list.length === 1 ? 'item' : 'items'}</span>
            </div>
          </div>
        </Reveal>

        {/* Filter bar */}
        <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-white/10 bg-[#04171c]/75 p-4 backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => selectCategory(c)}
                aria-pressed={active === c}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  active === c
                    ? 'bg-[#2dd4bf] font-bold text-[#040d12] shadow-[0_0_20px_rgba(45,212,191,0.35)]'
                    : 'border border-white/10 bg-white/5 text-slate-200 hover:border-white/25 hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#2dd4bf]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search fish, tanks, food..."
                aria-label="Search products"
                className="w-full rounded-full border border-white/15 bg-[#040d12] py-2 pl-10 pr-8 text-sm text-white placeholder:text-slate-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#040d12] px-3.5 py-2 text-sm font-medium text-slate-200 select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="h-4 w-4 accent-[#2dd4bf]"
              />
              In stock only
            </label>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#04171c] p-12 text-center">
            <p className="font-display text-xl font-bold text-white">No matching items</p>
            <p className="mt-1.5 text-sm text-slate-300">Try clearing your search or switching categories.</p>
            <button
              type="button"
              onClick={() => {
                selectCategory('All')
                setQuery('')
                setInStockOnly(false)
              }}
              className="btn btn-primary mt-5 !py-2.5 text-sm"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        {/* Custom Tank Callout Banner (Chickoz-style bottom feature strip) */}
        <Reveal>
          <div className="mt-16 flex flex-col justify-between gap-6 rounded-3xl border border-white/15 bg-gradient-to-r from-[#04171c] via-[#06242b] to-[#04171c] p-8 shadow-2xl md:flex-row md:items-center sm:p-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f5b041]/40 bg-[#f5b041]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#f5b041]">
                <Ruler size={13} /> Custom Built
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Need a custom-sized glass aquarium?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Send us your space dimensions and we will build the tank, stand, filter, and lighting to match.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={contactHref('Hi, I would like a quote for a custom glass aquarium.')}
                target={business.whatsapp ? '_blank' : undefined}
                rel="noreferrer"
                className="btn btn-primary"
              >
                Ask for Tank Quote <ArrowRight size={17} />
              </a>
              <Link to="/contact" className="btn btn-ghost">
                Visit Store
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
