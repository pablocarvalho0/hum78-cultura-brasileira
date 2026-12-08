# HUM-78 · Cultura Brasileira

Site dos trabalhos de **HUM-78 Cultura Brasileira** (ITA, 2º semestre de 2026, profa. Zuleika
Stefania Sabino Roque), por **Pablo Carvalho do Nascimento dos Santos**, Engenharia de Computação, T27.

**No ar:** https://pablocarvalho0.github.io/hum78-cultura-brasileira/

| rota               | trabalho                                                                   | formato                   |
| ------------------ | -------------------------------------------------------------------------- | ------------------------- |
| `/`                | hub: a disciplina, os três trabalhos e o percurso do semestre              |                           |
| `/sala-de-musica/` | Ficha de bem cultural (Lugares): Sala de Piano e Sala de Música do DepCult | dupla, com Gustavo Mônaco |
| `/p2-curitiba/`    | P2: Inventário Participativo de Curitiba (apresentação original)           | individual                |
| `/portfolio/`      | Exame: portfólio do aprendizado                                            | individual                |

## Rodar localmente

```bash
npm ci
npm run dev        # http://localhost:4321/hum78-cultura-brasileira/
npm run build && npm run preview
```

Checagens: `npm run lint && npm run format:check && npm run check`.

## Como está feito

Astro + React (só no botão de tema) + TypeScript + Tailwind CSS v4 + shadcn/ui + Motion + Lucide +
Fontsource, no mesmo molde do site do RondonITA. Conteúdo variável em `src/data/site.json`; tokens
em `src/styles/theme.css`. A ficha e o portfólio são extraídos verbatim dos originais por
`scripts/extrai-fontes.py`. Detalhes e regras em [`CLAUDE.md`](CLAUDE.md).

Deploy: GitHub Actions publica no Pages a cada push na `main`.

## Identidade visual

Paleta das tintas naturais (urucum, jenipapo, argila, palha) e grafismos geométricos **originais**
(linhas de rio em zigue-zague, losangos encadeados, faixas trançadas). Nenhum grafismo de povo
indígena específico foi copiado: ver a nota em Portfólio → Fontes e IA.

## Uso de IA

Feito com apoio do Claude (Anthropic), como declarado no portfólio.
