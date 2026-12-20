<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  id: { type: String, required: true },
  titulo: { type: String, required: true },
  canal: { type: String, default: '' },
})

const tocando = ref(false)
const capa = computed(() => `https://i.ytimg.com/vi/${props.id}/hqdefault.jpg`)
const embed = computed(
  () => `https://www.youtube-nocookie.com/embed/${props.id}?autoplay=1&rel=0`,
)
</script>

<template>
  <div class="player">
    <iframe
      v-if="tocando"
      :src="embed"
      :title="titulo"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
    ></iframe>

    <button
      v-else
      type="button"
      class="capa"
      :aria-label="`Reproduzir vídeo: ${titulo}`"
      @click="tocando = true"
    >
      <img :src="capa" alt="" loading="lazy" />
      <span class="legenda">
        <strong>{{ titulo }}</strong>
        <small v-if="canal">{{ canal }}</small>
      </span>
      <span class="play" aria-hidden="true">
        <svg viewBox="0 0 68 48">
          <path
            d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3S12.8.3 7.5 1.7a8.5 8.5 0 0 0-6 6C0 13 0 24 0 24s0 11 1.5 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C68 35 68 24 68 24s0-11-1.5-16.3z"
            fill="#f00"
          />
          <path d="M45 24 27 14v20" fill="#fff" />
        </svg>
      </span>
    </button>
  </div>
</template>

<style src="../css/video-youtube.css" scoped></style>