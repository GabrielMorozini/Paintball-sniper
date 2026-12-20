<script setup>
import logo from '../assets/icons/logo.png'
import phoneIcon from '../assets/icons/phone-icon.svg'
import whatsIcon from '../assets/icons/whatsapp.svg'

const ano = new Date().getFullYear()

const links = [
  { href: '#sobre', texto: 'Sobre nós' },
  { href: '#fotos', texto: 'Fotos' },
  { href: '#reservas', texto: 'Reservas' },
  { href: '#como_chegar', texto: 'Como chegar' },
]
</script>

<template>
  <footer class="rodape">
    <div class="rodape-grid">
      <div class="rodape-col rodape-marca" v-reveal>
        <img :src="logo" alt="Logo do Sniper Paintball Camp" class="rodape-logo" />
        <p>Adrenalina e diversão garantida. Venha viver o paintball com seus amigos em Guarapuava.</p>
      </div>

      <nav class="rodape-col" aria-label="Links do rodapé" v-reveal="{ delay: 100 }">
        <h3>Navegue</h3>
        <ul>
          <li v-for="l in links" :key="l.href">
            <a :href="l.href">{{ l.texto }}</a>
          </li>
        </ul>
      </nav>

      <div class="rodape-col" v-reveal="{ delay: 200 }">
        <h3>Contato</h3>
        <ul>
          <li>
            <a href="tel:+554236236408" class="rodape-item">
              <img :src="phoneIcon" alt="" width="28" height="28" />
              (42) 3623-6408
            </a>
          </li>
          <li>
            <a href="https://wa.me/5542999440784" target="_blank" rel="noopener" class="rodape-item">
              <img :src="whatsIcon" alt="" width="28" height="28" />
              (42) 9 9944-0784
            </a>
          </li>
        </ul>
      </div>

      <div class="rodape-col" v-reveal="{ delay: 300 }">
        <h3>Onde estamos</h3>
        <address>
          Estrada do Rocio, 19 – Sítio<br />
          Fundos do Aeroporto<br />
          CEP 85100-970 – Guarapuava – PR
        </address>
        <a class="rodape-mapa" href="https://www.google.com/maps?q=Estrada+do+Rocio,+19,+Guarapuava,+PR" target="_blank"
          rel="noopener">
          Abrir no Google Maps
        </a>
        <p class="rodape-horario">Atendemos todos os dias da semana.</p>
      </div>
    </div>

    <div class="rodape-base">
      <p>© {{ ano }} Sniper Paintball Camp. Todos os direitos reservados.</p>
      <a href="#inicio" class="topo" aria-label="Voltar ao topo">↑</a>
    </div>
  </footer>
</template>

<style src="../css/footer.css" scoped></style>