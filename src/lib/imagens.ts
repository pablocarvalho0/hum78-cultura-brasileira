import type { ImageMetadata } from "astro";

/** Imagens da ficha (src/assets/ficha), indexadas pelo nome do arquivo. */
const arquivos = import.meta.glob<{ default: ImageMetadata }>("../assets/ficha/*.{jpg,png}", {
  eager: true,
});

export const imagensFicha: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(arquivos).map(([caminho, mod]) => [caminho.split("/").pop()!, mod.default]),
);

export function imagemFicha(nome: string): ImageMetadata {
  const img = imagensFicha[nome];
  if (!img) throw new Error(`Imagem da ficha não encontrada: ${nome}`);
  return img;
}
