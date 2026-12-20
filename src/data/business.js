// Details below come from the shop's public Justdial listing. Confirm with the owner before launch.
export const business = {
  name: 'Konica Square Aquarium & Pets',
  short: 'Konica Square',
  city: 'Kovilpatti, Tamil Nadu',
  tagline: 'Healthy fish, well-set tanks and pet care you can trust.',
  since: 1992, // Justdial lists the shop as established in 1992
  phone: '079472 35717', // Justdial number; confirm it is the shop's own line
  whatsapp: '', // TODO: add as country code + number, e.g. '919XXXXXXXXX'. Leave empty to use call links instead.
  address: 'No. 143, Ettayapuram Road, Pasuvanthanai Road, near Sathyabama Mahal, Kovilpatti, Tamil Nadu 628501',
  hours: [{ days: 'Daily', time: '9:30 AM to 9:30 PM' }], // TODO: confirm Sunday and holiday hours
  mapsQuery: 'Konica Square Aquarium Ettayapuram Road Kovilpatti 628501',
}

export const telHref = `tel:${business.phone.replace(/\s/g, '')}`

// Returns a WhatsApp link when a number is set, otherwise a call link.
export const contactHref = (text = '') =>
  business.whatsapp ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}` : telHref
