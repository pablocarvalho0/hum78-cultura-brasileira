import { z } from "zod";
import raw from "./site.json";

const grafismo = z.enum(["rio", "losangos", "tranca"]);

export const siteSchema = z.object({
  meta: z.object({
    titulo: z.string().min(1),
    descricao: z.string().min(50).max(170),
    idioma: z.string(),
  }),
  disciplina: z.object({
    codigo: z.string(),
    nome: z.string(),
    instituicao: z.string(),
    semestre: z.string(),
    professora: z.string(),
  }),
  aluno: z.object({ nome: z.string(), curso: z.string() }),
  abertura: z.string(),
  trabalhos: z
    .array(
      z.object({
        n: z.number().int(),
        tipo: z.string(),
        formato: z.string(),
        titulo: z.string(),
        frase: z.string(),
        href: z.string().regex(/^[a-z0-9-]+\/$/),
        grafismo,
      }),
    )
    .length(3),
  rodape: z.object({ autoria: z.string(), ia: z.string() }),
});

export type Site = z.infer<typeof siteSchema>;
export type Grafismo = z.infer<typeof grafismo>;

/** Conteúdo validado. Um erro aqui quebra o build: é de propósito. */
export const site: Site = siteSchema.parse(raw);
