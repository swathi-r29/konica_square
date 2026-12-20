import { useState } from 'react'
import { MapPin, Phone, Clock, Send, Navigation } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { useBusiness } from '../lib/BusinessContext.jsx'

const inquiryTopics = ['Fish & Stock', 'Custom Tank Quote', 'Birds & Pet Care']

export default function Contact() {
  const { business, telHref } = useBusiness()
  const [topic, setTopic] = useState(inquiryTopics[0])
  const [form, setForm] = useState({ name: '', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const send = (e) => {
    e.preventDefault()
    const text = `Hi Konica Square! [${topic}] I'm ${form.name}. ${form.message}`
    window.open(`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`, '_blank')
  }

  const field =
    'w-full rounded-2xl border border-white/15 bg-[#040d12] px-4 py-3 text-sm text-white placeholder:text-slate-400'

  return (
    <div className="relative overflow-hidden bg-[#040d12]">
      {/* Radial teal atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 70% at 75% 20%, rgba(20, 184, 166, 0.25) 0%, rgba(4, 13, 18, 0) 70%)',
        }}
      />

      <section className="relative mx-auto max-w-6xl px-4 pb-20 pt-24 sm:pt-28">
        <Reveal>
          <p className="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.2em] text-teal-400">
            <span className="h-[2px] w-6 bg-teal-400" />
            <span>Store Locator &amp; Contact</span>
          </p>
          <p
            style={{ fontFamily: "'Kaushan Script', cursive" }}
            className="text-2xl text-[#f5b041] sm:text-3xl"
          >
            Drop in, call, or message,
          </p>
          <h1 className="mt-1 font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl">
            <span className="text-white">Visit </span>
            <span className="text-outline-white">Konica </span>
            <span className="text-[#2dd4bf]">Square.</span>
          </h1>
          <p className="mt-4 max-w-xl text-base text-slate-300">
            Check live stock on WhatsApp, ask for a custom tank estimate, or drop by our shop in {business.city}.
          </p>
        </Reveal>

        {/* 3 Info Bento Cards */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Reveal delay={0}>
            <div className="h-full rounded-3xl border border-white/10 bg-[#04171c]/80 p-6 backdrop-blur-md">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#2dd4bf]/15 text-[#2dd4bf]">
                <MapPin size={20} />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#f5b041]">Address</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{business.address}</p>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <div className="h-full rounded-3xl border border-white/10 bg-[#04171c]/80 p-6 backdrop-blur-md">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#2dd4bf]/15 text-[#2dd4bf]">
                <Phone size={20} />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#f5b041]">Phone</p>
              <a href={telHref} className="mt-1.5 block font-display text-lg font-bold text-white hover:text-[#2dd4bf]">
                {business.phone}
              </a>
              <p className="mt-1 text-xs text-slate-400">Tap to call the shop directly</p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="h-full rounded-3xl border border-white/10 bg-[#04171c]/80 p-6 backdrop-blur-md">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#2dd4bf]/15 text-[#2dd4bf]">
                <Clock size={20} />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#f5b041]">Opening Hours</p>
              <div className="mt-1.5 space-y-1 text-sm text-slate-200">
                {business.hours.map((h) => (
                  <p key={h.days}>
                    <span className="font-semibold text-white">{h.days}:</span> {h.time}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Map + Categorized Inquiry Form */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#04171c]/80 p-3 shadow-2xl backdrop-blur-md">
              <iframe
                title="Map to the shop"
                loading="lazy"
                className="h-80 w-full rounded-2xl border-0 sm:h-96"
                src={`https://www.google.com/maps?q=${encodeURIComponent(business.mapsQuery)}&output=embed`}
              />
              <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs">
                <span className="text-slate-300">{business.city}</span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapsQuery)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-[#2dd4bf] hover:underline"
                >
                  <Navigation size={13} /> Open in Google Maps
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6">
            {!business.whatsapp ? (
              <div className="rounded-3xl border border-white/15 bg-[#04171c]/85 p-8 shadow-2xl backdrop-blur-md">
                <h2 className="font-display text-2xl font-extrabold text-white">
                  Questions about stock?
                </h2>
                <p className="mt-2 text-slate-300">
                  Fish and pet availability changes daily. Call and we will tell you what is in the shop today.
                </p>
                <a href={telHref} className="btn btn-primary mt-6">
                  <Phone size={18} /> Call {business.phone}
                </a>
              </div>
            ) : (
              <form
                onSubmit={send}
                className="space-y-5 rounded-3xl border border-white/15 bg-[#04171c]/85 p-6 shadow-2xl backdrop-blur-md sm:p-8"
              >
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f5b041]">
                    Quick WhatsApp Inquiry
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-white">
                    What can we help you with?
                  </h2>
                </div>

                {/* Categorized topic pills like Chickoz */}
                <div className="flex flex-wrap gap-2" role="group" aria-label="Inquiry topic">
                  {inquiryTopics.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                        topic === t
                          ? 'bg-[#2dd4bf] text-[#040d12] shadow-sm'
                          : 'border border-white/15 bg-white/5 text-slate-200 hover:border-white/30'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-300">
                    Your name
                  </label>
                  <input
                    id="name"
                    required
                    placeholder="Enter your name"
                    className={field}
                    value={form.name}
                    onChange={set('name')}
                  />
                </div>

                <div>
                  <label htmlFor="msg" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-300">
                    What do you need?
                  </label>
                  <textarea
                    id="msg"
                    required
                    rows={4}
                    placeholder="e.g. Looking for 3ft glass tank price or Betta fish stock..."
                    className={field}
                    value={form.message}
                    onChange={set('message')}
                  />
                </div>

                <button className="btn btn-primary w-full" type="submit">
                  <Send size={16} /> Send on WhatsApp
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  )
}
