// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// Publicado em https://pablocarvalho0.github.io/hum78-cultura-brasileira/
// SITE_URL e BASE_PATH podem vir do ambiente (CI); os padrões já são os de produção.
const site = process.env.SITE_URL ?? "https://pablocarvalho0.github.io";
const base = process.env.BASE_PATH ?? "/hum78-cultura-brasileira/";

export default defineConfig({
  site,
  base,
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
