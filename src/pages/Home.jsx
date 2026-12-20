import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  Box,
  Droplets,
  ChevronDown,
  Clock,
  ShieldCheck,
  MessageCircle,
} from 'lucide-react'
import WaterSurface from '../components/WaterSurface.jsx'
import Gallery from '../components/Gallery.jsx'
import Reveal from '../components/Reveal.jsx'
import { useBusiness } from '../lib/BusinessContext.jsx'

const spreadCards = [
  {
    cat: 'Fish',
    meta: 'LIVE ARRIVALS · KOVILPATTI',
    title: 'Ornamental Fish',
    desc: 'Quarantined Bettas, Flowerhorns, guppies, angelfish & goldfish.',
    image: '/photos/livestock/betta-halfmoon.jpg',
  },
  {
    cat: 'Tanks',
    meta: 'MADE TO ORDER · ANY SIZE',
    title: 'Custom Glass Tanks',
    desc: 'Desk bowls to floor-standing aquariums built to fit your space.',
    image: '/photos/shop/glass-aquariums.jpg',
  },
  {
    cat: 'Pets',
    meta: 'BIRDS & COMPANIONS',
    title: 'Lovebirds & Pets',
    desc: 'Hand-picked lovebirds, budgies, cages & everyday pet essentials.',
    image: '/photos/birds.jpg',
  },
  {
    cat: 'Food & Care',
    meta: 'FILTERS, HEATERS & FOOD',
    title: 'Tank Care & Gear',
    desc: 'Sealed Taiyo food, silent filters, lights & water conditioners.',
    image: '/photos/taiyo-pack.jpg',
  },
]

const pillars = [
  {
    icon: ShieldCheck,
    title: 'Healthy, tank-ready stock',
    text: 'Every fish and bird is settled and checked before going home with you.',
  },
  {
    icon: Box,
    title: 'Custom-built glass tanks',
    text: 'Built to your exact measurements with matching filtration and lighting.',
  },
  {
    icon: Droplets,
    title: 'Filters, food & scape',
    text: 'Pumps, heaters, plants, rocks, and conditioners all under one roof.',
  },
  {
    icon: MessageCircle,
    title: 'Honest beginner advice',
    text: 'Bring your tank size and budget—we help you pair compatible species.',
  },
]

const tickerItems = [
  { icon: '🐠', text: 'Live Ornamental Fish' },
  { icon: '💎', text: 'Custom Glass Aquariums' },
  { icon: '🦜', text: 'Lovebirds & Budgies' },
  { icon: '📦', text: 'Filters, Lights & Heaters' },
  { icon: '🐠', text: 'Super Red Arowana & Discus' },
  { icon: '💎', text: 'Honest Setup Advice' },
]

const faqs = [
  {
    q: 'Can you build a custom-sized glass aquarium?',
    a: 'Yes. Bring your table or corner measurements and we will build a glass tank to fit, along with the matching filter, light, and lid.',
  },
  {
    q: 'How do I know which fish can live together?',
    a: 'Tell us your tank size and whether you prefer calm community fish or single-tank fish like Bettas. We will pair species that get along.',
  },
  {
    q: 'Can I check if a fish or pet is in stock before visiting?',
    a: 'Yes—tap any item in the Shop page to message us on WhatsApp or call us directly and we will confirm what is in the tanks today.',
  },
  {
    q: 'Do you carry food and accessories for dogs, cats, and birds?',
    a: 'Yes. Alongside aquarium supplies, we stock lovebirds, budgies, bird cages, seed mixes, dog & cat food, collars, leashes, and toys.',
  },
]

