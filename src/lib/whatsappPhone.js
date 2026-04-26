/** +1 (689) 322-5402 — solo dígitos para https://wa.me/ */
export const WHATSAPP_DEFAULT_DIGITS = '16893225402'

export function getWhatsAppPhoneDigits() {
  const raw = import.meta.env.VITE_WHATSAPP_PHONE
  const cleaned =
    typeof raw === 'string' && raw.trim() !== '' ? raw.replace(/\D/g, '') : ''
  return cleaned || WHATSAPP_DEFAULT_DIGITS
}

export function getWhatsAppHref() {
  return `https://wa.me/${getWhatsAppPhoneDigits()}`
}

/** Abre WhatsApp con texto prellenado (UTF-8). */
export function getWhatsAppHrefWithText(message) {
  const q = typeof message === 'string' ? encodeURIComponent(message) : ''
  return q ? `${getWhatsAppHref()}?text=${q}` : getWhatsAppHref()
}
