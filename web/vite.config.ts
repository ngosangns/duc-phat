import { defineConfig } from "vite";
import solid from "vite-plugin-solid";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/",
  plugins: [solid(), tailwindcss()],
  publicDir: "public",
  server: { port: 5173, open: false },
});
