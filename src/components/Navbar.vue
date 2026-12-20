<script setup>
import { useNavbar } from '../js/navbar.js'
import { useTema } from '../js/tema.js'

const { links, aberto, ativo } = useNavbar()
const { escuro, alternar } = useTema()
</script>

<template>
  <nav class="top-navbar" aria-label="Navegação principal">
    <a href="#inicio" class="home" aria-label="Início">
      <img src="../assets/icons/home.svg" alt="" />
    </a>

    <ul id="menu" :class="{ aberto }">
      <li v-for="l in links" :key="l.id">
        <a :href="`#${l.id}`" :class="{ ativo: ativo === l.id }" @click="aberto = false">
          {{ l.texto }}
        </a>
      </li>
    </ul>

    <div class="acoes">
      <button class="tema" type="button" :aria-pressed="escuro"
        :aria-label="escuro ? 'Ativar tema claro' : 'Ativar tema escuro'" @click="alternar">
        <svg v-if="escuro" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" />
        </svg>
        <svg v-else viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      </button>

      <button class="hamburguer" type="button" :aria-expanded="aberto" aria-controls="menu" aria-label="Abrir menu"
        @click="aberto = !aberto">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>
</template>

<style src="../css/navbar.css" scoped></style>