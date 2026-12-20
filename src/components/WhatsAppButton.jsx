import { MessageCircle, Phone, Fish } from 'lucide-react'
import { useBusiness } from '../lib/BusinessContext.jsx'

export default function WhatsAppButton() {
  const { business, contactHref } = useBusiness()
  const hasWA = Boolean(business.whatsapp)
  const Cmp = hasWA ? MessageCircle : Phone

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5">
      <a
        href={contactHref('Hi, I would like to ask about ')}
        target={hasWA ? '_blank' : undefined}
        rel="noreferrer"
        className="hidden items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md transition hover:border-white/30 hover:bg-black/60 sm:inline-flex"
      >
        <span className="grid h-5 w-5 place-items-center rounded-full bg-white/10 text-[#2dd4bf]">
          <Fish size={12} />
        </span>
        <span>Ask Konica</span>
      </a>
      <a
        href={contactHref('Hi, I would like to ask about ')}
        target={hasWA ? '_blank' : undefined}
        rel="noreferrer"
        aria-label={hasWA ? 'Chat on WhatsApp' : 'Call the shop'}
        className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-[#25D366]/90 text-white shadow-lg backdrop-blur-md transition-transform hover:scale-105"
      >
        <Cmp size={21} />
      </a>
    </div>
  )
}
