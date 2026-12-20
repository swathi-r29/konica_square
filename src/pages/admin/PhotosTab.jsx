import { useEffect, useState } from 'react'
import { Trash2, Upload } from 'lucide-react'
import { supabase } from '../../lib/supabase.js'
import { compressImage } from '../../lib/image.js'

export default function PhotosTab() {
  const [rows, setRows] = useState([])
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')

  const load = async () => {
    const { data, error } = await supabase.from('gallery').select('*').order('id', { ascending: false })
    if (error) setMsg(error.message); else setRows(data)
  }
  useEffect(() => { load() }, [])

  const upload = async (e) => {
    const files = [...e.target.files]
    e.target.value = ''
    if (!files.length) return
    setBusy(true)
    try {
      for (const [i, file] of files.entries()) {
        setMsg(`Uploading photo ${i + 1} of ${files.length}...`)
        const blob = await compressImage(file)
        const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`
        const up = await supabase.storage.from('photos').upload(path, blob, { contentType: 'image/jpeg', cacheControl: '31536000' })
        if (up.error) throw up.error
        const { data } = supabase.storage.from('photos').getPublicUrl(path)
        const ins = await supabase.from('gallery').insert({ path, url: data.publicUrl, alt: '' })
        if (ins.error) throw ins.error
      }
      setMsg('Done. Your photos are live on the website.')
    } catch (err) {
      setMsg(`Upload failed: ${err.message}`)
    }
    setBusy(false)
    load()
  }

  const saveAlt = async (row, alt) => {
    if (alt === row.alt) return
    const { error } = await supabase.from('gallery').update({ alt }).eq('id', row.id)
    setMsg(error ? error.message : 'Description saved.')
    load()
  }

  const remove = async (row) => {
    if (!window.confirm('Delete this photo from the website?')) return
    await supabase.storage.from('photos').remove([row.path])
    const { error } = await supabase.from('gallery').delete().eq('id', row.id)
    setMsg(error ? error.message : 'Photo deleted.')
    load()
  }

  return (
    <div>
      <label className={`btn btn-primary cursor-pointer ${busy ? 'pointer-events-none opacity-60' : ''}`}>
        <Upload size={18} /> Add photos
        <input type="file" accept="image/*" multiple className="sr-only" onChange={upload} disabled={busy} />
      </label>
      <p className="mt-3 text-sm text-reef-700">Pick one or many photos from your phone or computer. They are resized automatically.</p>
      {msg && <p role="status" className="mt-3 text-sm font-semibold text-reef-900">{msg}</p>}

      {rows.length === 0 ? (
        <p className="mt-8 rounded-2xl bg-white p-6 text-reef-700">No photos yet. Tap "Add photos" to start.</p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {rows.map((r) => (
            <li key={r.id} className="overflow-hidden rounded-2xl bg-white">
              <img src={r.url} alt={r.alt || 'Uploaded photo'} className="aspect-[4/3] w-full object-cover" />
              <div className="flex items-center gap-2 p-3">
                <input aria-label="Photo description" defaultValue={r.alt} placeholder="Describe this photo"
                  onBlur={(e) => saveAlt(r, e.target.value.trim())}
                  className="min-w-0 flex-1 rounded-lg border border-reef-100 px-3 py-2 text-sm" />
                <button onClick={() => remove(r)} aria-label="Delete photo" className="rounded-lg p-2 text-red-700 hover:bg-red-50"><Trash2 size={18} /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
