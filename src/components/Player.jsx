import { useEffect, useRef, useState } from "react";
import { GAMES } from "../games.js";
import { playInsert, playPowerOn } from "../sound.js";
import useStageScale from "../useStageScale.js";
import { CHERRY } from "./icons.jsx";

const INSERT_MS = 2520; // quando o cartucho encaixa no console (90% da animação de 2,8 s)
const MIN_LOADING_MS = 3400; // a animação inteira e um respiro com a luz acesa
const CASE_SLOTS = 5; // cartuchos na caixinha (os jogos do hub e cartuchos sem jogo)
const LOADING_FADE_MS = 450;
const EXIT_HOLD_MS = 4000; // segurar Esc por 4 s volta ao hub
const RING_DELAY_MS = 1500; // depois de 1,5 s segurando, o círculo de saída aparece no canto

// Cartucho 3D com a arte do jogo colada como adesivo na frente.
function Cartridge({ game }) {
  return (
    <div className="cart" style={{ "--cart": game.cart ?? "#d7263d" }}>
      <div className="cart__face cart__front">
        <div className="cart__grip" />
        <div className="cart__recess">
          <div className="sticker">
            <div className="sticker__art">
              <div className="sticker__tile">
                <game.Tile />
              </div>
            </div>
            <div className="sticker__title">{game.title}</div>
          </div>
        </div>
        <div className="cart__brand">
          <img src={CHERRY} alt="" />
          kalinka
        </div>
        <div className="cart__arrow" />
        <div className="cart__pins" />
      </div>
      <div className="cart__face cart__back">
        <span className="cart__screw" />
        <span className="cart__screw" />
      </div>
      <div className="cart__face cart__side cart__side--left" />
      <div className="cart__face cart__side cart__side--right" />
      <div className="cart__face cart__cap cart__cap--top" />
      <div className="cart__face cart__cap cart__cap--bottom" />
    </div>
  );
}

// Cartucho parado na caixinha (só a parte de cima aparece acima da borda).
function CaseCartridge({ game, index }) {
  return (
    <div className="case-cart" style={{ "--k": index, "--cart": game?.cart ?? "#3a3a44" }}>
      <div className="case-cart__grip" />
      <div className="case-cart__sticker">
        {game && (
          <div className="sticker__tile">
            <game.Tile />
          </div>
        )}
      </div>
    </div>
  );
}

// Caixinha de cartuchos: o do jogo escolhido fica na frente e sai voando para o console.
function CartridgeCase({ game }) {
  const others = GAMES.filter((g) => g.slug !== game.slug);
  const back = Array.from({ length: CASE_SLOTS - 1 }, (_, i) => others[i] ?? null);
  return (
    <>
      <div className="case__back" />
      {back
        .map((g, i) => <CaseCartridge key={i} game={g} index={i + 1} />)
        .reverse()}
    </>
  );
}

// Abre o jogo em tela cheia (numa camada por cima do hub). O carregamento é o
// cartucho do jogo entrando no console; depois o jogo aparece por baixo.
export default function Player({ game, onClose, closing }) {
  const scale = useStageScale();
  const [loaded, setLoaded] = useState(false);
  const [minDone, setMinDone] = useState(false);
  const [inserted, setInserted] = useState(false);
  const [loadingGone, setLoadingGone] = useState(false);
  const frameRef = useRef(null);
  const holdTimer = useRef(null);
  const ringTimer = useRef(null);
  const [holding, setHolding] = useState(false);
  const ready = loaded && minDone;

  // Segurar Esc por 4 segundos (no hub ou dentro do jogo) volta ao menu.
  const onClose_ = useRef(onClose);
  onClose_.current = onClose;
  const holdKeys = useRef(null);
  holdKeys.current ??= {
    down: (e) => {
      if (e.key !== "Escape" || e.repeat || holdTimer.current) return;
      holdTimer.current = setTimeout(() => {
        holdTimer.current = null;
        onClose_.current();
      }, EXIT_HOLD_MS);
      ringTimer.current = setTimeout(() => setHolding(true), RING_DELAY_MS);
    },
    up: (e) => {
      if (e.key === "Escape") holdKeys.current.cancel();
    },
    cancel: () => {
      clearTimeout(holdTimer.current);
      clearTimeout(ringTimer.current);
      holdTimer.current = null;
      setHolding(false);
    },
  };
  const listen = (win) => {
    const { down, up, cancel } = holdKeys.current;
    win.addEventListener("keydown", down);
    win.addEventListener("keyup", up);
    win.addEventListener("blur", cancel);
  };

  useEffect(() => {
    const { down, up, cancel } = holdKeys.current;
    listen(window);
    return () => {
      cancel();
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", cancel);
    };
  }, []);

  useEffect(() => {
    const ids = [
      setTimeout(() => {
        setInserted(true);
        playInsert();
        playPowerOn();
      }, INSERT_MS),
      setTimeout(() => setMinDone(true), MIN_LOADING_MS),
    ];
    return () => ids.forEach(clearTimeout);
  }, []);

  // Quando o jogo fica pronto, a tela do console some aos poucos e o jogo aparece.
  useEffect(() => {
    if (!ready) return;
    frameRef.current?.focus();
    const id = setTimeout(() => setLoadingGone(true), LOADING_FADE_MS);
    return () => clearTimeout(id);
  }, [ready]);

  const handleLoad = () => {
    setLoaded(true);
    try {
      listen(frameRef.current.contentWindow);
    } catch {
      /* jogo de outra origem: o Esc só funciona com o foco fora do jogo */
    }
  };

  return (
    <div className={`player ${closing ? "player--closing" : ""}`}>
      <iframe
        ref={frameRef}
        className={`player__frame ${ready ? "player__frame--ready" : ""}`}
        src={game.url}
        title={game.title}
        onLoad={handleLoad}
        allow="fullscreen; autoplay"
      />

      {!loadingGone && (
        <div className={`loading ${ready ? "loading--out" : ""}`} role="status">
          <img src={CHERRY} alt="" className="bg-cherry bg-cherry--tr loading__bg" />
          <img src={CHERRY} alt="" className="bg-cherry bg-cherry--bl loading__bg" />

          <div className={`insert ${inserted ? "insert--on" : ""}`} style={{ transform: `scale(${scale})` }}>
            <div className="scene">
            <div className="insert__glow" />
            <div className="console__top" />
            <div className="console__slot" />
            <CartridgeCase game={game} />
            <div className="cart-clip">
              <div className="cart-mover">
                <Cartridge game={game} />
              </div>
            </div>
            <div className="case__front">
              <img src={CHERRY} alt="" />
              <span>kalinka</span>
            </div>
            <div className="console__front">
              <div className="console__stripe" />
              <div className="console__logo">
                <img src={CHERRY} alt="" />
                <span>kalinka</span>
              </div>
              <div className="console__power">
                <span className="console__led" />
                Power
              </div>
            </div>
            <div className="console__shadow" />
            </div>
            <div className="insert__caption">
              <div className="insert__title">{game.title}</div>
            </div>
          </div>

          <div className="loading__stripe" />
        </div>
      )}

      {holding && (
        <svg className="exit-ring" viewBox="0 0 64 64" aria-hidden="true">
          <circle className="exit-ring__track" cx="32" cy="32" r="26" />
          <circle className="exit-ring__fill" cx="32" cy="32" r="26" pathLength="100" />
        </svg>
      )}

    </div>
  );
}
