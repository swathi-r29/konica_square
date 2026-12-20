import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-28 text-center">
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f5b041]">404</p>
      <h1 className="mt-2 font-display text-5xl font-extrabold text-white">Page not found</h1>
      <p className="mt-3 text-slate-300">That page does not exist. Head back to the shop.</p>
      <Link to="/" className="btn btn-primary mt-7">
        <ArrowLeft size={17} /> Go home
      </Link>
    </section>
  )
}
