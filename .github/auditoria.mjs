/* eslint-disable */
import { chromium } from "playwright";
const base = "http://localhost:4321/hum78-cultura-brasileira/";
const paginas = ["", "sala-de-musica/", "p2-curitiba/", "portfolio/"];
const larguras = [320, 360, 390, 414, 768, 1024, 1280, 1366, 1440, 1920, 2560];
const b = await chromium.launch();
for (const p of paginas)
  for (const w of larguras) {
    const pg = await b.newPage({ viewport: { width: w, height: w < 800 ? 780 : 900 } });
    await pg.goto(base + p, { waitUntil: "networkidle" });
    await pg.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      scrollTo(0, 0);
    });
    await pg.waitForTimeout(2600);
    const r = await pg.evaluate(() => {
      const W = innerWidth,
        out = [];
      for (const el of document.querySelectorAll("body *")) {
        const q = el.getBoundingClientRect();
        if (q.width && (q.right > W + 1 || q.left < -1)) {
          let a = el;
          let skip = false;
          while ((a = a.parentElement)) {
            const s = getComputedStyle(a);
            if (
              /(auto|scroll|hidden|clip)/.test(s.overflowX) &&
              a !== document.body &&
              a !== document.documentElement
            ) {
              skip = true;
              break;
            }
          }
          if (!skip)
            out.push(
              el.tagName.toLowerCase() +
                (el.id ? "#" + el.id : "") +
                "." +
                String(el.className.baseVal ?? el.className)
                  .split(" ")
                  .slice(0, 3)
                  .join(".") +
                ` [${Math.round(q.left)},${Math.round(q.right)}]`,
            );
        }
      }
      const graf = [...document.querySelectorAll("svg.grafismo")].map((s) => {
        const q = s.getBoundingClientRect();
        const pa = s.querySelector("path");
        return `${Math.round(q.width)}/${Math.round(s.parentElement.getBoundingClientRect().width)}${pa && pa.style.strokeDasharray ? " DASH=" + pa.style.strokeDasharray : ""}`;
      });
      return { sw: document.documentElement.scrollWidth, W, out: out.slice(0, 6), graf };
    });
    const ok = r.sw <= r.W && r.out.length === 0;
    console.log(
      `${ok ? "OK " : "XX "} /${p} ${w}px scrollW=${r.sw} graf=${r.graf.join(" ")} ${r.out.join(" | ")}`,
    );
    await pg.close();
  }
await b.close();
