import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// En Vercel se completa sola la dirección del sitio (la usa la vista previa al compartir el link)
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: vercelUrl ? `https://${vercelUrl}` : undefined,
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
