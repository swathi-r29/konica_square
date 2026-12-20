import { useEffect, useState } from 'react'
import { supabase } from './supabase.js'
import { products as staticProducts } from '../data/products.js'
import { gallery as staticGallery } from '../data/gallery.js'

export function useProducts() {
  const [items, setItems] = useState(staticProducts)
  useEffect(() => {
    if (!supabase) return
    let live = true
    supabase.from('products').select('*').order('id').then(({ data, error }) => {
      if (live && !error && data?.length) setItems(data)
    })
    return () => { live = false }
  }, [])
  return items
}

export function useGallery() {
  const [items, setItems] = useState(supabase ? [] : staticGallery)
  useEffect(() => {
    if (!supabase) return
    let live = true
    supabase.from('gallery').select('*').order('id', { ascending: false }).then(({ data, error }) => {
      if (!live) return
      if (!error && data?.length) {
        setItems(data.map((r) => ({ src: r.url, alt: r.alt || 'Photo from Konica Square Aquarium & Pets' })))
      } else {
        setItems(staticGallery)
      }
    })
    return () => { live = false }
  }, [])
  return items
}
