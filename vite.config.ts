import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Se publicar em https://joaomartins-tech.github.io/NOME-DO-REPO/
  // descomente e ajuste a linha abaixo:
  // base: "/NOME-DO-REPO/",
});