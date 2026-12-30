import { defineConfig, sharpImageService } from "astro/config";
import tailwind from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
export default defineConfig({
  site: process.env.PUBLIC_SITE || "https://genome.example",
  image: {
    service: sharpImageService({
      webp: { quality: 82, effort: 6, smartSubsample: true },
    }),
  },
  integrations: [sitemap()],
  vite: { plugins: [tailwind()] },
});
