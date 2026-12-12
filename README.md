# HUM-78 · Cultura Brasileira

Site dos trabalhos de **HUM-78 Cultura Brasileira** (ITA, 2º semestre de 2026, profa. Zuleika
Stefania Sabino Roque), por **Pablo Carvalho do Nascimento dos Santos**, Engenharia de Computação, T27.

**No ar:** https://pablocarvalho0.github.io/hum78-cultura-brasileira/

![Home do site: título HUM-78 Cultura Brasileira, faixa de grafismo em zigue-zague e os três trabalhos em cartões](docs/img/home.png)

| Ficha no celular                                                                                 | Portfólio no tema escuro                                                                                                               |
| ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| ![Ficha da Sala de Música aberta num celular, com o logo do DepCult](docs/img/ficha-celular.png) | ![Portfólio do exame no tema escuro, com as abas Resumo, Conceito, Procedimento, Atitude e Fontes e IA](docs/img/portfolio-escuro.png) |

| rota               | trabalho                                                                           | formato                   |
| ------------------ | ---------------------------------------------------------------------------------- | ------------------------- |
| `/`                | hub: os três trabalhos, como foram feitos e onde entrou a IA                       |                           |
| `/sala-de-musica/` | Ficha de bem cultural (Lugares): Sala de Piano e Sala de Música do DepCult         | dupla, com Gustavo Mônaco |
| `/p2-curitiba/`    | P2: Inventário Participativo de Curitiba (apresentação original, com Antes/Depois) | individual                |
| `/portfolio/`      | Exame: portfólio do aprendizado                                                    | individual                |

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

**Sobre o `scripts/extrai-fontes.py`:** ele lê o HTML original dos artefatos em `source/`, que fica
fora do git. **O build não precisa dele.** Os JSON gerados (`src/data/ficha.json` e
`src/data/portfolio.json`) já estão versionados, então `npm ci && npm run build` funciona num clone
limpo. O script só serve para reextrair a ficha se o original mudar. **Não rode no portfólio:** ele
foi passado para a voz impessoal direto no JSON, e reextrair desfaria isso.

Deploy: GitHub Actions publica no Pages a cada push na `main`.

## Decisões (por que está feito assim)

- **Os trabalhos não foram reescritos.** O texto da ficha e do portfólio foi extraído por script,
  tal como foi entregue, em vez de reescrito à mão para caber no site. Assim o site é uma nova
  apresentação de trabalhos já avaliados, não uma nova versão deles. A única edição foi passar o
  portfólio para a voz impessoal, sem mudar fatos nem reflexões.
- **A P2 mantém o texto original.** Ganhou só o que a apresentação precisava para morar no site:
  links de volta ao hub e para o portfólio, o tema compartilhado, telas que cabem inteiras na janela
  e um seletor **Antes/Depois** que alterna entre o visual original e a identidade do site.
- **A home mostra o método e a autoria.** Além dos três trabalhos, ela explica como foram feitos
  (primeiro a vivência, depois a análise, por último a IA) e separa o que é autoral do que teve
  apoio da IA.
- **Grafismos originais, não copiados.** Grafismos como o Kusiwa wajãpi (registrado pelo IPHAN) e o
  Kene huni kuin são patrimônio desses povos. Usá-los como enfeite numa disciplina _sobre_ cultura
  brasileira seria contradizer o que ela ensina. Por isso as faixas do site (rio em zigue-zague,
  losangos, trança) foram desenhadas do zero.
- **Paleta das tintas naturais, com contraste medido.** Urucum, jenipapo, argila e palha. Cada par
  de cor e fundo foi conferido no padrão WCAG AA, e as razões ficam anotadas no topo de
  `src/styles/theme.css`.
- **Feito para o celular, que é onde vão abrir.** Funciona em 360 px sem rolagem lateral, com toques
  de pelo menos 44 px e vídeos com `playsinline`.
- **Funciona sem JavaScript.** As abas da ficha e do portfólio usam o endereço (`#s1`, `#conceito`…)
  e, sem JS, todo o conteúdo aparece em sequência. O React só entra no botão de tema.
- **Respeita quem prefere menos movimento.** As animações de entrada e os grafismos que se desenham
  são desligados com `prefers-reduced-motion`.
- **O tema abre sempre claro.** O escuro é escolha explícita, pelo botão, e vale também na P2.

## Uso de IA

Feito com apoio do Claude (Anthropic), como declarado no portfólio e no rodapé de cada página. As
regras que a IA seguiu (não reescrever os trabalhos, não copiar grafismos de povos específicos,
preservar a autoria) estão escritas em [`CLAUDE.md`](CLAUDE.md), versionado junto com o código.

## Licença

- **Código:** MIT, ver [`LICENSE`](LICENSE).
- **Conteúdo dos trabalhos** (textos, fotos, vídeos, a P2): todos os direitos reservados aos
  autores, ver [`LICENSE-CONTEUDO.md`](LICENSE-CONTEUDO.md).
