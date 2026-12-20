import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, ArrowRight, User, LogOut } from 'lucide-react'
import BrandLogo from './BrandLogo.jsx'
import AuthModal from './AuthModal.jsx'
import { useBusiness } from '../lib/BusinessContext.jsx'
import { supabase } from '../lib/supabase.js'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Live Stock' },
  { to: '/shop?category=Tanks', label: 'Custom Tanks' },
  { to: '/shop?category=Pets', label: 'Birds & Pets' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Visit' },
]

export default function Navbar() {
  const { business, contactHref } = useBusiness()
  const [open, setOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState('signin')
  const [user, setUser] = useState(null)
  const hasWA = Boolean(business.whatsapp)

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null))
    const { data } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  const openAuth = (mode) => {
    setAuthMode(mode)
    setAuthOpen(true)
    setOpen(false)
  }

  const linkClass = ({ isActive }) =>
    `relative px-3 py-2 text-xs font-medium tracking-wide transition-colors duration-200 lg:text-sm ${
      isActive
        ? 'text-white font-semibold after:absolute after:inset-x-3 after:bottom-0.5 after:h-[2px] after:rounded-full after:bg-[#2dd4bf]'
        : 'text-white/70 hover:text-white'
    }`

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/15 text-white backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="flex items-center gap-2.5 font-display text-base font-extrabold tracking-tight text-[#f4f7f6] sm:text-lg">
            <BrandLogo size={32} className="shrink-0" />
            <span className="whitespace-nowrap">{business.short}</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {links.map((l) => (
              <NavLink key={l.label} to={l.to} end={l.to === '/'} className={linkClass}>
                <span className="whitespace-nowrap">{l.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Top-right corner actions: WhatsApp + Sign in / Sign up container */}
          <div className="hidden items-center gap-2 md:flex">
            <a
              href={contactHref('Hi, I would like to ask about Konica Square Aquarium & Pets.')}
              target={hasWA ? '_blank' : undefined}
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-sm transition hover:border-white/30 hover:bg-white/15"
            >
              <span>WhatsApp</span>
              <ArrowRight size={13} />
            </a>

            {user ? (
              <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#06181f]/90 p-1 backdrop-blur-md">
                {user.user_metadata?.role !== 'customer' ? (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#2dd4bf] transition hover:bg-white/10"
                  >
                    <User size={13} />
                    <span className="max-w-[110px] truncate">
                      {user.user_metadata?.full_name || user.email}
                    </span>
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-[#2dd4bf]">
                    <User size={13} />
                    <span className="max-w-[110px] truncate">
                      {user.user_metadata?.full_name || user.email}
                    </span>
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => supabase?.auth.signOut()}
                  aria-label="Sign out"
                  className="grid h-7 w-7 place-items-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  <LogOut size={13} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuth('signin')}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-sm transition hover:border-white/30 hover:bg-white/15"
              >
                <User size={13} />
                <span>Sign in</span>
              </button>
            )}
          </div>

          <button
            type="button"
            className="rounded-full p-2 text-white hover:bg-white/10 md:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <nav
            className="flex flex-col gap-1 border-t border-white/10 bg-[#040a0e]/95 px-4 pb-4 pt-2 backdrop-blur-xl md:hidden"
            aria-label="Mobile"
          >
            {links.map((l) => (
              <NavLink key={l.label} to={l.to} end={l.to === '/'} className={linkClass} onClick={() => setOpen(false)}>
                {l.label}
              </NavLink>
            ))}

            {user ? (
              <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-white/15 bg-[#06181f] px-4 py-2.5">
                <Link to="/admin" onClick={() => setOpen(false)} className="truncate text-xs font-semibold text-[#2dd4bf]">
                  {user.user_metadata?.full_name || user.email}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    supabase?.auth.signOut()
                    setOpen(false)
                  }}
                  className="text-xs font-semibold text-slate-300 hover:text-white"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuth('signin')}
                className="btn btn-ghost mt-3 !py-2.5 text-sm"
              >
                <User size={15} /> Sign in
              </button>
            )}
          </nav>
        )}
      </header>

      <AuthModal open={authOpen} initialMode={authMode} onClose={() => setAuthOpen(false)} />
    </>
  )
}
