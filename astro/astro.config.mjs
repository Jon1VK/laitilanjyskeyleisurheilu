import solidJs from "@astrojs/solid-js";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  output: "server",
  adapter: vercel(),
  integrations: [solidJs(), icon()],
  prefetch: true,
  vite: {
    ssr: {
      external: ["svgo"],
    },
    build: {
      rollupOptions: {
        output: {
          entryFileNames: "entry.[hash].js",
        },
      },
    },
    plugins: [tailwindcss()],
  },
  server: {
    host: true,
  },
  redirects: {
    "/seuraennatykset/pojat-14": "/seuraennatykset/miehet-14",
    "/seuraennatykset/tytot-14": "/seuraennatykset/naiset-14",
    "/seuraennatykset/pojat-15": "/seuraennatykset/miehet-15",
    "/seuraennatykset/tytot-15": "/seuraennatykset/naiset-15",
  },
});
