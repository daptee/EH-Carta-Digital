<script setup lang="ts">
import type { CartaTakeawayGlyph } from '~/types/AppConfig'

// Un ícono del bloque Take away (`takeawayLook`): de la fuente, o la imagen subida desde el admin (teñida o con sus
// colores). El tamaño lo da la clase del que lo usa (`text-[66px]`): la imagen ocupa 1em, igual que el ícono de la
// fuente. Copia en `EH-Admin2.0/app/components/carta/TakeawayIcon.vue`.
defineProps<{ glyph: CartaTakeawayGlyph }>()
</script>

<template>
  <span v-if="glyph.kind === 'font'" class="ms" :style="glyph.style">{{ glyph.name }}</span>
  <span v-else-if="glyph.kind === 'mask'" class="inline-block h-[1em] w-[1em]" :style="glyph.style" />
  <img v-else :src="glyph.src" class="inline-block h-[1em] w-[1em] object-contain" alt="" />
</template>
