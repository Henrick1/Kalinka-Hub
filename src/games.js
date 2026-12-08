import { GameShowBanner, GameShowTile } from "./art/GameShowArt.jsx";

// Lista de jogos do Kalinka Hub. Cada entrada ocupa um slot do menu, na ordem.
// Para adicionar um jogo: coloque o código em games/<slug>/, adicione a página
// em vite.config.js e crie uma entrada aqui.
export const GAMES = [
  {
    slug: "game-show",
    title: "Kalinka Game Show",
    edition: "Edição Halloween · 6 categorias · 42 perguntas",
    tags: ["Quiz em grupo", "Apresentador + telão"],
    url: "./games/game-show/index.html",
    Tile: GameShowTile,
    Banner: GameShowBanner,
  },
];

export const SLOTS_PER_PAGE = 12;
