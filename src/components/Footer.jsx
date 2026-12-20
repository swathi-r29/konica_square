import { Link } from 'react-router-dom'
import { MapPin, Phone, Clock } from 'lucide-react'
import BrandLogo from './BrandLogo.jsx'
import { useBusiness } from '../lib/BusinessContext.jsx'

export default function Footer() {
  const { business, telHref } = useBusiness()
  return (
    <footer className="border-t border-white/10 bg-[#03090d] text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <Link to="/" className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold text-white">
            <BrandLogo size={36} className="shrink-0" />
            <span>{business.name}</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">{business.tagline}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#f5b041]/30 bg-[#f5b041]/10 px-3 py-1 text-xs font-bold text-[#f5b041]">
            4.4 ★ Justdial (190+ Reviews)
          </p>
        </div>

        <ul className="space-y-3.5 text-sm">
          <li className="flex gap-2.5">
            <MapPin size={18} className="mt-0.5 shrink-0 text-[#2dd4bf]" />
            <span>{business.address}</span>
          </li>
          <li className="flex gap-2.5">
            <Phone size={18} className="mt-0.5 shrink-0 text-[#2dd4bf]" />
            <a href={telHref} className="hover:text-white">{business.phone}</a>
          </li>
          <li className="flex gap-2.5">
            <Clock size={18} className="mt-0.5 shrink-0 text-[#2dd4bf]" />
            <span>
              {business.hours.map((h) => (
                <span key={h.days} className="block">
                  {h.days}: {h.time}
                </span>
              ))}
            </span>
          </li>
        </ul>

        <nav className="flex flex-col gap-2.5 text-sm" aria-label="Footer">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f5b041]">Explore</p>
          <Link to="/shop" className="transition-colors hover:text-[#2dd4bf]">Live Stock &amp; Shop</Link>
          <Link to="/shop?category=Tanks" className="transition-colors hover:text-[#2dd4bf]">Custom Glass Tanks</Link>
          <Link to="/about" className="transition-colors hover:text-[#2dd4bf]">Our Story</Link>
          <Link to="/contact" className="transition-colors hover:text-[#2dd4bf]">Visit &amp; Contact</Link>
        </nav>
      </div>

      <p className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
        {business.name} • {business.city}
      </p>
    </footer>
  )
}
