"""Extrai o conteúdo da ficha e do portfólio (HTML original dos artefatos, em source/)
para src/data/ficha.json e src/data/portfolio.json, copiando o texto verbatim.

Uso (da raiz do repo, depois de baixar os artefatos para source/):
    python3 -I scripts/extrai-fontes.py

O conteúdo dos trabalhos não é reescrito: os blocos de texto vão como HTML original.
Só se trocam os caminhos /_blob/<id> pelos nomes de arquivo em src/assets/ficha e public/ficha,
e os links do claude.ai pelas rotas do próprio site.
"""

import json
import re
import sys
from pathlib import Path

from bs4 import BeautifulSoup

RAIZ = Path(sys.argv[0]).resolve().parent.parent
BLOBS = {
    "0fb0195a8f8d4cf2136c31eaa2cfa5bf": "logo-depcult.png",
    "fafd5c61da333147ff5689bc890c9ac1": "portas.jpg",
    "6a9b932729fc28d1e0c2cfe743dcab38": "sala-piano-em-uso-poster.jpg",
    "527491a315a1c87a1de20fd5791d48fd": "sala-piano.jpg",
    "06fa726b53bf67fbe7a65fdf48507cc2": "sala-musica.jpg",
    "93ea284aad7232be245e1017e8964ee3": "piano.jpg",
    "4363ca1b37468f26e5c218835f2dcb84": "partitura-cova-dela.jpg",
    "708d77a970990e71c73e6b80732c5e9e": "parede-cartazes.jpg",
    "8bc4c774be1750d8f330f222117f8c37": "quadro-figuras.jpg",
    "be9cdc9dd6d81a892074b6f80bb12d0c": "iteano-1984-capa.jpg",
    "c2c4594a1cb39d0c48290595c6ac9166": "iteano-1984-nota.jpg",
    "9fc59203a057e5381fcf767121cb8c86": "cova-dela-duo-poster.jpg",
    "8b62eac39e30d8a9a42d05341ced5bf3": "aula-bateria-poster.jpg",
    "efccfe4a1c4e60b32ec38c59799364ab": "sala-piano-em-uso.mp4",
    "6e3563f1a12c02496324df99ee77f3ad": "cova-dela-duo.mp4",
    "160fc12601fd2ed9e6759487228fbfd9": "aula-bateria.mp4",
}
LINKS = {
    "https://claude.ai/artifact/DxohsA6gbYTv26nF2r6wr6": "sala-de-musica/",
    "https://claude.ai/artifact/Vd13mVufrw35zagPj6VTdL": "p2-curitiba/",
}


def blob(src: str) -> str:
    return BLOBS[src.rsplit("/", 1)[-1]]


def inner(el) -> str:
    return "".join(str(c) for c in el.contents).strip()


def txt(el) -> str:
    return el.get_text(" ", strip=True) if el else ""


def video(film):
    btn = film.select_one("button.play")
    return {
        "poster": blob(btn.img["src"]),
        "src": blob(film.video["src"]),
        "duracao": txt(btn.select_one(".dur")),
        "rotulo": btn["aria-label"],
        "eyebrow": txt(film.select_one(".eyebrow")),
        "titulo": txt(film.h2),
        "texto": inner(film.select_one(".film-media + div p")),
    }


