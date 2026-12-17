// Abertura: tela escura. No 1º Espaço cai o trovão, o cemitério aparece num
// círculo e surge o logo. Do 2º ao 9º Espaço são apresentadas as categorias,
// uma por vez. No 10º vai para o tabuleiro.
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/gameshow_logo-01.png";
import bg from "../assets/bg.png";
import thunder from "../assets/thunder.mp3";
import { CATEGORIES } from "../game/data";

const LAST = CATEGORIES.length + 2; // abertura + "Categorias" + uma tela por categoria

// Trovão pré-carregado pelo Web Audio, para tocar sem atraso no primeiro Espaço.
function useThunder() {
  const ctxRef = useRef(null);
  const bufRef = useRef(null);
  useEffect(() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    ctxRef.current = ctx;
    let cancelled = false;
    fetch(thunder)
      .then((r) => r.arrayBuffer())
      .then((data) => ctx.decodeAudioData(data))
      .then((buf) => !cancelled && (bufRef.current = buf))
      .catch(() => {});
    return () => {
      cancelled = true;
      ctx.close().catch(() => {});
    };
  }, []);
  return async () => {
    const ctx = ctxRef.current;
    if (!ctx || !bufRef.current) return;
    if (ctx.state === "suspended") await ctx.resume().catch(() => {});
    const gain = ctx.createGain();
    gain.gain.value = 0.35;
    gain.connect(ctx.destination);
    const src = ctx.createBufferSource();
    src.buffer = bufRef.current;
    src.connect(gain);
    src.start(0);
  };
}

export default function App() {
  const [count, setCount] = useState(0);
  const navigate = useNavigate();
  const playThunder = useThunder();
  const played = useRef(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.code !== "Space" || e.repeat) return;
      e.preventDefault();
      if (!played.current) {
        played.current = true;
        playThunder();
      }
      setCount((c) => c + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    if (count >= LAST) navigate("/categories");
  }, [count, navigate]);

  const index = count - 3; // categoria sendo apresentada (0 a 6)
  const category = CATEGORIES[index];

  return (
    <div className={`title ${count >= 2 ? "title--intro" : ""}`}>
      {count >= 1 && <div className="title__bg" style={{ backgroundImage: `url(${bg})` }} />}
      {count >= 1 && <div className="scene-shade title__shade" />}
      {count >= 1 && <img className="title__logo" src={logo} alt="Kalinka Game Show" />}

      {count === 2 && (
        <div className="intro-card" key="intro">
          <span className="intro-card__kicker">Esta noite</span>
          <span className="intro-card__title">{CATEGORIES.length} categorias</span>
          <span className="intro-card__sub">{CATEGORIES.length * 7} perguntas · de 100 a 700 pontos</span>
        </div>
      )}
      {category && (
        <div className="intro-card" key={category.code}>
          <span className="intro-card__kicker">
            Categoria {index + 1} de {CATEGORIES.length}
          </span>
          <span className="intro-card__title">{category.title}</span>
          {category.hint && <span className="intro-card__sub">{category.hint}</span>}
        </div>
      )}
    </div>
  );
}
