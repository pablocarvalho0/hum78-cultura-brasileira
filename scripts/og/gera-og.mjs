// Gera public/og.png (1200x630), a imagem que aparece quando o link do site é compartilhado
// (LinkedIn, WhatsApp, X). Fontes e cores são as do site; o grafismo é o "rio" do Grafismo.astro.
// Uso, da raiz do repo, depois de `npm ci`: node scripts/og/gera-og.mjs
// Precisa do Playwright com o Chromium (não é dependência do site): `npm i -g playwright` e
// `npx playwright install chromium`, se ainda não tiver.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");

const html = fileURLToPath(new URL("og.html", import.meta.url));
const saida = fileURLToPath(new URL("../../public/og.png", import.meta.url));

const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
await pagina.goto(`file://${html}`);
await pagina.evaluate(() => document.fonts.ready);
await pagina.screenshot({ path: saida });
await navegador.close();
console.log(`gerado: ${saida}`);
