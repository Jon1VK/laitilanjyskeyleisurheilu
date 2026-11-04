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
});
