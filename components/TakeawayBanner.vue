<script setup lang="ts">
import type { CartaTakeaway, CartaTakeawayText } from '~/types/AppConfig'
import { useAppStore } from '~/store/appStore'
import { CARTA_TAKEAWAY_TEXT_KEYS, takeawayLook, takeawayText } from '~/utils/takeaway'

// Bloque "Take away" de CafeLanding, editable desde el admin (config `takeaway`). Copia en
// `EH-Admin2.0/app/components/carta/TakeawayBanner.vue` (allá con los hooks del modo edición).
const props = defineProps<{ takeaway: CartaTakeaway }>()

const { t } = useTranslate()
const appStore = useAppStore()

const look = computed(() => takeawayLook(props.takeaway))
const text = (field: CartaTakeawayText) =>
  takeawayText(props.takeaway, field, appStore.language, t(CARTA_TAKEAWAY_TEXT_KEYS[field]))
</script>

<template>
  <div v-if="takeaway.visible" class="px-[48px] pt-[56px]">
    <div
      v-reveal
      class="flex items-center gap-[34px] overflow-hidden rounded-[28px] border px-[46px] py-[44px]"
      :style="look.box"
    >
      <TakeawayIcon :glyph="look.icon" class="flex-none text-[66px]" />
      <div class="flex-1">
        <div class="font-display text-[58px] leading-none font-medium text-cream">{{ text('title') }}</div>
        <div class="mt-[12px] font-body text-[28px] font-light text-[#cbc6ba]">{{ text('body') }}</div>
      </div>
      <div v-if="takeaway.offerVisible" class="flex flex-none items-center gap-[16px] rounded-full border px-[32px] py-[20px]" :style="look.pill">
        <TakeawayIcon :glyph="look.offerIcon" class="text-[32px]" />
        <span class="font-body text-[26px] font-normal text-cream">{{ text('offer') }}</span>
      </div>
    </div>
  </div>
</template>
