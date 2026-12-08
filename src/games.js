import { GameShowBanner, GameShowTile } from "./art/GameShowArt.jsx";
import { TribunalBanner, TribunalTile } from "./art/TribunalArt.jsx";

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
  {
    slug: "tribunal",
    title: "Protesto! Tribunal Kalinka",
    edition: "Debate presencial · 2 bancadas · fotos sorteadas",
    tags: ["Debate em grupo", "Fotos do grupo"],
    url: "./games/tribunal/index.html",
    Tile: TribunalTile,
    Banner: TribunalBanner,
  },
];

export const SLOTS_PER_PAGE = 12;
