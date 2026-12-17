# Hits Games

Landing page responsiva e acessível do **Hits Games**, um serviço de assinatura de jogos com mais de 600 títulos (de indies a produções AAA) e 10 novos lançamentos mensais. O projeto foi desenvolvido como entrega do **Desafio React** da Pixel, seguindo fluxo de branches/PRs no Git e design tokens baseados no Figma.

## Links do Projeto

- **Repositório:** `https://github.com/kelmy0/hits-games`
- **Design no Figma:** `https://www.figma.com/design/zx7PWUoAFXVQPQrZly1IWE/hits-games?node-id=0-1&t=CEjM06vLZmFR5iMJ-1`
- **Deploy / Produção:** `https://hits-games-sable.vercel.app/`

## Tecnologias e Ferramentas

- **React** + **Vite**
- **TypeScript**
- **Tailwind CSS** (com design tokens via `@theme` e fonte `Inter Variable` via `@fontsource-variable/inter`)
- **Lucide React** (para ícones de interface)

## Por que TypeScript?

Mesmo que o desafio não exija TypeScript e a tipagem atue em tempo de desenvolvimento e compilação, a escolha foi feita por preferência pessoal, costume e organização do código. Trabalhar com tipos explícitos (interfaces de cards, planos, depoimentos, itens de navegação e redes sociais) traz mais previsibilidade e segurança durante refatorações, evitando erros silenciosos sem alterar o resultado final da build otimizada em comparação ao JavaScript.

## Decisões de Layout, Responsividade e Ajustes em Relação ao Figma

- **Escalamento fluido com interpolação linear (`clamp` + `vw`):** nas faixas responsivas, várias escalas tipográficas e espaciais usam `clamp(min, calc(base + slope), max)` calibrado entre `768px` e `1440px` para que o tamanho evolua de forma contínua em vez de travar bruscamente, mantendo limites mínimos legíveis e tetos controlados.
- **Espaçamentos proporcionais (`vw`) e breakpoints:** o layout unifica transições em `md:` e utiliza unidades em `vw` em espaçamentos, grids e elementos visuais (como o grid rotacionado e o brilho da seção Hero, o grid 3x3 de capas em `About`, os grids de `Benefits`, `Pricing` e `Testimonials`, e o `Footer`), evitando quebras entre mobile e desktop.
- **Diferenças sutis em relação ao Figma:**
  - **Tipografia e escala no navegador:** o tamanho real renderizado no navegador pode variar levemente em relação às medidas estáticas do Figma por conta do comportamento do `clamp()` em diferentes larguras de viewport e da renderização da fonte `Inter Variable`.
  - **Ajustes de contraste nas cores:** o Figma serve como referência visual, mas alguns tons de rosa/magenta e estados de link foram ajustados para garantir legibilidade e contraste adequados na tela real, mantendo a identidade visual da marca.

## Acessibilidade

Embora a acessibilidade não seja um requisito explícito do enunciado do desafio, ela foi tratada como parte central da implementação:

- **Contraste de cores:** ajuste de cores de botões de destaque (como o plano anual e o CTA final) e cuidados com cores de texto/links para evitar perda de contraste em hover, active e fundos escuros (aqui foi onde teve mais mudanças em relação ao Figma).
- **Estrutura semântica:** uso de landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`, `<section>`), hierarquia coerente de títulos (`<h1>`, `<h2>`, `<h3>`) e parágrafos (`<p>`) nos subtítulos.
- **Navegação por teclado e foco:** estilos globais de `:focus-visible`, fechamento do menu mobile com a tecla `Esc` e compensação de rolagem para âncoras (`scroll-padding-top`) para que o cabeçalho fixo não encubra o início das seções.
- **Leitores de tela:** atributos `aria-label`, `aria-expanded`, `aria-controls`, `role="dialog"`/`aria-modal="true"` no menu mobile, `aria-hidden="true"` em ícones decorativos e textos alternativos (`alt`) descritivos nas imagens.

## Como Executar o Projeto

### Pré-requisitos

- **Node.js** (versão 26 ou superior recomendada)
- **npm** (ou gerenciador de pacotes compatível)

### Instalação e desenvolvimento

```bash
# Clone o repositório
git clone https://github.com/kelmy0/hits-games.git

# Acesse a pasta do projeto
cd hits-games

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

### Build de produção e visualização

```bash
# Gera a build otimizada na pasta dist/
npm run build

# Pré-visualiza a build gerada localmente
npm run preview
```
