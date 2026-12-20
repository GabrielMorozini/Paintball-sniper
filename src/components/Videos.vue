<script setup>
import VideoYoutube from './VideoYoutube.vue'
import { videos, idValido } from '../js/videos-dados.js'

const lista = videos.filter((v) => idValido(v.id))
</script>

<template>
  <section id="videos" class="secao videos">
    <div class="container">
      <h2 class="titulo-secao" v-reveal>Vídeos</h2>

      <p v-if="!lista.length" class="vazio">Vídeos em breve.</p>

      <div v-else class="grade-videos">
        <div
          v-for="(video, i) in lista"
          :key="video.id"
          v-reveal="{ delay: (i % 2) * 120 }"
          class="item-video"
        >
          <VideoYoutube v-bind="video" />
        </div>
      </div>
    </div>
  </section>
</template>

<style src="../css/videos.css" scoped></style>