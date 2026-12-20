<script setup>
import Navbar from './components/Navbar.vue'
import Header from './components/Header.vue'
import Sobre from './components/Sobre.vue'
import Galeria from './components/Galeria.vue'
import Contato from './components/Contato.vue'
import Valores from './components/Valores.vue'
import Localizacao from './components/Localizacao.vue'
import Historia from './components/Historia.vue'
import Videos from './components/Videos.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <Navbar />
  <main>
    <Header />
    <Sobre />
    <Galeria />
    <Valores />
    <Localizacao />
    <Historia />
    <Videos />
    <Contato />
  </main>
  <Footer />
</template>