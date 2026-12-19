import { defineConfig } from "astro/config";

// BASE_PATH nastavuje GitHub Pages build (web beží na /portfolio/). Na vlastnej doméne ostáva "/".
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  base,
  compressHTML: true,
  build: { inlineStylesheets: "always" },
});
