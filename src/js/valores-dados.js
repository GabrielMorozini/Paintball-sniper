export const pacote = {
  nome: '100 bolinhas',
  preco: 40,
  detalhe: 'Pacote de jogo',
  destaque: true,
}

export const recarga = {
  nome: 'Recarga',
  preco: 25,
  detalhe: 'Mais bolinhas para continuar jogando',
  destaque: false,
}

export const incluso = ['Marcador', 'Máscara de proteção', 'Gandola', 'Colete']

export const nota = 'Valores sujeitos a atualizações.'

// 40 -> { reais: '40', centavos: '00' }
export function partesPreco(valor) {
  const [reais, centavos] = valor.toFixed(2).split('.')
  return { reais, centavos }
}