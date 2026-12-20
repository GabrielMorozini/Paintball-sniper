<template>
  <section id="como_chegar" class="secao">
    <div class="container">
      <h2 class="titulo-secao" v-reveal>Como chegar</h2>
      <p class="endereco" v-reveal>
        Estrada do Rocio, 19 – Fundos do Aeroporto, Guarapuava – PR
      </p>
      <div class="mapa" v-reveal>
        <iframe title="Mapa do Sniper Paintball"
          src="https://www.google.com/maps?q=Estrada+do+Rocio,+19,+Guarapuava,+PR&output=embed" loading="lazy"
          referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      </div>
    </div>
  </section>
</template>

<style src="../css/localizacao.css" scoped></style>