import { useEffect, useState } from 'react'
import { LogOut } from 'lucide-react'
import { supabase } from '../../lib/supabase.js'
import PhotosTab from './PhotosTab.jsx'
import ProductsTab from './ProductsTab.jsx'
import SettingsTab from './SettingsTab.jsx'

const tabs = [
  { id: 'photos', label: 'Photos', Cmp: PhotosTab },
  { id: 'products', label: 'Products & stock', Cmp: ProductsTab },
  { id: 'details', label: 'Shop details', Cmp: SettingsTab },
]

function Setup() {
  return (
    <section className="mx-auto max-w-2xl px-4 pb-16 pt-28">
      <h1 className="text-3xl font-extrabold text-white">Owner area not connected yet</h1>
      <p className="mt-3 text-slate-300">Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to your environment variables, then restart. Steps are in README.md.</p>
    </section>
  )
}

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError('Email or password is wrong. Try again.')
    setBusy(false)
  }
  const field = 'w-full rounded-2xl border border-white/20 bg-transparent px-4 py-3 text-white placeholder:text-slate-400 focus:border-[#2dd4bf] focus:outline-none'

  return (
    <section className="mx-auto max-w-sm px-4 pb-16 pt-28">
      <h1 className="text-3xl font-extrabold text-white">Owner login</h1>
      <form onSubmit={submit} className="mt-6 space-y-4 rounded-3xl border border-white/15 bg-[#06181f]/85 p-6 backdrop-blur-md">
        <div>
          <label htmlFor="email" className="mb-1 block text-xs font-semibold text-slate-300">Email</label>
          <input id="email" type="email" required autoComplete="username" className={field} value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label htmlFor="pw" className="mb-1 block text-xs font-semibold text-slate-300">Password</label>
          <input id="pw" type="password" required autoComplete="current-password" className={field} value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p role="alert" className="text-sm font-semibold text-rose-400">{error}</p>}
        <button className="btn btn-primary w-full" disabled={busy}>{busy ? 'Signing in...' : 'Sign in'}</button>
      </form>
    </section>
  )
}

export default function Admin() {
  const [session, setSession] = useState(undefined)
  const [isAdmin, setIsAdmin] = useState(undefined)
  const [tab, setTab] = useState('photos')

  useEffect(() => {
    document.title = 'Owner area | Konica Square'
    const meta = document.createElement('meta')
    meta.name = 'robots'; meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!supabase || !session?.user?.email) {
      setIsAdmin(false)
      return
    }
    setIsAdmin(undefined)
    supabase
      .from('admins')
      .select('email')
      .ilike('email', session.user.email)
      .maybeSingle()
      .then(({ data }) => setIsAdmin(Boolean(data)))
  }, [session])

  if (!supabase) return <Setup />
  if (session === undefined || (session && isAdmin === undefined)) {
    return <p className="px-4 py-28 text-center">Loading...</p>
  }
  if (!session) return <Login />
  if (!isAdmin) {
    return (
      <section className="mx-auto max-w-md px-4 pb-16 pt-28 text-center">
        <h1 className="text-2xl font-extrabold text-white">Admin access only</h1>
        <p className="mt-2 text-sm text-slate-300">
          Your account is not in the shop&apos;s <code>admins</code> list. Sign in with an owner account to manage the shop.
        </p>
        <button onClick={() => supabase.auth.signOut()} className="btn btn-primary mt-6 !py-2.5 text-sm">Sign out</button>
      </section>
    )
  }

  const Active = tabs.find((t) => t.id === tab).Cmp
  return (
    <section className="mx-auto max-w-4xl px-4 pb-16 pt-28">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold text-white">Manage your website</h1>
        <button onClick={() => supabase.auth.signOut()} className="btn btn-dark !py-2 text-sm"><LogOut size={16} /> Sign out</button>
      </div>
      <div className="mb-6 flex flex-wrap gap-2" role="tablist">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${tab === t.id ? 'bg-[#2dd4bf] text-[#040d12] font-bold' : 'border border-white/15 bg-white/5 text-white hover:bg-white/10'}`}>
            {t.label}
          </button>
        ))}
      </div>
      <Active />
    </section>
  )
}