def ficha():
    s = BeautifulSoup((RAIZ / "source/ficha/index.html").read_text(), "html.parser")
    capa = s.select_one("header.cover")
    out = {
        "eyebrow": txt(capa.select_one(".eyebrow")),
        "titulo": txt(capa.h1),
        "sub": txt(capa.select_one(".sub")),
        "logo": {"src": blob(capa.select_one("img.logo")["src"]), "alt": capa.select_one("img.logo")["alt"]},
        "autores": txt(capa.select_one(".authors")),
        "sobre": txt(capa.select_one(".about")),
        "capa": {"src": blob(capa.select_one(".hero img")["src"]), "alt": capa.select_one(".hero img")["alt"],
                 "legenda": txt(capa.select_one(".hero-cap"))},
        "teclas": [{"href": a["href"].lstrip("#"), "titulo": a["title"], "n": txt(a)} for a in capa.select("nav.keys a")],
        "teclasLegenda": txt(capa.select_one(".keys-cap")),
        "videoAbertura": video(s.select_one(".wrap > section.film")),
        "secoes": [],
        "rodape": txt(s.select_one("footer")),
    }
    for sec in s.select("section.sec"):
        S = {"id": sec["id"], "n": txt(sec.select_one(".sec-n")), "titulo": txt(sec.select_one(".sec-h h2")), "campos": []}
        for art in sec.select("article.field"):
            imgs = []
            for box in art.select(":scope > .imgs"):
                for fig in box.select("figure"):
                    imgs.append({"src": blob(fig.img["src"]), "alt": fig.img["alt"], "legenda": txt(fig.figcaption),
                                 "grande": "big" in box.get("class", [])})
            t = art.select_one(":scope > .txt")
            S["campos"].append({
                "id": art["id"],
                "codigo": txt(art.select_one(".f-code")),
                "titulo": txt(art.h3),
                "html": inner(t) if t else "",
                "imagens": imgs,
                "video": video(art.select_one("section.film")) if art.select_one("section.film") else None,
                "tipo": "tempo" if "field-time" in art["class"] else "historia" if "field-hist" in art["class"] else "",
            })
        out["secoes"].append(S)
    return out


def portfolio():
    s = BeautifulSoup((RAIZ / "source/portfolio/index.html").read_text(), "html.parser")
    for a in s.select("a[href]"):
        if a["href"] in LINKS:
            a["href"] = "@/" + LINKS[a["href"]]  # resolvido com withBase na página
    capa = s.select_one("header.cover")
    out = {
        "meta": txt(capa.select_one(".meta")),
        "titulo": txt(capa.h1),
        "lead": inner(capa.select_one(".lead")),
        "quem": inner(capa.select_one(".who")),
        "abas": [{"id": a["href"].lstrip("#"), "rotulo": txt(a)} for a in s.select("nav.tabs a")],
        "paineis": {},
        "rodape": txt(s.select_one("footer")),
    }
    for p in s.select("section.panel"):
        w = p.select_one(".wrap")
        for st in w.select("style"):
            st.decompose()
        pid = p["id"].removeprefix("p-")
        intro = w.select_one(":scope > p.intro")
        fichas = [{
            "codigo": txt(a.select_one(".code")),
            "titulo": inner(a.h3),
            "html": "".join(str(c) for c in a.contents if c not in (a.select_one(".code"), a.h3)).strip(),
        } for a in w.select("article.f")]
        painel = {"titulo": txt(w.h2), "intro": inner(intro) if intro else "", "fichas": fichas}
        if pid == "inicio":
            painel["eixos"] = [{"rotulo": txt(d.small), "titulo": txt(d.b), "texto": inner(d.p)} for d in w.select(".trail .step")]
            painel["trabalhos"] = [{"href": a["href"], "tipo": txt(a.small), "titulo": txt(a.b), "acao": txt(a.span)} for a in w.select(".works a")]
            h3s = w.select(":scope > h3")
            painel["trabalhosTitulo"] = txt(h3s[0])
            painel["percursoTitulo"] = txt(h3s[1])
            painel["percurso"] = [{"quando": txt(li.b), "html": "".join(str(c) for c in li.contents if c is not li.b).strip()} for li in w.select("ol.tl li")]
        out["paineis"][pid] = painel
    return out


for nome, dados in (("ficha", ficha()), ("portfolio", portfolio())):
    destino = RAIZ / f"src/data/{nome}.json"
    destino.write_text(json.dumps(dados, ensure_ascii=False, indent=2) + "\n")
    print("ok", destino.relative_to(RAIZ))