export default function Home() {
  const { business, telHref } = useBusiness()
  const videoRef = useRef(null)
  const spreadRef = useRef(null)
  const [openFaq, setOpenFaq] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced && videoRef.current) {
      videoRef.current.pause()
    }
  }, [])

  const scrollSpread = (dir) => {
    if (!spreadRef.current) return
    spreadRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' })
  }

  return (
    <div className="relative overflow-hidden bg-[#020d10]">
      {/* Two-tone radial atmospheric glow (Deep Abyssal Black-Teal -> Rich Reef Emerald-Teal) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[780px]"
        style={{
          background:
            'radial-gradient(ellipse 68% 62% at 72% 42%, rgba(13, 110, 115, 0.45) 0%, rgba(7, 62, 68, 0.32) 45%, rgba(2, 13, 16, 0) 78%)',
        }}
      />

      {/* HERO */}
      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden pb-6 pt-16 sm:pt-20">
        {/* 1. Background video at z-0 with no hard clip on the right */}
        <video
          ref={videoRef}
          src="/photos/video2.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          style={{ filter: 'saturate(0.92) brightness(0.88)' }}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-right"
        />

        {/* 2. Lighter dark readability gradient at z-[5] behind WaterSurface */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5]"
          style={{
            background:
              'linear-gradient(90deg, rgba(4, 10, 14, 0.88) 0%, rgba(4, 10, 14, 0.48) 38%, rgba(4, 10, 14, 0.16) 68%, rgba(4, 10, 14, 0) 100%)',
          }}
        />

        {/* 3. Visible caustic light shimmer, water-depth gradient & cursor ripple (z-10) */}
        <WaterSurface />

        <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-1 items-center px-4">
          {/* LEFT: Refined editorial typography & single primary CTA */}
          <div className="max-w-2xl py-2">
            <p
              style={{ animationDelay: '0ms' }}
              className="animate-fade-up mb-4 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-slate-400"
            >
              <span className="h-px w-6 bg-white/30" />
              <span>Est. 1992 · {business.city}</span>
            </p>

            <p
              style={{
                animationDelay: '55ms',
                fontFamily: "'Kaushan Script', cursive",
              }}
              className="animate-fade-up mb-2 text-2xl text-[#f5b041] sm:text-3xl"
            >
              Bring calm to your space,
            </p>

            <h1
              style={{ animationDelay: '100ms' }}
              className="animate-fade-up font-display text-5xl font-extrabold leading-[1.06] tracking-tight text-[#f4f7f6] sm:text-6xl lg:text-[68px]"
            >
              Living water, crafted for your home.
            </h1>

            <p
              style={{ animationDelay: '170ms' }}
              className="animate-fade-up mt-6 max-w-lg text-base leading-relaxed text-slate-300/90 sm:text-lg"
            >
              Ornamental fish, custom-built glass aquariums, birds, and everyday pet care—expertly guided since 1992 in Kovilpatti.
            </p>

            <div
              style={{ animationDelay: '240ms' }}
              className="animate-fade-up mt-9 flex flex-wrap items-center gap-6"
            >
              <Link to="/shop" className="btn btn-primary">
                Explore Stock <ArrowRight size={18} />
              </Link>
              <Link
                to="/shop?category=Tanks"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 transition-colors hover:text-white"
              >
                Custom Tanks <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* Clean, spaced-out single-row trust bar anchored at the bottom edge of the hero */}
        <div className="relative z-20 mx-auto mt-6 w-full max-w-6xl px-4">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs font-medium text-slate-300 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <span className="text-amber-400/90">4.4 ★</span>
              <span>Justdial (190+ Reviews)</span>
            </span>
            <span>Custom Glass Tanks</span>
            <span className="inline-flex items-center gap-2">
              <Clock size={14} className="text-[#2dd4bf]" />
              <span>Open 9:45 AM – 9:30 PM</span>
            </span>
          </div>
        </div>
      </section>

      {/* STRAIGHT GOLDEN-YELLOW MARQUEE BANNER */}
      <div className="relative z-20 overflow-hidden bg-[#f5b041] py-3.5 text-[#040d12] shadow-lg">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap text-xs font-extrabold uppercase tracking-[0.2em]">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-3">
              <span className="text-base">{item.icon}</span>
              <span>{item.text}</span>
              <span className="ml-4 h-1.5 w-1.5 rounded-full bg-[#040d12]/60" />
            </span>
          ))}
        </div>
      </div>

      {/* SECTION 1 (DARK): OUR PROMISE SINCE 1992 — "More Than a Pet Store" */}
      <section className="relative bg-[#040d12] py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-12">
          {/* LEFT: /photos/fish.png full-bleed inside dark-teal card */}
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-teal-400/20 bg-[#04141a] shadow-[0_0_60px_rgba(20,184,166,0.14)]">
              <img
                src="/photos/fish.png"
                alt="Konica Square friendly mascot fish"
                className="h-80 w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03] sm:h-[400px]"
              />
            </div>
          </Reveal>

          {/* RIGHT: Eyebrow, heading, subcopy & 01 / 02 / 03 cards */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#2dd4bf]">
                Our Promise Since 1992
              </p>
              <h2 className="mt-2 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                More Than a Pet Store
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-300">
                For over three decades, families and hobbyists across Kovilpatti have trusted Konica Square for healthy livestock, honest guidance, and dependable tank care.
              </p>
            </Reveal>

            <div className="mt-7 space-y-3.5">
              {[
                {
                  num: '01.',
                  title: 'Quarantined, Healthy Livestock',
                  text: 'Checked before every sale — acclimated in dedicated tanks so your aquarium stays disease-free.',
                },
                {
                  num: '02.',
                  title: 'Custom Aquarium Setup',
                  text: 'Design, filtration, and maintenance tailored for homes, clinics, and offices in Kovilpatti.',
                },
                {
                  num: '03.',
                  title: 'Genuine Branded Food & Gear',
                  text: 'Fresh stock only — sealed Taiyo, Hikari, and trusted aquatic equipment with zero counterfeits.',
                },
              ].map((item, i) => (
                <Reveal key={item.num} delay={i * 70}>
                  <div className="aqua-card-shine flex items-start gap-5 rounded-2xl border border-white/10 bg-[#06181f]/85 p-5 backdrop-blur-md">
                    <span className="font-display text-xl font-extrabold text-[#2dd4bf] sm:text-2xl">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-white sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 (DARK GLASS CONTAINERS): THE FULL SPREAD — "More than fish." */}
      <section className="relative border-t border-white/10 bg-[#040d12] py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-12 mx-auto h-72 max-w-3xl rounded-full bg-[#2dd4bf]/10 blur-[110px]"
        />
        <div className="relative mx-auto max-w-6xl px-4">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#2dd4bf]">
                <span className="h-[2px] w-5 bg-[#2dd4bf]" />
                The Full Spread
              </p>
              <h2 className="mt-2 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                More than <span className="text-[#2dd4bf]">fish.</span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 md:items-end">
              <p className="max-w-sm text-sm text-slate-300 md:text-right">
                Custom glass tanks, lovebirds, budgies, filters, and daily pet supplies—everything for your home under one roof.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollSpread(-1)}
                  aria-label="Scroll left"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur transition hover:border-[#2dd4bf] hover:text-[#2dd4bf]"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollSpread(1)}
                  aria-label="Scroll right"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur transition hover:border-[#2dd4bf] hover:text-[#2dd4bf]"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal scrollable frosted dark-teal glass containers */}
          <div
            ref={spreadRef}
            className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {spreadCards.map((card) => (
              <Link
                key={card.title}
                to={`/shop?category=${encodeURIComponent(card.cat)}`}
                className="aqua-card-shine group flex w-72 shrink-0 snap-start flex-col rounded-3xl border border-white/10 bg-[#06181f]/85 p-4 backdrop-blur-md sm:w-80"
              >
                <div className="h-52 w-full overflow-hidden rounded-2xl bg-[#041016]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="mt-4 flex flex-1 flex-col px-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    {card.meta}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-300">
                    {card.desc}
                  </p>
                  <span className="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-[#2dd4bf] transition-all duration-200 group-hover:translate-x-1 group-hover:text-white">
                    Explore {card.cat} <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 (DARK): MEET KONICA SQUARE — "Healthy fish. Honest advice." */}
      <section className="relative bg-[#040d12] py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-6xl items-stretch gap-12 px-4 lg:grid-cols-12">
          {/* LEFT: Crisp real shop photo aligned with right column + subtle teal glow & 1992 caption */}
          <Reveal className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#2dd4bf]/10 blur-3xl"
            />
            <div className="relative h-full min-h-[420px] overflow-hidden rounded-3xl border border-white/10 bg-[#04141a] shadow-2xl">
              <video
                src="/photos/gemini.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label="Konica Square Aquarium & Pets showcase"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#040d12]/90 via-[#040d12]/40 to-transparent"
              />
              <p className="absolute bottom-4 left-5 text-xs font-semibold tracking-wider text-slate-200">
                Kovilpatti · Est. 1992
              </p>
            </div>
          </Reveal>

          {/* RIGHT: Eyebrow, 2-line heading & 2x2 feature grid */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#2dd4bf]">
                <span className="h-[2px] w-5 bg-[#2dd4bf]" />
                Meet Konica Square
              </p>
              <h2 className="mt-2 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                Healthy fish.
                <span className="block text-[#f5b041]">Honest advice.</span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                Started in Kovilpatti in 1992 with one simple promise: healthy, active stock and straight answers so your first tank—or your fifth—stays crystal clear.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {pillars.map((p, i) => {
                const IconCmp = p.icon
                return (
                  <Reveal key={p.title} delay={i * 70}>
                    <div className="aqua-card-shine h-full rounded-2xl border border-white/10 bg-[#06181f]/85 p-5 backdrop-blur-md">
                      <span className="grid h-9 w-9 place-items-center rounded-xl border border-[#2dd4bf]/25 bg-[#2dd4bf]/15 text-[#2dd4bf]">
                        <IconCmp size={18} />
                      </span>
                      <h3 className="mt-3.5 font-display text-base font-bold text-white">{p.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{p.text}</p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <Gallery />

      {/* FAQ ACCORDION */}
      <section className="mx-auto max-w-4xl px-4 pb-16">
        <Reveal>
          <div className="mb-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#2dd4bf]">FAQ</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Quick answers
            </h2>
            <p className="mt-2 text-slate-300">Common questions from first-time tank owners and pet parents.</p>
          </div>
        </Reveal>
        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx
            return (
              <Reveal key={item.q} delay={idx * 50}>
                <div
                  className={`aqua-card-shine overflow-hidden rounded-2xl border backdrop-blur-md transition-colors duration-300 ${isOpen
                    ? 'border-teal-400/45 bg-[#0a2630]/80'
                    : 'border-white/15 bg-[#071920]/70 hover:border-teal-400/40 hover:bg-[#0a2630]/75'
                    }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-base font-bold text-white sm:text-lg"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#2dd4bf] transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#f5b041]' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 px-6 pb-5 pt-3 text-sm leading-relaxed text-slate-300">
                      {item.a}
                    </div>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* GOLDEN-YELLOW BOTTOM CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#f5b041] p-8 text-[#040d12] shadow-2xl shadow-[#f5b041]/20 sm:p-12">
            <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#040d12]/75">
                  Visit the shop
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                  Come and see the tanks in person.
                </h2>
                <p className="mt-3 max-w-lg font-medium text-[#040d12]/85">
                  Open {business.hours.map((h) => `${h.days.toLowerCase()}, ${h.time}`).join('; ')}.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="btn bg-[#040d12] font-bold text-white shadow-lg hover:bg-slate-900"
                >
                  Get directions <ArrowRight size={18} />
                </Link>
                <a
                  href={telHref}
                  className="btn border-2 border-[#040d12]/25 bg-white/30 text-[#040d12] backdrop-blur hover:bg-white/50"
                >
                  <Phone size={17} /> Call {business.phone}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
