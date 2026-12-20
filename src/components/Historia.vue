<script setup>
import { defineAsyncComponent } from 'vue'
import { useVisivel } from '../js/visivel.js'

const HistoriaConteudo = defineAsyncComponent(() => import('./HistoriaConteudo.vue'))

const { alvo, visivel } = useVisivel('500px 0px')
</script>

<template>
  <section id="historia" ref="alvo" class="secao historia-secao">
    <Suspense v-if="visivel">
      <HistoriaConteudo />
      <template #fallback>
        <div class="esqueleto" aria-busy="true"></div>
      </template>
    </Suspense>
    <div v-else class="esqueleto" aria-hidden="true"></div>
  </section>
</template>

<style src="../css/historia.css" scoped></style>