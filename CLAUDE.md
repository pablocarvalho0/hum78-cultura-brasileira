# HUM-78 Cultura Brasileira: regras do projeto

Site único da disciplina HUM-78 Cultura Brasileira (ITA, 2026/2, profa. Zuleika Stefania Sabino
Roque), de Pablo Carvalho do Nascimento dos Santos (Engenharia de Computação, T27). A home é um hub
que leva, nesta ordem, à ficha de bem cultural (`/sala-de-musica`), à P2 (`/p2-curitiba`) e ao
portfólio do exame (`/portfolio`). Publicado em https://pablocarvalho0.github.io/hum78-cultura-brasileira/.

## Regras de conteúdo (não quebrar)

- **Os trabalhos não se reescrevem.** Todo texto, foto, vídeo, legenda, autoria e fonte dos três
  artefatos originais é preservado. Não inventar fatos, datas, nomes nem reflexões. Só títulos de
  navegação podem ser reescritos.
- Portfólio em voz impessoal (dez/2026: sem "eu" nem "a professora pediu"); editado direto no JSON.
- A ficha e o portfólio vêm de `src/data/ficha.json` e `src/data/portfolio.json`, gerados por
  `scripts/extrai-fontes.py` a partir do HTML original em `source/` (fora do git). Corrigir conteúdo
  no artefato original e reextrair, não editar o JSON à mão.
- A P2 (`public/p2-curitiba/`) é o original com o texto intacto. Mudanças feitas: os links
  "← Voltar ao HUM-78" e "3 · Portfólio →", a chave do tema (`hum78-mode`), a transição de página,
  telas que cabem inteiras na janela (zoom automático, telas densas divididas em "continuação") e o
  seletor Antes/Depois na barra de baixo ("Depois" = identidade visual do site, `cwb-look2`). Também
  ganhou as tags de pré-visualização de link (`og:*`, `twitter:card`) no `<head>`.
- A ficha é em dupla com Gustavo Mônaco: manter a autoria dos dois.
- Rodapé de todas as páginas: autoria e uso de IA declarado, copiados do portfólio (`site.json`).
- **Grafismos só originais** (`Grafismo.astro`, `FundoLosangos.astro`). Nunca copiar grafismo de
  povo específico (Kusiwa wajãpi, Kene huni kuin, marajoara etc.): é patrimônio desses povos, e o
  Kusiwa é registrado pelo IPHAN. A nota fica em Portfólio → Fontes e IA.

## Arquitetura (mesmo molde do site do RondonITA)

- Astro (estático) + React só em ilhas com interação (`ThemeToggle.tsx`) + TypeScript strict +
  Tailwind CSS v4 + shadcn/ui (`src/components/ui`) + Motion + Lucide + Fontsource
  (Fraunces na display, Source Sans 3 no texto). Sem Google Fonts no site Astro.
- `src/data/site.json` (validado por `src/data/schema.ts`) → `src/components/sections` →
  `src/pages`. Tokens só em `src/styles/theme.css` (urucum, jenipapo, argila, palha; contraste AA
  anotado no topo do arquivo).
- `base` = `/hum78-cultura-brasileira/` (ou `BASE_PATH`). Links internos com `withBase()`.
- Abas com roteamento por hash na ficha (`#s1`..`#s4`, ou o campo `#f-...`) e no portfólio
  (`#inicio`, `#conceito`, `#procedimento`, `#atitude`, `#fontes`). Sem JS, tudo aparece.

## Regras de interface

- Mobile first: 360px sem rolagem horizontal, toques ≥ 44px, vídeos com `playsinline`.
- Tema: abre SEMPRE no claro, sem seguir o sistema. Escuro só pelo botão (ícone + "Escuro"/"Claro"),
  salvo em `localStorage["hum78-mode"]` (vale também na P2).
- Navegação: a home tem "Trabalho final", introdução curta, os 3 trabalhos, a metodologia (6 passos) e
  "o que é autoral e onde entrou a IA" (conteúdo em `site.json`).
- **Padrão de navegação (dez/2026, WCAG 3.2.3):** o MESMO topo em todas as páginas, inclusive a P2
  (cópia em HTML/CSS de `Cabecalho.astro`): "HUM-78 Início" à esquerda, 1 · 2 · 3 no meio com o
  atual marcado, tema à direita; preso no topo. Abas internas (ficha, portfólio) ficam presas logo
  abaixo (`top-16`), com a borda direita esmaecida quando rolam. Na P2, barra de baixo com
  ‹ › + "n / 24 · nome da tela" (sem bolinhas) e uma tela final "Continuar".
- Grafismos: depois do desenho animado, o tracejado é limpo (com `non-scaling-stroke`, sobrava um
  corte antes da borda em telas largas/zoom). No fim de cada trabalho,
  `Proximo.astro` leva ao seguinte ou ao início. Troca de página com `@view-transition`.
- Vídeos < 50 MB cada (o deploy falha se passar). Se precisar: `ffmpeg -i in.mp4 -c:v libx264
-preset veryfast -crf 26 -vf scale=-2:720 -c:a aac -movflags +faststart out.mp4`.
- Pré-visualização de link: `public/og.png` (1200×630), apontada por `og:image` no `Base.astro` e
  no `<head>` da P2. Para refazer: `node scripts/og/gera-og.mjs` (edite `scripts/og/og.html`).
- Imagens da ficha via Astro Image (`src/assets/ficha`), sempre com o alt original.
- Animações (entrada dos cartões, grafismos que se desenham) desligadas com prefers-reduced-motion.

## Fluxo

- Push na `main` → `.github/workflows/deploy.yml` → Pages (fonte: GitHub Actions).
- Antes de publicar: `npm run lint && npm run format:check && npm run check && npm run build`.
