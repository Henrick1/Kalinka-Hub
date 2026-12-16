import { GameShowBanner, GameShowTile } from "./art/GameShowArt.jsx";
import { TribunalBanner, TribunalTile } from "./art/TribunalArt.jsx";

// Lista de jogos do Kalinka Hub. Cada entrada ocupa um slot do menu, na ordem.
// Para adicionar um jogo: coloque o código em games/<slug>/, adicione a página
// em vite.config.js e crie uma entrada aqui.
export const GAMES = [
  {
    slug: "game-show",
    title: "Kalinka Game Show",
    edition: "Edição Halloween · 7 categorias · 49 perguntas",
    tags: ["Quiz em grupo", "Apresentador + telão"],
    url: "./games/game-show/index.html",
    Tile: GameShowTile,
    Banner: GameShowBanner,
    cart: "#4b2a7a", // cor do plástico do cartucho na tela de carregamento
  },
  {
    slug: "tribunal",
    title: "Court Kalinka",
    edition: "Debate presencial · 2 bancadas · acusados sorteados",
    tags: ["Debate em grupo", "Fotos do grupo"],
    url: "./games/tribunal/index.html",
    Tile: TribunalTile,
    Banner: TribunalBanner,
    cart: "#8e4f24",
    locked: true, // cadeado no menu até apertar 9 seis vezes (ver src/lock.js)
  },
];

export const SLOTS_PER_PAGE = 12;
