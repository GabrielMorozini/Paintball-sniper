# 🎯 Sniper Paintball Camp

Site institucional responsivo para o **Sniper Paintball Camp** (Guarapuava, PR), desenvolvido em **Vue 3** com **Vite**. Projeto somente frontend, com foco em organização de componentes, responsividade e acessibilidade.

> ⚠️ Projeto de demonstração/portfólio. Não é o site oficial do Sniper Paintball Camp.

![Prévia do site](./docs/preview.png)

## ✨ Funcionalidades

- Layout totalmente responsivo (mobile first, testado de 320px a desktop)
- Modo escuro (dark mode) com alternância no menu
- Menu de navegação com versão hambúrguer no mobile
- Seções: Cabeçalho, Sobre nós, História, Galeria, Vídeos, Contato, Localização e Rodapé
- Galeria de fotos com visualização ampliada
- Vídeos do YouTube incorporados
- Links diretos para telefone e WhatsApp
- Animações suaves, respeitando `prefers-reduced-motion`

## 🛠️ Tecnologias

- [Vue 3](https://vuejs.org/) (Composition API)
- [Vite](https://vitejs.dev/)
- HTML5 e CSS3 (Grid, Flexbox, `clamp()`, variáveis CSS)
- JavaScript (ES Modules)

## 📁 Estrutura do projeto

```
src/
├── assets/        # imagens, ícones e backgrounds
├── components/    # componentes Vue (Navbar, Header, Sobre, Galeria, Contato...)
├── css/           # um arquivo de estilo por componente
├── js/            # lógica reutilizável (composables) e dados
├── App.vue
└── main.js
```

Cada componente tem seu CSS em `src/css` (carregado com `<style src scoped>`) e sua lógica, quando existe, em `src/js`, mantendo o `.vue` enxuto.

## 🚀 Como rodar localmente

**Pré-requisitos:** [Node.js](https://nodejs.org/) 18 ou superior.

```bash
# clonar o repositório
git clone https://github.com/GabrielMorozini/NOME-DO-REPOSITORIO.git

# entrar na pasta
cd NOME-DO-REPOSITORIO

# instalar as dependências
npm install

# iniciar o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:5173`.

### Build de produção

```bash
npm run build     # gera a pasta dist/
npm run preview   # visualiza o build localmente
```

## 📱 Responsividade

O layout foi pensado para funcionar bem em qualquer tela:

- Tipografia e logo fluidos com `clamp()`
- Grid que se reorganiza em coluna única abaixo de 700px
- Áreas de toque de pelo menos 44px nos links de contato
- `hover` aplicado apenas em dispositivos que suportam (`@media (hover: hover)`)
- Altura do cabeçalho com `svh`, evitando cortes pela barra do navegador mobile

## 🔮 Melhorias futuras

- [ ] Formulário de reserva
- [ ] Otimização das imagens (WebP e lazy loading)
- [ ] Melhorias de acessibilidade (navegação por teclado, leitores de tela, auditoria com Lighthouse)

## 👤 Autor

**Gabriel Morozini**

- GitHub: [@GabrielMorozini](https://github.com/GabrielMorozini)

## 📄 Licença

Projeto desenvolvido para fins de estudo e portfólio. Imagens, logo e marca pertencem ao Sniper Paintball Camp.