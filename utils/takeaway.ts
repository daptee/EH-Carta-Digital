import type { CartaTakeaway, CartaTakeawayGlyph, CartaTakeawayText, CartaTexts } from '~/types/AppConfig'
import type { Locale } from '~/store/appStore'

// Bloque "Take away" de la carta (rubro CAFETERIA), editable desde el admin: config `takeaway` de
// `/api/app-config/carta_digital`, con solo lo que se cambió:
//   { hidden?: true, icon?, icon_image?, icon_image_colors?: true, title?: { es?, en?, pt? }, body?,
//     offer_hidden?: true, offer_icon?, offer_icon_image?, offer_icon_image_colors?: true, offer?,
//     accent?, background_from?, background_to? }
// `*_image` = ícono subido (data URL de una imagen chica); si está, gana sobre el de Material Symbols.
// Lo que falta = lo de siempre. Copia de `EH-Admin2.0/app/utils/cartaTakeaway.ts` (lectura y estilo): mantenerlas iguales.

type AppConfigValue = Record<string, unknown>
type CartaLocale = Locale

export const CARTA_TAKEAWAY_KEY = 'takeaway'

// Lo que muestra la carta sin nada cargado (los textos son `cafeInfo.takeaway*` de su i18n).
export const CARTA_TAKEAWAY_DEFAULTS = {
  icon: 'takeout_dining',
  offerIcon: 'sell',
  accent: '#c6a667',
  backgroundFrom: '#241b12',
  backgroundTo: '#14100b',
}

export const CARTA_TAKEAWAY_TEXT_KEYS = {
  title: 'cafeInfo.takeawayTitle',
  body: 'cafeInfo.takeawayBody',
  offer: 'cafeInfo.takeawayOffer',
} as const satisfies Record<CartaTakeawayText, string>

const HEX = /^#[0-9a-f]{6}$/i
const ICON = /^[a-z0-9_]+$/
// Ícono subido: data URL en base64 de un SVG, PNG o WebP. El largo máximo cubre los 10 KB que deja subir el admin.
const ICON_IMAGE = /^data:image\/(?:svg\+xml|png|webp);base64,[A-Za-z0-9+/]+=*$/
const ICON_IMAGE_MAX_LENGTH = 16000

const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value)

const text = (value: unknown): string => (typeof value === 'string' ? value.trim() : '')
const hex = (value: unknown): string => (HEX.test(text(value)) ? text(value).toLowerCase() : '')
const icon = (value: unknown): string => (ICON.test(text(value)) ? text(value) : '')
const iconImage = (value: unknown): string => {
  const url = text(value)
  return url.length <= ICON_IMAGE_MAX_LENGTH && ICON_IMAGE.test(url) ? url : ''
}

const texts = (value: unknown): CartaTexts => {
  const record = isRecord(value) ? value : {}
  return { es: text(record.es), en: text(record.en), pt: text(record.pt) }
}

export const emptyCartaTakeaway = (): CartaTakeaway => readCartaTakeaway({})

export const readCartaTakeaway = (config: AppConfigValue): CartaTakeaway => {
  const value = isRecord(config[CARTA_TAKEAWAY_KEY]) ? config[CARTA_TAKEAWAY_KEY] as Record<string, unknown> : {}
  return {
    visible: value.hidden !== true,
    icon: icon(value.icon),
    iconImage: iconImage(value.icon_image),
    iconImageColors: value.icon_image_colors === true,
    title: texts(value.title),
    body: texts(value.body),
    offerVisible: value.offer_hidden !== true,
    offerIcon: icon(value.offer_icon),
    offerIconImage: iconImage(value.offer_icon_image),
    offerIconImageColors: value.offer_icon_image_colors === true,
    offer: texts(value.offer),
    accent: hex(value.accent),
    backgroundFrom: hex(value.background_from),
    backgroundTo: hex(value.background_to),
  }
}

// Texto del bloque en `language`: el cargado, o el de la carta (`fallback` = su `t(key)`).
export const takeawayText = (takeaway: CartaTakeaway, field: CartaTakeawayText, language: CartaLocale, fallback: string): string =>
  takeaway[field][language] || fallback

const rgba = (color: string, alpha: number): string => {
  const n = Number.parseInt(color.slice(1), 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`
}

// Un ícono: la imagen subida (teñida con `accent` por máscara, o con sus colores) o el de la fuente.
export const takeawayGlyph = (name: string, image: string, imageColors: boolean, accent: string): CartaTakeawayGlyph => {
  if (!image) return { kind: 'font', name, style: { color: accent } }
  if (imageColors) return { kind: 'image', src: image }
  const mask = `url("${image}") center / contain no-repeat`
  return { kind: 'mask', style: { backgroundColor: accent, mask, WebkitMask: mask } }
}

// Íconos y colores resueltos, con los estilos del bloque (mismas opacidades que las clases que tenía:
// `border-gold/32`, `bg-gold/14`, `border-gold/40`).
export const takeawayLook = (takeaway: CartaTakeaway) => {
  const accent = takeaway.accent || CARTA_TAKEAWAY_DEFAULTS.accent
  const from = takeaway.backgroundFrom || CARTA_TAKEAWAY_DEFAULTS.backgroundFrom
  const to = takeaway.backgroundTo || CARTA_TAKEAWAY_DEFAULTS.backgroundTo
  return {
    icon: takeawayGlyph(takeaway.icon || CARTA_TAKEAWAY_DEFAULTS.icon, takeaway.iconImage, takeaway.iconImageColors, accent),
    offerIcon: takeawayGlyph(takeaway.offerIcon || CARTA_TAKEAWAY_DEFAULTS.offerIcon, takeaway.offerIconImage, takeaway.offerIconImageColors, accent),
    box: { borderColor: rgba(accent, 0.32), background: `linear-gradient(150deg, ${from}, ${to})` },
    pill: { borderColor: rgba(accent, 0.4), backgroundColor: rgba(accent, 0.14) },
  }
}
