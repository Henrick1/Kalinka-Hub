import { useEffect, useRef, useState } from "react";
import { GAMES } from "../games.js";
import { isSoundOn, setSoundOn } from "../sound.js";
import { CHERRY } from "./icons.jsx";

export default function Modal({ kind, onClose, closing }) {
  const closeRef = useRef(null);
  const [sound, setSound] = useState(isSoundOn);
  const [fullscreen, setFullscreen] = useState(() => !!document.fullscreenElement);

  useEffect(() => {
    closeRef.current?.focus();
    const onFs = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const toggleSound = () => {
    setSoundOn(!sound);
    setSound(!sound);
  };
  const toggleFullscreen = () => {
    const request = document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen?.();
    request?.catch?.(() => {
      /* tela cheia bloqueada pelo navegador ou pela página */
    });
  };

  return (
    <div className={`modal-backdrop ${closing ? "modal-backdrop--closing" : ""}`} onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={CHERRY} alt="" className="modal__cherry" />
        {kind === "kalinka" ? (
          <>
            <h2 id="modal-title">Kalinka Hub</h2>
            <p>Todos os jogos que fizemos para o grupo Kalinka, num lugar só.</p>
            <ul className="modal__list">
              {GAMES.map((g) => (
                <li key={g.slug}>
                  <b>{g.title}</b>
                  <span>{g.edition}</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <h2 id="modal-title">Ajustes</h2>
            <div className="modal__options">
              <button className="toggle" aria-pressed={sound} onClick={toggleSound}>
                <span>Sons do menu</span>
                <span className="toggle__state">{sound ? "Ligado" : "Desligado"}</span>
              </button>
              <button className="toggle" aria-pressed={fullscreen} onClick={toggleFullscreen}>
                <span>Tela cheia</span>
                <span className="toggle__state">{fullscreen ? "Ligada" : "Desligada"}</span>
              </button>
            </div>
          </>
        )}
        <button ref={closeRef} className="pill pill--play modal__close" onClick={onClose}>
          Fechar
        </button>
      </div>
    </div>
  );
}
