/**
 * EDITABLE CONTACT DETAILS — ROCK N ROLL, RAJAHMUNDRY
 * Replace placeholder values below with verified studio details before final launch.
 */
export interface ContactDetails {
  studioName: string
  city: string
  state: string
  country: string
  phoneDisplay: string
  phoneHref: string
  whatsappNumberE164: string // Digits only with country code, e.g. '919876543210'
  whatsappPrefill: string
  addressLine1: string
  addressLine2: string
  googleMapsUrl: string
  instagramHandle: string
  instagramUrl: string
  youtubeLabel?: string
  youtubeUrl?: string
  timings: string
}

export const CONTACT_DETAILS: ContactDetails = {
  studioName: 'Rock N Roll',
  city: 'Rajahmundry',
  state: 'Andhra Pradesh',
  country: 'India',
  phoneDisplay: '+91 00000 00000',
  phoneHref: 'tel:+910000000000',
  whatsappNumberE164: '910000000000',
  whatsappPrefill:
    'Hello Rock N Roll Studio, I would like to enquire about dance and music training in Rajahmundry.',
  addressLine1: 'Rock N Roll Studio, Main Road',
  addressLine2: 'Rajahmundry, Andhra Pradesh, India',
  googleMapsUrl: 'https://maps.google.com/?q=Rajahmundry,Andhra+Pradesh,India',
  instagramHandle: '@rocknroll_rajahmundry',
  instagramUrl: 'https://instagram.com/',
  youtubeLabel: 'YouTube Showcase',
  youtubeUrl: 'https://youtube.com/',
  timings: 'Mon – Sat · Studio & Online Sessions',
}

export function buildWhatsAppUrl(details: ContactDetails = CONTACT_DETAILS): string {
  const digits = details.whatsappNumberE164.replace(/\D/g, '')
  const text = encodeURIComponent(details.whatsappPrefill)
  return `https://wa.me/${digits}?text=${text}`
}
