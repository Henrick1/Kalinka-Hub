import { useRef } from "react";
import { GAMES, SLOTS_PER_PAGE } from "../games.js";
import { playHover, playLocked } from "../sound.js";
import { CHERRY, Chevron, Gear } from "./icons.jsx";

const COLS = 4;

export default function Home({ page, setPage, onOpenGame, onOpenModal, inactive, unlocked }) {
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


  return (
    <div className="home stripes" inert={inactive ? "" : undefined}>
      <img src={CHERRY} alt="" className="bg-cherry bg-cherry--tr" />
      <img src={CHERRY} alt="" className="bg-cherry bg-cherry--bl" />

      <div className="grid" key={page} onKeyDown={onGridKeyDown}>
        {slots.map((game, i) => {
          if (!game)
            return (
              <div key={`empty-${i}`} className="tile tile--empty" style={{ "--i": i }} aria-hidden="true">
                <img src={CHERRY} alt="" />
              </div>
            );
          const locked = game.locked && !unlocked;
          return (
            <button
              key={game.slug}
              ref={(el) => (tileRefs.current[i] = el)}
              className={`tile tile--filled${locked ? " tile--locked" : ""}${game.locked && unlocked === "fresh" ? " tile--opened" : ""}`}
              style={{ "--i": i }}
              aria-label={locked ? "Jogo trancado" : `Abrir ${game.title}`}
              onMouseEnter={playHover}
              onFocus={playHover}
              onClick={(e) => {
                if (!locked) return onOpenGame(game, e.currentTarget);
                playLocked();
                const el = e.currentTarget;
                el.classList.remove("tile--shake");
                void el.offsetWidth; // reinicia a animação a cada clique
                el.classList.add("tile--shake");
              }}
            >
              {!locked && <game.Tile />}
              {game.locked && unlocked !== true && (
                <div className="tile__lock" aria-hidden="true">
                  <Padlock />
                </div>
              )}
            </button>
          );
        })}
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
        <path d="M0 52 H250 L254.1 51.9 L258.1 51.7 L262.0 51.3 L265.7 50.7 L269.2 50.0 L272.6 49.1 L275.9 48.2 L279.1 47.1 L282.1 45.9 L285.0 44.6 L287.7 43.2 L290.3 41.8 L292.9 40.3 L295.3 38.8 L297.6 37.3 L299.9 35.8 L302.1 34.2 L304.2 32.7 L306.3 31.2 L308.3 29.7 L310.3 28.3 L312.3 26.8 L314.3 25.5 L316.3 24.1 L318.3 22.9 L320.3 21.7 L322.4 20.5 L324.6 19.4 L326.8 18.3 L329.1 17.4 L331.4 16.4 L333.9 15.6 L336.6 14.8 L339.4 14.1 L342.3 13.5 L345.4 13.0 L348.7 12.6 L352.3 12.3 L356.0 12.1 L360.0 12.0 H920 L924.0 12.1 L927.7 12.3 L931.3 12.6 L934.6 13.0 L937.7 13.5 L940.6 14.1 L943.4 14.8 L946.1 15.6 L948.6 16.4 L950.9 17.4 L953.2 18.3 L955.4 19.4 L957.6 20.5 L959.7 21.7 L961.7 22.9 L963.7 24.1 L965.7 25.5 L967.7 26.8 L969.7 28.3 L971.7 29.7 L973.7 31.2 L975.8 32.7 L977.9 34.2 L980.1 35.8 L982.4 37.3 L984.7 38.8 L987.1 40.3 L989.7 41.8 L992.3 43.2 L995.0 44.6 L997.9 45.9 L1000.9 47.1 L1004.1 48.2 L1007.4 49.1 L1010.8 50.0 L1014.3 50.7 L1018.0 51.3 L1021.9 51.7 L1025.9 51.9 L1030.0 52.0 H1280" stroke="#ff8fab" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" fill="none" />
      </svg>

      <div className="logo-pill logo-pill--bar">
        <img src={CHERRY} alt="" />
        <span className="logo-pill__kalinka">kalinka</span>
        <span className="logo-pill__hub">hub</span>
      </div>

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

function Padlock() {
  return (
    <svg viewBox="0 0 64 72" className="padlock">
      <path className="padlock__shackle" d="M18 34V22a14 14 0 0 1 28 0v12" fill="none" strokeWidth="7" strokeLinecap="round" />
      <rect className="padlock__body" x="8" y="32" width="48" height="36" rx="9" />
      <circle cx="32" cy="47" r="5" className="padlock__hole" />
      <rect x="29.5" y="49" width="5" height="10" rx="2.5" className="padlock__hole" />
    </svg>
  );
}
