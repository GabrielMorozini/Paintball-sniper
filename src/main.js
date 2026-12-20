import { createApp } from 'vue'
import './css/global.css'
import App from './App.vue'

// --- DIAGNÓSTICO: mostra o erro na tela (apague depois) ---
function mostrarErro(titulo, erro) {
  const texto = (erro && (erro.stack || erro.message)) || String(erro)
  const pre = document.createElement('pre')
  pre.style.cssText =
    'position:fixed;inset:0;z-index:99999;margin:0;padding:1.5rem;overflow:auto;' +
    'background:#200;color:#ff8a8a;font:14px/1.5 monospace;white-space:pre-wrap'
  pre.textContent = `${titulo}\n\n${texto}`
  document.body.appendChild(pre)
}
window.addEventListener('error', (e) => mostrarErro('Erro de JavaScript', e.error || e.message))
window.addEventListener('unhandledrejection', (e) => mostrarErro('Promise rejeitada', e.reason))
// -----------------------------------------------------------

const app = createApp(App)

app.config.errorHandler = (err, _instancia, info) => mostrarErro(`Erro no Vue (${info})`, err)

// Diretiva v-reveal: anima o elemento quando ele entra na tela
app.directive('reveal', {
  mounted(el, binding) {
    el.classList.add('reveal')
    if (binding.value?.delay) el.style.transitionDelay = `${binding.value.delay}ms`
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visivel')
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
  },
})

app.mount('#app')