// Config de la carta cargado desde el admin (`GET /api/app-config/carta_digital`, OUR_EH_INTERNAL_BASE_URL,
// público). JSON libre: solo se leen estas claves (mantener en sync con `CARTA_HIDDEN_KEYS` y
// `MENU_HIDDEN_CATEGORIES_KEY` de EH-Admin2.0).
// `hidden_product_titles` / `hidden_product_banners`: IDs de artículos con varias variantes cuyo título
// (nombre con el ícono) o banner (foto) no se muestran.
// `hidden_categories`: IDs de rubros que no se muestran. Sin la clave, los de siempre (25 y 29).
// `takeaway`: el bloque "Take away" (ver `utils/takeaway.ts`).
export interface AppConfigResponse {
    config: Record<string, unknown>
}

export interface HiddenProductParts {
    titles: string[]
    banners: string[]
    categories: string[]
}

// Texto en cada idioma. `''` = el texto de siempre (`cafeInfo.takeaway*` del i18n).
export type CartaTexts = Record<'es' | 'en' | 'pt', string>

// Bloque "Take away" del rubro CAFETERIA (`<TakeawayBanner>`), editable desde el admin (clave `takeaway`).
// Vacío = lo que la carta mostraba siempre (`TAKEAWAY_DEFAULTS` en `utils/takeaway.ts`). Mismo tipo que
// `CartaTakeaway` de EH-Admin2.0.
export interface CartaTakeaway {
    visible: boolean
    icon: string
    /** Uploaded icon (small SVG/PNG/WebP data URL); wins over `icon`. Tinted with `accent` unless `iconImageColors`. */
    iconImage: string
    iconImageColors: boolean
    title: CartaTexts
    body: CartaTexts
    offerVisible: boolean
    offerIcon: string
    offerIconImage: string
    offerIconImageColors: boolean
    offer: CartaTexts
    accent: string
    backgroundFrom: string
    backgroundTo: string
}

export type CartaTakeawayText = 'title' | 'body' | 'offer'

/** How one icon of the block is drawn (`takeawayLook`): from the font, tinted image (mask) or image as is. */
export type CartaTakeawayGlyph =
    | { kind: 'font'; name: string; style: Record<string, string> }
    | { kind: 'mask'; style: Record<string, string> }
    | { kind: 'image'; src: string }

export interface CartaConfig {
    hidden: HiddenProductParts
    takeaway: CartaTakeaway
}
