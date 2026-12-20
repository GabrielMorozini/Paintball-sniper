<script setup>
import logo from '../assets/icons/logo.png'
import phoneIcon from '../assets/icons/phone-icon.svg'
import whatsIcon from '../assets/icons/whatsapp.svg'
</script>

<template>
  <header id="inicio" class="cabecalho">
    <h2 class="slogan">Adrenalina e Diversão Garantida</h2>

    <img :src="logo" alt="Logo do Sniper Paintball Camp" class="logo" />

    <address class="contato">
      <a href="tel:+554236236408">
        <img :src="phoneIcon" alt="" width="40" height="40" />
        (42) 3623-6408
      </a>
      <a href="https://wa.me/5542999440784" target="_blank" rel="noopener">
        <img :src="whatsIcon" alt="" width="40" height="40" />
        (42) 9 9944-0784
      </a>
    </address>
  </header>
</template>

<style src="../css/header.css" scoped></style>