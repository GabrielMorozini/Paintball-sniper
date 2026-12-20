import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const modulos = import.meta.glob('../assets/galery/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})

export function useGaleria() {
  const fotos = Object.values(modulos)

  const indice = ref(null)
  const atual = computed(() => (indice.value === null ? null : fotos[indice.value]))

  const fechar = () => (indice.value = null)
  const proxima = () => (indice.value = (indice.value + 1) % fotos.length)
  const anterior = () => (indice.value = (indice.value - 1 + fotos.length) % fotos.length)

  function teclado(e) {
    if (indice.value === null) return
    if (e.key === 'Escape') fechar()
    if (e.key === 'ArrowRight') proxima()
    if (e.key === 'ArrowLeft') anterior()
  }

  onMounted(() => window.addEventListener('keydown', teclado))
  onBeforeUnmount(() => window.removeEventListener('keydown', teclado))

  return { fotos, indice, atual, fechar, proxima, anterior }
}