import { Link } from 'react-router-dom'
import { ArrowRight, Award, ShieldCheck, HeartHandshake, Sparkles } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { useBusiness } from '../lib/BusinessContext.jsx'

const milestones = [
  {
    year: '1992',
    title: 'Opened in Kovilpatti',
    text: 'Started as a neighbourhood aquarium shop dedicated to healthy freshwater fish and honest local guidance.',
  },
  {
    year: '2000s',
    title: 'Custom Glass Aquariums',
    text: 'Expanded into custom-built glass tanks, heavy-duty stands, filtration systems, and planted tank setups.',
  },
  {
    year: 'Today',
    title: 'Aquarium, Birds & Pet Care',
    text: 'Trusted by families across Kovilpatti with 4.4★ reviews for ornamental fish, lovebirds, budgies, and daily pet supplies.',
  },
]

const values = [
  {
    icon: ShieldCheck,
    title: 'Healthy, Tank-Ready Stock',
    text: 'Every fish and bird is settled and checked before it goes home with you—no rushed sales.',
  },
  {
    icon: Award,
    title: 'Built to Your Space',
    text: 'From compact desk bowls to living-room display tanks, we match glass size, filtration, and lighting.',
  },
  {
    icon: HeartHandshake,
    title: 'Beginner-Friendly Support',
    text: 'First tank or cloudy water? Bring your questions anytime and we will walk you through a simple routine.',
  },
]

export default function About() {
  const { business } = useBusiness()

  return (
    <div className="relative overflow-hidden bg-[#040d12]">
      {/* Radial teal atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 70% at 75% 25%, rgba(20, 184, 166, 0.28) 0%, rgba(4, 13, 18, 0) 72%)',
        }}
      />

      <section className="relative mx-auto max-w-6xl px-4 pb-20 pt-24 sm:pt-28">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.2em] text-teal-400">
              <span className="h-[2px] w-6 bg-teal-400" />
              <span>Our Story • Since 1992</span>
            </p>
            <p
              style={{ fontFamily: "'Kaushan Script', cursive" }}
              className="text-2xl text-[#f5b041] sm:text-3xl"
            >
              Serving Kovilpatti since 1992,
            </p>
            <h1 className="mt-1 font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl">
              <span className="block text-white">Crafted</span>
              <span className="text-outline-white block">For Happy</span>
              <span className="block text-[#2dd4bf]">Keepers.</span>
            </h1>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              <p>
                {business.name} has been a trusted aquarium and pet shop in {business.city} since 1992. We stock ornamental fish, custom glass tanks, birds, and everyday pet essentials.
              </p>
              <p>
                Bring your tank size and budget. We will suggest fish that live well together, a filter that fits, and a simple routine so your water stays crystal clear.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="btn btn-primary">
                Explore Live Stock <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                Visit the shop
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6">
            <div className="relative rounded-3xl border border-white/15 bg-[#04171c]/80 p-3 shadow-2xl backdrop-blur-md">
              <img
                src="/photos/storefront.jpg"
                alt="Konica Square Aquarium storefront at night, with a Finding Nemo style mural"
                className="h-72 w-full rounded-2xl object-cover sm:h-96"
              />
              <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#2dd4bf]">
                  <Sparkles size={14} /> {business.address}
                </span>
                <span className="font-bold text-[#f5b041]">4.4 ★ (190+ Reviews)</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Milestone Timeline */}
        <div className="mt-20">
          <Reveal>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f5b041]">
              Milestones
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Three decades of keeping tanks alive
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 80}>
                <div className="h-full rounded-3xl border border-white/10 bg-[#04171c]/80 p-6 backdrop-blur-md transition-all duration-300 hover:border-teal-400/50">
                  <span className="inline-block rounded-full border border-[#f5b041]/35 bg-[#f5b041]/10 px-3 py-1 font-display text-xs font-extrabold uppercase tracking-wider text-[#f5b041]">
                    {m.year}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {values.map((v, i) => {
            const IconCmp = v.icon
            return (
              <Reveal key={v.title} delay={i * 80}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/40">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#2dd4bf]/15 text-[#2dd4bf]">
                    <IconCmp size={22} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{v.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>
    </div>
  )
}
