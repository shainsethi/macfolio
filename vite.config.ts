import { defineConfig } from "vite";
import solid from "vite-plugin-solid";
import tailwindcss from "@tailwindcss/vite";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";

export default defineConfig({
  plugins: [solid(), tailwindcss()],
  resolve: {},
});
