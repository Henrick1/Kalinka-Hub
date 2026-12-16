import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Cada jogo é uma página própria dentro de games/<slug>/index.html.
// Para adicionar um jogo novo: crie a pasta em games/, adicione a entrada
// abaixo e registre o jogo em src/games.js.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        hub: resolve(__dirname, "index.html"),
        "game-show": resolve(__dirname, "games/game-show/index.html"),
        tribunal: resolve(__dirname, "games/tribunal/index.html"),
        "tribunal-celular": resolve(__dirname, "games/tribunal/celular.html"),
      },
    },
  },
});
