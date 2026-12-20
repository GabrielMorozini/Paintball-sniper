import { ref, onMounted, onBeforeUnmount } from 'vue'

export function useVisivel(rootMargin = '400px 0px') {
  const alvo = ref(null)
  const visivel = ref(false)
  let observer

  onMounted(() => {
    // Navegador sem suporte: carrega direto
    if (!('IntersectionObserver' in window)) {
      visivel.value = true
      return
    }
    observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          visivel.value = true
          observer.disconnect()
        }
      },
      { rootMargin },
    )
    observer.observe(alvo.value)
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { alvo, visivel }
}