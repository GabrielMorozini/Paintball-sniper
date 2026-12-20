<script setup>
import { pacote, recarga, incluso, nota, partesPreco } from '../js/valores-dados.js'
import whatsIcon from '../assets/icons/whatsapp.svg'

const fotos = import.meta.glob('../assets/galery/{9,30}.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})
const foto = Object.values(fotos)[0]
const fundo = foto ? { '--foto': `url(${foto})` } : {}

const planos = [pacote, recarga].map((p) => ({ ...p, ...partesPreco(p.preco) }))

const mensagem = encodeURIComponent('Olá! Gostaria de reservar um horário no Sniper Paintball.')
</script>

<template>
  <section id="valores" class="secao valores" :style="fundo">
    <div class="container">
      <h2 class="titulo-secao valores-titulo" v-reveal>Valores</h2>
      <p class="valores-sub" v-reveal>
        Marcador, máscara, gandola e colete já estão inclusos nos valores.
      </p>

      <div class="planos" v-reveal>
        <article
          v-for="p in planos"
          :key="p.nome"
          class="plano"
          :class="{ destaque: p.destaque }"
        >
          <h3 class="plano-nome">{{ p.nome }}</h3>
          <p class="preco">
            <span class="moeda">R$</span>
            <span class="reais">{{ p.reais }}</span>
            <span class="centavos">,{{ p.centavos }}</span>
          </p>
          <p class="detalhe">{{ p.detalhe }}</p>
        </article>
      </div>

      <div class="incluso" v-reveal="{ delay: 100 }">
        <h3 class="incluso-titulo">Nestes valores está incluso</h3>
        <ul class="incluso-lista">
          <li v-for="item in incluso" :key="item">{{ item }}</li>
        </ul>
      </div>

      <div class="valores-rodape" v-reveal>
        <a
          class="reservar"
          :href="`https://wa.me/5542999440784?text=${mensagem}`"
          target="_blank"
          rel="noopener"
        >
          <img :src="whatsIcon" alt="" width="28" height="28" />
          Reservar meu horário
        </a>
        <p class="nota"><strong>OBS:</strong> {{ nota }}</p>
      </div>
    </div>
  </section>
</template>

<style src="../css/valores.css" scoped></style>