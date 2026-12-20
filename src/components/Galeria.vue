<script setup>
import { useGaleria } from '../js/galeria.js'

const { fotos, indice, atual, fechar, proxima, anterior } = useGaleria()
</script>

<template>
  <section id="fotos" class="secao">
    <div class="container">
      <h2 class="titulo-secao" v-reveal>Conheça um pouco da nossa estrutura</h2>

      <div class="grade">
        <button
          v-for="(foto, i) in fotos"
          :key="foto"
          v-reveal="{ delay: (i % 4) * 100 }"
          class="item"
          :aria-label="`Ampliar foto ${i + 1}`"
          @click="indice = i"
        >
          <img :src="foto" :alt="`Foto ${i + 1} da estrutura do campo`" loading="lazy" />
        </button>
      </div>
    </div>

    <div v-if="atual" class="lightbox" role="dialog" aria-modal="true" @click.self="fechar">
      <button class="nav esq" aria-label="Anterior" @click="anterior">‹</button>
      <img :src="atual" alt="Foto ampliada" />
      <button class="nav dir" aria-label="Próxima" @click="proxima">›</button>
      <button class="fechar" aria-label="Fechar" @click="fechar">×</button>
    </div>
  </section>
</template>

<style src="../css/galeria.css" scoped></style>