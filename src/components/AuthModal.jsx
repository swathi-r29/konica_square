import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X, ShieldCheck, User } from 'lucide-react'
import { supabase } from '../lib/supabase.js'

export default function AuthModal({ open, initialMode = 'signin', onClose }) {
  const navigate = useNavigate()
  const [role, setRole] = useState('customer') // 'customer' | 'admin'
  const [mode, setMode] = useState(initialMode) // 'signin' | 'signup'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    setMode(initialMode)
    setError('')
    setNotice('')
  }, [initialMode, open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const isAdmin = role === 'admin'
  const effectiveMode = isAdmin ? 'signin' : mode

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setNotice('')

    if (!supabase) {
      setError('Authentication is not connected yet. Check your .env Supabase keys.')
      return
    }

    setBusy(true)
    if (effectiveMode === 'signup') {
      const { data, error: signUpErr } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name.trim(),
            role: 'customer',
          },
        },
      })
      setBusy(false)
      if (signUpErr) {
        setError(signUpErr.message)
        return
      }
      if (data?.session) {
        onClose()
      } else {
        setNotice('Account created! Check your email to confirm your account before signing in.')
      }
      return
    }

    const { error: signInErr } = await supabase.auth.signInWithPassword({ email, password })
    setBusy(false)
    if (signInErr) {
      setError('Invalid email or password. Please try again.')
      return
    }

    onClose()
    if (isAdmin) {
      navigate('/admin')
    }
  }

  const inputClass =
    'w-full rounded-2xl border border-white/20 bg-transparent px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#2dd4bf] focus:outline-none'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sign in"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl border border-white/15 bg-black/65 p-6 text-white shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-transparent text-slate-300 transition hover:border-white/30 hover:text-white"
        >
          <X size={18} />
        </button>

        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2dd4bf]">
          Konica Square Account
        </p>
        <h2 className="mt-1 font-display text-2xl font-extrabold text-white">
          {isAdmin
            ? 'Admin Sign In'
            : effectiveMode === 'signup'
              ? 'Create Customer Account'
              : 'Customer Sign In'}
        </h2>

        {/* Role Switcher: Customer vs Admin */}
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl border border-white/15 bg-transparent p-1">
          <button
            type="button"
            onClick={() => {
              setRole('customer')
              setError('')
              setNotice('')
            }}
            className={`inline-flex items-center justify-center gap-2 rounded-xl py-2 text-xs font-bold transition ${
              role === 'customer'
                ? 'bg-[#2dd4bf] text-[#040d12]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <User size={14} /> Customer
          </button>
          <button
            type="button"
            onClick={() => {
              setRole('admin')
              setMode('signin')
              setError('')
              setNotice('')
            }}
            className={`inline-flex items-center justify-center gap-2 rounded-xl py-2 text-xs font-bold transition ${
              role === 'admin'
                ? 'bg-[#2dd4bf] text-[#040d12]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <ShieldCheck size={14} /> Admin
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {effectiveMode === 'signup' && (
            <div>
              <label htmlFor="auth-name" className="mb-1.5 block text-xs font-semibold text-slate-300">
                Full name
              </label>
              <input
                id="auth-name"
                type="text"
                required
                placeholder="Your name"
                className={inputClass}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="mb-1.5 block text-xs font-semibold text-slate-300">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              required
              autoComplete="username"
              placeholder="you@example.com"
              className={inputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="auth-pw" className="mb-1.5 block text-xs font-semibold text-slate-300">
              Password
            </label>
            <input
              id="auth-pw"
              type="password"
              required
              minLength={6}
              autoComplete={effectiveMode === 'signup' ? 'new-password' : 'current-password'}
              placeholder="••••••••"
              className={inputClass}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <p role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-300">
              {error}
            </p>
          )}

          {notice && (
            <p role="status" className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-300">
              {notice}
            </p>
          )}

          <button type="submit" disabled={busy} className="btn btn-primary w-full">
            {busy
              ? 'Please wait...'
              : effectiveMode === 'signup'
                ? 'Create Account'
                : isAdmin
                  ? 'Sign in to Admin'
                  : 'Sign in'}
          </button>
        </form>

        {/* Route new users to Sign up from inside the Sign in container */}
        {!isAdmin && (
          <p className="mt-5 text-center text-xs text-slate-300">
            {mode === 'signin' ? (
              <>
                New user?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup')
                    setError('')
                    setNotice('')
                  }}
                  className="font-bold text-[#2dd4bf] hover:underline"
                >
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin')
                    setError('')
                    setNotice('')
                  }}
                  className="font-bold text-[#2dd4bf] hover:underline"
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        )}
      </div>
    </div>
  )
}
