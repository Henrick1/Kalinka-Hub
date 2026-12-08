import { useEffect, useRef, useState } from "react";
import { CHERRY } from "./icons.jsx";

const MIN_LOADING_MS = 1200;

// Abre o jogo em tela cheia (numa camada por cima do hub) com a tela de
// carregamento e o botão flutuante da cereja para voltar ao menu.
export default function Player({ game, onClose }) {
  const [loaded, setLoaded] = useState(false);
  const [minDone, setMinDone] = useState(false);
  const frameRef = useRef(null);
  const ready = loaded && minDone;

  useEffect(() => {
    const id = setTimeout(() => setMinDone(true), MIN_LOADING_MS);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (ready) frameRef.current?.focus();
  }, [ready]);

  // Esc dentro do jogo também volta ao menu.
  const handleLoad = () => {
    setLoaded(true);
    try {
      frameRef.current.contentWindow.addEventListener("keydown", (e) => {
        if (e.key === "Escape") onClose();
      });
    } catch {
      /* jogo de outra origem: só o botão flutuante funciona */
    }
  };

  return (
    <div className="player">
      <iframe
        ref={frameRef}
        className="player__frame"
        src={game.url}
        title={game.title}
        onLoad={handleLoad}
        allow="fullscreen; autoplay"
      />

      {!ready && (
        <div className="loading" role="status">
          <img src={CHERRY} alt="" className="bg-cherry bg-cherry--tr loading__bg" />
          <img src={CHERRY} alt="" className="bg-cherry bg-cherry--bl loading__bg" />
          <img src={CHERRY} alt="" className="loading__cherry" />
          <div className="loading__title">Abrindo {game.title}…</div>
          <div className="loading__track"><div className="loading__bar" /></div>
          <p className="loading__hint">
            O jogo abre em tela cheia, já pronto para jogar. Para voltar, use o botão
            flutuante com a cereja no canto da tela ou a tecla Esc.
          </p>
          <button className="loading__back" onClick={onClose}>Voltar ao Menu Kalinka</button>
          <div className="loading__stripe" />
        </div>
      )}

      <button className="home-fab" aria-label="Voltar ao Menu Kalinka" title="Voltar ao Menu Kalinka (Esc)" onClick={onClose}>
        <img src={CHERRY} alt="" />
      </button>
    </div>
  );
}
