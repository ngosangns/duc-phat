import { defineConfig } from "vite";
import solid from "vite-plugin-solid";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/",
  plugins: [solid(), tailwindcss()],
  publicDir: "public",
  // The privacy page is a second entry: plain HTML with the app's styles.
  build: { rollupOptions: { input: ["index.html", "quyen-rieng-tu.html"] } },
  server: { port: 5173, open: false },
});
