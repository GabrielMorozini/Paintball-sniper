<script setup>
import { linhaDoTempo, numeros, regras } from '../js/historia-dados.js'

const fotos = import.meta.glob('../assets/background/historia.jpg', {
  eager: true,
  import: 'default',
})
const foto = Object.values(fotos)[0]
</script>

<template>
  <div class="historia">
    <div class="container">
      <h2 class="titulo-secao" v-reveal>História</h2>
      <p class="lead" v-reveal>
        Da marcação de árvores nas florestas americanas ao esporte que reúne milhões de pessoas:
        conheça como nasceu o paintball.
      </p>

      <h3 class="subtitulo" v-reveal>A história do paintball</h3>
      <ol class="linha">
        <li
          v-for="(item, i) in linhaDoTempo"
          :key="item.marca"
          v-reveal="{ delay: (i % 2) * 120 }"
          class="etapa"
        >
          <span class="marca">{{ item.marca }}</span>
          <h4>{{ item.titulo }}</h4>
          <p>{{ item.texto }}</p>
        </li>
      </ol>

      <h3 class="subtitulo" v-reveal>O paintball</h3>
      <div class="numeros">
        <div
          v-for="(n, i) in numeros"
          :key="n.valor"
          v-reveal="{ delay: i * 120 }"
          class="numero"
        >
          <strong>{{ n.valor }}</strong>
          <span>{{ n.rotulo }}</span>
        </div>
      </div>

      <div class="texto-esporte" v-reveal>
        <p>
          O paintball é um esporte em que duas equipes competem usando marcadores carregados com
          bolas que soltam tinta ao atingir o adversário.
        </p>
        <p>
          O objetivo, na forma mais popular do jogo, é apanhar a única bandeira que fica no centro
          do campo e levá-la até a base do adversário. Quanto mais adversários forem eliminados,
          mais fácil fica completar a missão.
        </p>
        <p>
          Entre os esportes de ação, é considerado um dos mais seguros, porque não há contato
          físico. O único risco real é a visão, por isso a máscara é obrigatória. Existe também o
          barrel plug, uma espécie de "rolha" colocada na ponta do cano enquanto o jogo não começa.
        </p>
        <p>
          Quando você é atingido pela bolinha, a sensação é parecida com a de um beliscão, e depois
          de alguns segundos a dor passa.
        </p>
      </div>

      <h3 class="subtitulo" v-reveal>Regras de segurança</h3>
      <ol class="regras">
        <li v-for="(regra, i) in regras" :key="regra" v-reveal="{ delay: (i % 3) * 100 }">
          {{ regra }}
        </li>
      </ol>

      <aside class="chamada" v-reveal>
        <img v-if="foto" :src="foto" alt="Grupo de jogadores do Sniper Paintball Camp" loading="lazy" />
        <div class="chamada-texto">
          <h3>Paintball é adrenalina, emoção e muita diversão.</h3>
          <p>Pratique no Sniper Paintball e leve a sua turma para viver essa experiência.</p>
          <a href="#reservas">Reserve seu horário</a>
        </div>
      </aside>
    </div>
  </div>
</template>

<style src="../css/historia-conteudo.css" scoped></style>