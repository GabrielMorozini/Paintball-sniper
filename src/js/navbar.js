import { ref, onMounted, onBeforeUnmount } from 'vue'

export function useNavbar() {
  const links = [
    { id: 'sobre', texto: 'Sobre nós' },
    { id: 'fotos', texto: 'Fotos' },
    { id: 'valores', texto: 'Valores' },
    { id: 'como_chegar', texto: 'Como Chegar' },
    { id: 'historia', texto: 'História' },
    { id: 'videos', texto: 'Vídeos' },
    { id: 'reservas', texto: 'Reservas' },
    { id: 'contato', texto: 'Contato' },
  ]

  const aberto = ref(false)
  const ativo = ref('')
  let observer

  onMounted(() => {
    observer = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => e.isIntersecting && (ativo.value = e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { links, aberto, ativo }
}