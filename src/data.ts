export const WHATSAPP_URL = 'https://wa.me/5551991855917'
export const WHATSAPP_DISPLAY = '+55 51 9185-5917'
export const INSTAGRAM_DRA = {
  handle: '@dentistarafaelafarias',
  url: 'https://www.instagram.com/dentistarafaelafarias/',
}
export const INSTAGRAM_CLINIC = {
  handle: '@riaodontologiaintegrada',
  url: 'https://www.instagram.com/riaodontologiaintegrada/',
}
export const ADDRESS_LINE_1 = 'Rua Itapeva, 90, Sala 301'
export const ADDRESS_LINE_2 = 'Passo da Areia, Porto Alegre — RS, 91350-080'
export const ADDRESS_FULL = `${ADDRESS_LINE_1}, ${ADDRESS_LINE_2}`
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Rua Itapeva, 90, Passo da Areia, Porto Alegre - RS, 91350-080')

export const IMG = (name: string) => `${import.meta.env.BASE_URL}images/${name}`

export const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#consultorio', label: 'Consultório' },
  { href: '#tratamentos', label: 'Tratamentos' },
  { href: '#atendimento', label: 'Atendimento' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#duvidas', label: 'Dúvidas' },
]
