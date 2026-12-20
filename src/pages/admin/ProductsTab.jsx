import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { supabase } from '../../lib/supabase.js'
import { categories } from '../../data/products.js'
import Icon, { productIcons } from '../../components/Icon.jsx'

const blank = { name: '', category: 'Fish', note: '', icon: 'Fish', image_url: '', in_stock: true, featured: false }
const field = 'w-full rounded-xl border border-reef-100 bg-white px-3 py-2'

export default function ProductsTab() {
  const [rows, setRows] = useState([])
  const [form, setForm] = useState(null)
  const [msg, setMsg] = useState('')

  const load = async () => {
    const { data, error } = await supabase.from('products').select('*').order('id')
    if (error) setMsg(error.message); else setRows(data)
  }
  useEffect(() => { load() }, [])

  const patch = async (row, changes) => {
    setRows((rs) => rs.map((r) => (r.id === row.id ? { ...r, ...changes } : r)))
    const { error } = await supabase.from('products').update(changes).eq('id', row.id)
    if (error) { setMsg(error.message); load() }
  }

  const save = async (e) => {
    e.preventDefault()
    const { id, created_at, ...fields } = form
    const { error } = id
      ? await supabase.from('products').update(fields).eq('id', id)
      : await supabase.from('products').insert(fields)
    if (error) { setMsg(error.message); return }
    setForm(null); setMsg('Saved.'); load()
  }

  const remove = async (row) => {
    if (!window.confirm(`Delete "${row.name}"?`)) return
    const { error } = await supabase.from('products').delete().eq('id', row.id)
    setMsg(error ? error.message : 'Deleted.'); load()
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  return (
    <div>
      {!form && <button onClick={() => setForm(blank)} className="btn btn-primary"><Plus size={18} /> Add item</button>}
      {msg && <p role="status" className="mt-3 text-sm font-semibold text-reef-900">{msg}</p>}

      {form && (
        <form onSubmit={save} className="mt-4 grid gap-4 rounded-2xl bg-white p-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="p-name" className="mb-1 block text-sm font-semibold">Name</label>
            <input id="p-name" required className={field} value={form.name} onChange={set('name')} />
          </div>
          <div>
            <label htmlFor="p-cat" className="mb-1 block text-sm font-semibold">Category</label>
            <select id="p-cat" className={field} value={form.category} onChange={set('category')}>
              {categories.filter((c) => c !== 'All').map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="p-icon" className="mb-1 block text-sm font-semibold">Icon</label>
            <select id="p-icon" className={field} value={form.icon} onChange={set('icon')}>
              {productIcons.map((i) => <option key={i}>{i}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="p-note" className="mb-1 block text-sm font-semibold">Short description</label>
            <input id="p-note" className={field} value={form.note} onChange={set('note')} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="p-image" className="mb-1 block text-sm font-semibold">Image URL (optional)</label>
            <input id="p-image" placeholder="/photos/livestock/betta-halfmoon.jpg" className={field} value={form.image_url || ''} onChange={set('image_url')} />
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={form.in_stock} onChange={set('in_stock')} /> In stock</label>
          <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={form.featured} onChange={set('featured')} /> Show on home page</label>
          <div className="flex gap-2 sm:col-span-2">
            <button className="btn btn-dark" type="submit">Save item</button>
            <button className="btn" type="button" onClick={() => setForm(null)}>Cancel</button>
          </div>
        </form>
      )}

      <ul className="mt-6 space-y-2">
        {rows.map((r) => (
          <li key={r.id} className="flex flex-wrap items-center gap-3 rounded-2xl bg-white p-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-reef-50 text-reef-700"><Icon name={r.icon} size={20} /></span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-reef-900">{r.name}</p>
              <p className="text-xs text-reef-700">{r.category}</p>
            </div>
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input type="checkbox" checked={r.in_stock} onChange={(e) => patch(r, { in_stock: e.target.checked })} />
              {r.in_stock ? 'In stock' : 'Sold out'}
            </label>
            <button onClick={() => setForm(r)} aria-label={`Edit ${r.name}`} className="rounded-lg p-2 hover:bg-reef-100"><Pencil size={18} /></button>
            <button onClick={() => remove(r)} aria-label={`Delete ${r.name}`} className="rounded-lg p-2 text-red-700 hover:bg-red-50"><Trash2 size={18} /></button>
          </li>
        ))}
      </ul>
    </div>
  )
}
