import { useEffect, useRef, useState } from "react";
import Channel from "./components/Channel.jsx";
import Home from "./components/Home.jsx";
import Modal from "./components/Modal.jsx";
import Player from "./components/Player.jsx";
import { isUnlocked, unlock, UNLOCK_KEY, UNLOCK_PRESSES } from "./lock.js";
import { playBack, playSelect, playUnlock } from "./sound.js";
import useStageScale, { STAGE_H, STAGE_W } from "./useStageScale.js";

// Duração das animações de saída (as de entrada ficam só no CSS).
const OUT_MS = { channel: 340, player: 280, modal: 200 };
const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export default function App() {
  const scale = useStageScale();
  const stageRef = useRef(null);
  const timer = useRef(null);
  const [screen, setScreen] = useState("home"); // home | channel | player
  const [game, setGame] = useState(null);
  const [page, setPage] = useState(0);
  const [modal, setModal] = useState(null); // null | "kalinka" | "settings"
  const [closing, setClosing] = useState(null); // null | "channel" | "player" | "modal"
  const [origin, setOrigin] = useState(null); // de onde a tela do jogo cresce (o card clicado)
  const [unlocked, setUnlocked] = useState(isUnlocked); // jogos com cadeado liberados nesta aba ("fresh" = acabou de abrir)
  const presses = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Toca a animação de saída e só depois troca de tela.
  const leave = (what, then) => {
    if (closing) return;
    setClosing(what);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setClosing(null);
      then();
    }, reducedMotion() ? 0 : OUT_MS[what]);
  };

  const openGame = (g, tileEl) => {
    if (closing) return;
    playSelect();
    const stage = stageRef.current?.getBoundingClientRect();
    const tile = tileEl?.getBoundingClientRect();
    if (stage && tile) {
      const k = stage.width / STAGE_W;
      setOrigin({
        dx: (tile.left + tile.width / 2 - stage.left) / k - STAGE_W / 2,
        dy: (tile.top + tile.height / 2 - stage.top) / k - STAGE_H / 2,
        sx: tile.width / stage.width,
        sy: tile.height / stage.height,
      });
    } else setOrigin(null);
    setGame(g);
    setScreen("channel");
  };
  const backHome = () => {
    playBack();
    leave("channel", () => setScreen("home"));
  };
  const play = () => {
    if (closing) return;
    playSelect();
    setScreen("player");
  };
  const closePlayer = () => {
    playBack();
    leave("player", () => setScreen("channel"));
  };
  const openModal = (kind) => {
    if (closing) return;
    playSelect();
    setModal(kind);
  };
  const closeModal = () => leave("modal", () => setModal(null));

  useEffect(() => {
    const onKey = (e) => {
      // 9 apertado seis vezes seguidas libera os jogos trancados (só nesta aba)
      if (!unlocked && !e.repeat) {
        presses.current = e.key === UNLOCK_KEY ? presses.current + 1 : 0;
        if (presses.current >= UNLOCK_PRESSES) {
          presses.current = 0;
          unlock();
          setUnlocked("fresh");
          playUnlock();
        }
      }
      if (e.key !== "Escape") return;
      if (modal) closeModal();
      else if (screen === "channel") backHome();
      // dentro do jogo o Esc só volta se for segurado (ver Player.jsx)
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const originStyle = origin && {
    "--dx": `${origin.dx}px`,
    "--dy": `${origin.dy}px`,
    "--sx": origin.sx,
    "--sy": origin.sy,
  };

  return (
    <>
      <div className="viewport">
        <div ref={stageRef} className="stage" style={{ transform: `scale(${scale})` }}>
          <Home
            page={page}
            setPage={setPage}
            onOpenGame={openGame}
            onOpenModal={openModal}
            unlocked={unlocked}
            inactive={screen !== "home" || !!modal}
          />
          {screen !== "home" && game && (
            <Channel
              game={game}
              onBack={backHome}
              onPlay={play}
              closing={closing === "channel"}
              style={originStyle}
            />
          )}
          {modal && <Modal kind={modal} onClose={closeModal} closing={closing === "modal"} />}
        </div>
      </div>
      {screen === "player" && game && (
        <Player game={game} onClose={closePlayer} closing={closing === "player"} />
      )}
    </>
  );
}
