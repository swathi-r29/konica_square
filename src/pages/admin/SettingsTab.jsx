import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase.js'
import { useBusiness, hoursToText } from '../../lib/BusinessContext.jsx'

const field = 'w-full rounded-xl border border-reef-100 bg-white px-4 py-3'

export default function SettingsTab() {
  const { business, refresh } = useBusiness()
  const [form, setForm] = useState(null)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    setForm({ phone: business.phone, whatsapp: business.whatsapp, address: business.address, hours: hoursToText(business.hours) })
    // load once from the current values
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!form) return null
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const save = async (e) => {
    e.preventDefault()
    const { error } = await supabase.from('settings').upsert({ id: 1, ...form, whatsapp: form.whatsapp.replace(/\D/g, ''), updated_at: new Date().toISOString() })
    if (error) { setMsg(error.message); return }
    await refresh()
    setMsg('Saved. The website now shows these details.')
  }

  return (
    <form onSubmit={save} className="max-w-xl space-y-4 rounded-2xl bg-white p-6">
      <div>
        <label htmlFor="s-phone" className="mb-1 block text-sm font-semibold">Phone number</label>
        <input id="s-phone" required className={field} value={form.phone} onChange={set('phone')} />
      </div>
      <div>
        <label htmlFor="s-wa" className="mb-1 block text-sm font-semibold">WhatsApp number</label>
        <input id="s-wa" className={field} value={form.whatsapp} onChange={set('whatsapp')} placeholder="919XXXXXXXXX" />
        <p className="mt-1 text-xs text-reef-700">Country code first, no plus sign. Leave empty to show call buttons instead.</p>
      </div>
      <div>
        <label htmlFor="s-addr" className="mb-1 block text-sm font-semibold">Address</label>
        <textarea id="s-addr" rows={3} required className={field} value={form.address} onChange={set('address')} />
      </div>
      <div>
        <label htmlFor="s-hours" className="mb-1 block text-sm font-semibold">Opening hours</label>
        <textarea id="s-hours" rows={3} className={field} value={form.hours} onChange={set('hours')} />
        <p className="mt-1 text-xs text-reef-700">One line per row, like: Monday to Saturday | 9:30 AM to 9:30 PM</p>
      </div>
      <button className="btn btn-dark" type="submit">Save details</button>
      {msg && <p role="status" className="text-sm font-semibold text-reef-900">{msg}</p>}
    </form>
  )
}
