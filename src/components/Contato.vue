<script setup>
import phoneIcon from '../assets/icons/phone-icon.svg'
import whatsIcon from '../assets/icons/whatsapp.svg'
</script>

<template>
  <section id="reservas" class="secao reservas">
    <div class="container">
      <h2 class="titulo-secao claro" v-reveal>Reserve seu horário</h2>
      <p class="sub" v-reveal>Atendemos todos os dias da semana.</p>

      <div class="botoes" id="contato">
        <a v-reveal href="https://wa.me/5542999440784" target="_blank" rel="noopener" class="botao whats">
          <img :src="whatsIcon" alt="" width="32" height="32" />
          Falar pelo WhatsApp
        </a>
        <a v-reveal="{ delay: 150 }" href="tel:+554236236408" class="botao tel">
          <img :src="phoneIcon" alt="" width="32" height="32" />
          (42) 3623-6408
        </a>
      </div>
    </div>
  </section>
</template>

<style src="../css/contato.css" scoped></style>