import type { AppConfigResponse, CartaConfig, HiddenProductParts } from "~/types/AppConfig"
import { emptyCartaTakeaway, readCartaTakeaway } from "~/utils/takeaway"

const idList = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter(id => typeof id === 'string' || typeof id === 'number').map(String) : []

// Rubros ocultos por defecto (sin `hidden_categories` en el config): 25 PRINCIPALES, 29 SERVICIOS SUITES.
const DEFAULT_HIDDEN_CATEGORIES = ['25', '29']

// Lo editado desde el admin (editor de la carta digital): títulos, banners y rubros ocultos, y el bloque Take away.
export const fetchCartaConfig = async (): Promise<CartaConfig> => {
  const config = useRuntimeConfig()
  const response: AppConfigResponse =
    await $fetch(`${config.public.OUR_EH_INTERNAL_BASE_URL}/api/app-config/carta_digital`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    })

  const values = response.config ?? {}
  const categories = values.hidden_categories
  return {
    hidden: {
      titles: idList(values.hidden_product_titles),
      banners: idList(values.hidden_product_banners),
      categories: Array.isArray(categories) ? idList(categories) : [...DEFAULT_HIDDEN_CATEGORIES],
    },
    takeaway: readCartaTakeaway(values),
  }
}

const defaultHiddenParts = (): HiddenProductParts => ({ titles: [], banners: [], categories: [...DEFAULT_HIDDEN_CATEGORIES] })

export const defaultCartaConfig = (): CartaConfig => ({ hidden: defaultHiddenParts(), takeaway: emptyCartaTakeaway() })
