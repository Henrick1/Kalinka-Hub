import { useEffect, useState } from "react";
import Channel from "./components/Channel.jsx";
import Home from "./components/Home.jsx";
import Modal from "./components/Modal.jsx";
import Player from "./components/Player.jsx";
import { playBack, playSelect } from "./sound.js";

const STAGE_W = 1280;
const STAGE_H = 720;

// O menu é desenhado em 1280×720 (como uma TV) e escalado para caber na janela.
function useStageScale() {
  const calc = () => Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
  const [scale, setScale] = useState(calc);
  useEffect(() => {
    const onResize = () => setScale(calc());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return scale;
}

export default function App() {
  const scale = useStageScale();
  const [screen, setScreen] = useState("home"); // home | channel | player
  const [game, setGame] = useState(null);
  const [page, setPage] = useState(0);
  const [modal, setModal] = useState(null); // null | "kalinka" | "settings"

  const openGame = (g) => {
    playSelect();
    setGame(g);
    setScreen("channel");
  };
  const backHome = () => {
    playBack();
    setScreen("home");
  };
  const play = () => {
    playSelect();
    setScreen("player");
  };
  const closePlayer = () => {
    playBack();
    setScreen("channel");
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (modal) setModal(null);
      else if (screen === "player") closePlayer();
      else if (screen === "channel") backHome();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <div className="viewport">
        <div className="stage" style={{ transform: `scale(${scale})` }}>
          {screen === "home" && (
            <Home page={page} setPage={setPage} onOpenGame={openGame} onOpenModal={setModal} />
          )}
          {screen !== "home" && game && <Channel game={game} onBack={backHome} onPlay={play} />}
          {modal && <Modal kind={modal} onClose={() => setModal(null)} />}
        </div>
      </div>
      {screen === "player" && game && <Player game={game} onClose={closePlayer} />}
    </>
  );
}
