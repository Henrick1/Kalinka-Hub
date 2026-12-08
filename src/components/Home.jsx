import { useRef } from "react";
import { GAMES, SLOTS_PER_PAGE } from "../games.js";
import { playHover } from "../sound.js";
import Clock from "./Clock.jsx";
import { CHERRY, Chevron, Gear } from "./icons.jsx";

const COLS = 4;

export default function Home({ page, setPage, onOpenGame, onOpenModal, inactive }) {
  const pages = Math.max(1, Math.ceil(GAMES.length / SLOTS_PER_PAGE));
  const start = page * SLOTS_PER_PAGE;
  const slots = Array.from({ length: SLOTS_PER_PAGE }, (_, i) => GAMES[start + i] ?? null);
  const tileRefs = useRef([]);

  // Setas do teclado movem o foco entre os jogos; Enter abre.
  const onGridKeyDown = (e) => {
    const moves = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: COLS, ArrowUp: -COLS };
    if (!(e.key in moves)) return;
    const current = tileRefs.current.indexOf(document.activeElement);
    const next = current === -1 ? 0 : current + moves[e.key];
    if (tileRefs.current[next]) {
      e.preventDefault();
      tileRefs.current[next].focus();
    }
  };

  const plural = GAMES.length === 1 ? "jogo" : "jogos";

  return (
    <div className="home stripes" inert={inactive ? "" : undefined}>
      <img src={CHERRY} alt="" className="bg-cherry bg-cherry--tr" />
      <img src={CHERRY} alt="" className="bg-cherry bg-cherry--bl" />

      <header className="home__header">
        <div className="logo-pill">
          <img src={CHERRY} alt="" />
          <span className="logo-pill__kalinka">kalinka</span>
          <span className="logo-pill__hub">hub</span>
        </div>
        <div className="count-pill">
          {GAMES.length} {plural} do grupo
        </div>
      </header>

      <div className="grid" key={page} onKeyDown={onGridKeyDown}>
        {slots.map((game, i) =>
          game ? (
            <button
              key={game.slug}
              ref={(el) => (tileRefs.current[i] = el)}
              className="tile tile--filled"
              style={{ "--i": i }}
              aria-label={`Abrir ${game.title}`}
              onMouseEnter={playHover}
              onFocus={playHover}
              onClick={(e) => onOpenGame(game, e.currentTarget)}
            >
              <game.Tile />
            </button>
          ) : (
            <div key={`empty-${i}`} className="tile tile--empty" style={{ "--i": i }} aria-hidden="true">
              <img src={CHERRY} alt="" />
            </div>
          )
        )}
      </div>

      <button
        className="page-arrow page-arrow--left"
        aria-label="Página anterior"
        disabled={page === 0}
        onClick={() => setPage(page - 1)}
      >
        <Chevron dir="left" />
      </button>
      <button
        className="page-arrow page-arrow--right"
        aria-label="Próxima página"
        disabled={page >= pages - 1}
        onClick={() => setPage(page + 1)}
      >
        <Chevron dir="right" />
      </button>

      <svg aria-hidden="true" className="bar" width="1280" height="174" viewBox="0 -4 1280 174">
        <path d="M0 40 H250 C300 40 300 0 360 0 H920 C980 0 980 40 1030 40 H1280 V170 H0 Z" fill="#f6f6f8" />
        <path d="M0 40 H250 C300 40 300 0 360 0 H920 C980 0 980 40 1030 40 H1280" stroke="#d7263d" strokeWidth="4" fill="none" />
        <path d="M0 52 H246 C292 52 296 12 360 12 H920 C984 12 988 52 1034 52 H1280" stroke="#ff8fab" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" fill="none" />
      </svg>

      <Clock />

      <button className="round round--kalinka" aria-label="Menu Kalinka" onMouseEnter={playHover} onClick={() => onOpenModal("kalinka")}>
        <span className="round__cherry"><img src={CHERRY} alt="" /></span>
        <span className="round__label">Kalinka</span>
      </button>
      <button className="round round--settings" aria-label="Ajustes" onMouseEnter={playHover} onClick={() => onOpenModal("settings")}>
        <Gear />
        <span className="round__label">Ajustes</span>
      </button>
    </div>
  );
}
