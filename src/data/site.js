// Datos del sitio. Lo que cambies aquí se actualiza en todas las páginas.
export const SITE = {
  followers: '130K',

  socials: [
    { id: 'instagram', label: 'Instagram', handle: '@bryanecom_', url: 'https://www.instagram.com/bryanecom_/' },
    { id: 'tiktok', label: 'TikTok', handle: '@brayandmg', url: 'https://www.tiktok.com/@brayandmg' },
    // TODO: reemplazar por el enlace del canal (ej. https://www.youtube.com/@tucanal) y su @
    { id: 'youtube', label: 'YouTube', handle: 'Ver canal', url: 'https://www.youtube.com/' },
  ],

  // Mientras estén vacíos, los botones de contacto abren el chat de Instagram.
  contact: {
    whatsapp: '', // solo números con código de país, ej. '584121234567'
    email: '',
  },

  instagramDM: 'https://ig.me/m/bryanecom_',
}

const { whatsapp, email } = SITE.contact

export const CHANNEL = whatsapp ? 'WhatsApp' : email ? 'correo' : 'Instagram'

// Instagram no acepta mensajes prellenados: en ese caso el formulario copia el texto.
export const CAN_PREFILL = Boolean(whatsapp || email)

export function contactUrl(message = '', subject = 'Contacto desde tu web') {
  if (whatsapp) return `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`
  if (email) return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
  return SITE.instagramDM
}
