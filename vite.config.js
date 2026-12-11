import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base "./" makes the built site work from any folder or sub-path (GitHub Pages, Vercel, a school server).
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  css: { preprocessorOptions: { scss: { api: "modern-compiler" } } },
});
