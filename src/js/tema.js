import { ref } from 'vue'

const CHAVE = 'tema'

// Estado compartilhado: todo componente que chamar useTema() vê o mesmo valor
const escuro = ref(false)
let iniciado = false

function lerSalvo() {
  try {
    return localStorage.getItem(CHAVE)
  } catch {
    return null
  }
}

function aplicar(valor) {
  document.documentElement.dataset.theme = valor ? 'dark' : 'light'
}

export function useTema() {
  if (!iniciado) {
    iniciado = true
    const sistema = window.matchMedia('(prefers-color-scheme: dark)')
    const salvo = lerSalvo()

    escuro.value = salvo ? salvo === 'dark' : sistema.matches
    aplicar(escuro.value)

    // Se a pessoa nunca escolheu, acompanha o sistema operacional
    sistema.addEventListener('change', (e) => {
      if (lerSalvo()) return
      escuro.value = e.matches
      aplicar(e.matches)
    })
  }

  function alternar() {
    escuro.value = !escuro.value
    aplicar(escuro.value)
    try {
      localStorage.setItem(CHAVE, escuro.value ? 'dark' : 'light')
    } catch {
      /* modo privado: só não salva */
    }
  }

  return { escuro, alternar }
}