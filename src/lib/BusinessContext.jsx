import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { business as defaults } from '../data/business.js'
import { supabase } from './supabase.js'

const Ctx = createContext(null)

// One line per row: "Days | Time"
export const parseHours = (text = '') =>
  text.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
    const [days, ...time] = l.split('|')
    return { days: days.trim(), time: time.join('|').trim() }
  })
export const hoursToText = (hours) => hours.map((h) => `${h.days} | ${h.time}`).join('\n')

export function BusinessProvider({ children }) {
  const [row, setRow] = useState(null)

  const refresh = useCallback(async () => {
    if (!supabase) return
    const { data } = await supabase.from('settings').select('*').eq('id', 1).maybeSingle()
    setRow(data || null)
  }, [])
  useEffect(() => { refresh() }, [refresh])

  const value = useMemo(() => {
    const business = { ...defaults }
    if (row) {
      if (row.phone?.trim()) business.phone = row.phone.trim()
      if (row.address?.trim()) business.address = row.address.trim()
      if (row.whatsapp != null) business.whatsapp = row.whatsapp.replace(/\D/g, '')
      const hours = parseHours(row.hours || '')
      if (hours.length) business.hours = hours
    }
    const telHref = `tel:${business.phone.replace(/[^\d+]/g, '')}`
    const contactHref = (text = '') =>
      business.whatsapp ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}` : telHref
    return { business, telHref, contactHref, refresh }
  }, [row, refresh])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useBusiness = () => useContext(Ctx)
