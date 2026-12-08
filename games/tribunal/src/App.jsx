import { useCallback, useEffect, useRef, useState } from "react";
import cereja from "./assets/cereja.webp";
import { PHOTOS, createBag, randomPhoto } from "./photos.js";
import * as sfx from "./sound.js";

const STAGE_W = 1280;
const STAGE_H = 720;
const TIME_OPTIONS = [30, 60, 90];

const SIDES = {
  left: { key: "left", label: "Bancada Cereja", className: "side--cereja", proof: "Prova A", hotkey: "Q" },
  right: { key: "right", label: "Bancada Folha", className: "side--folha", proof: "Prova B", hotkey: "P" },
};

const MSG = {
  idle: "O Tribunal Kalinka está em sessão! Bata o martelo para sortear as duas provas.",
  spinning: "Ordem no tribunal! Sorteando as provas...",
  timeUp: "Tempo esgotado! Passe a palavra para a outra bancada.",
  empty: "Não há provas suficientes! Coloque pelo menos 2 fotos na pasta games/tribunal/fotos/.",
};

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

// Texto do juiz aparecendo letra por letra.
function useTypewriter(text) {
  const [shown, setShown] = useState("");
  useEffect(() => {
    let i = 0;
    setShown("");
    const id = setInterval(() => {
      i++;
      setShown(text.slice(0, i));
      if (i % 3 === 0) sfx.blip();
      if (i >= text.length) clearInterval(id);
    }, 22);
    return () => clearInterval(id);
  }, [text]);
  return shown;
}

const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

function Seal() {
  return (
    <div className="seal">
      <svg aria-hidden="true" viewBox="0 0 100 100" width="96" height="96">
        <defs>
          <path id="seal-ring" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <circle cx="50" cy="50" r="48" fill="#f3e3bd" stroke="#c9a25b" strokeWidth="3" />
        <circle cx="50" cy="50" r="29" fill="#fff8e8" stroke="#c9a25b" strokeWidth="2" />
        <text fontSize="11" fontWeight="900" fill="#6b3f22" textLength="232" lengthAdjust="spacing">
          <textPath href="#seal-ring">TRIBUNAL • KALINKA • TRIBUNAL • KALINKA •</textPath>
        </text>
      </svg>
      <img src={cereja} alt="" />
    </div>
  );
}

function Gavel() {
  return (
    <svg aria-hidden="true" width="74" height="74" viewBox="0 0 64 64">
      <g transform="rotate(-40 32 32)">
        <rect x="14" y="10" width="36" height="16" rx="4" fill="#6b3f22" stroke="#2a1608" strokeWidth="2.5" />
        <rect x="10" y="12" width="6" height="12" rx="2" fill="#c9a25b" stroke="#2a1608" strokeWidth="2" />
        <rect x="48" y="12" width="6" height="12" rx="2" fill="#c9a25b" stroke="#2a1608" strokeWidth="2" />
        <rect x="29" y="26" width="6" height="32" rx="3" fill="#8a5a33" stroke="#2a1608" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

function Side({ side, name, setName, score, photo, spinning, onProtest, onZoom, winner }) {
  return (
    <section className={`side ${side.className} ${winner ? "side--winner" : ""}`}>
      <header className="side__header">
        <label className="side__name">
          <span className="visually-hidden">Nome da {side.label}</span>
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={22} placeholder={side.label} />
        </label>
        <div className="side__score" aria-label={`Pontos: ${score}`}>{score}</div>
      </header>

      <button
        className={`frame ${spinning ? "frame--spinning" : ""}`}
        onClick={() => photo && !spinning && onZoom(photo)}
        disabled={!photo || spinning}
        aria-label={photo ? `Ampliar ${side.proof}` : side.proof}
      >
        {photo ? (
          <>
            <img className="frame__blur" src={photo} alt="" />
            <img className="frame__photo" src={photo} alt={side.proof} />
          </>
        ) : (
          <span className="frame__empty">?</span>
        )}
        <span className="frame__tag">{side.proof}</span>
      </button>

      <button className="protest-btn" onClick={onProtest}>
        PROTESTO! <kbd>{side.hotkey}</kbd>
      </button>
    </section>
  );
}

export default function App() {
  const scale = useStageScale();
  const bag = useRef(createBag(PHOTOS));
  const timers = useRef([]);

  const [names, setNames] = useState({ left: SIDES.left.label, right: SIDES.right.label });
  const [scores, setScores] = useState({ left: 0, right: 0 });
  const [photos, setPhotos] = useState({ left: null, right: null });
  const [spinning, setSpinning] = useState({ left: false, right: false });
  const [phase, setPhase] = useState("idle"); // idle | spinning | debate | verdict
  const [round, setRound] = useState(0);
  const [message, setMessage] = useState(PHOTOS.length < 2 ? MSG.empty : MSG.idle);
  const [shout, setShout] = useState(null); // { kind, side, text }
  const [shake, setShake] = useState(false);
  const [zoom, setZoom] = useState(null);
  const [winner, setWinner] = useState(null);
  const [duration, setDuration] = useState(60);
  const [remaining, setRemaining] = useState(60);
  const [running, setRunning] = useState(false);

  const dialogue = useTypewriter(message);
  const canSpin = PHOTOS.length >= 2 && phase !== "spinning";

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

  const showShout = useCallback((s) => {
    const next = { ...s, id: Date.now() };
    setShout(next);
    setShake(true);
    later(() => setShake(false), 450);
    later(() => setShout((cur) => (cur === next ? null : cur)), 1300);
  }, []);

  const spinSide = (key, final, steps, onDone) => {
    let i = 0;
    const step = () => {
      if (i >= steps) {
        setPhotos((p) => ({ ...p, [key]: final }));
        setSpinning((s) => ({ ...s, [key]: false }));
        sfx.land();
        onDone?.();
        return;
      }
      setPhotos((p) => ({ ...p, [key]: randomPhoto() }));
      sfx.tick();
      const delay = 55 + Math.pow(i / steps, 3) * 280;
      i++;
      later(step, delay);
    };
    step();
  };

  const spin = () => {
    if (!canSpin) return;
    sfx.gavel();
    setShout(null);
    setWinner(null);
    setRunning(false);
    setRemaining(duration);
    setPhase("spinning");
    setRound((r) => r + 1);
    setMessage(MSG.spinning);
    setSpinning({ left: true, right: true });

    const a = bag.current.draw();
    const b = bag.current.draw(a);
    spinSide("left", a, 20);
    spinSide("right", b, 27, () => {
      setPhase("debate");
      setMessage(
        `Provas sorteadas! ${names.left} defende a foto da esquerda e ${names.right} a da direita. Iniciem a defesa!`
      );
    });
  };

  const protest = (key) => {
    sfx.protest();
    showShout({ kind: "protest", side: key, text: "PROTESTO!" });
    setMessage(`${names[key]}: PROTESTO!`);
  };

  const verdict = (key) => {
    if (phase !== "debate") return;
    sfx.gavel();
    setRunning(false);
    setScores((s) => ({ ...s, [key]: s[key] + 1 }));
    setWinner(key);
    setPhase("verdict");
    showShout({ kind: "verdict", side: key, text: "VEREDITO!" });
    setMessage(`Veredito: vitória de ${names[key]}! Bata o martelo para a próxima rodada.`);
  };

  // Cronômetro da fala.
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setRunning(false);
          sfx.alarm();
          setMessage(MSG.timeUp);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const toggleTimer = () => {
    if (remaining === 0) setRemaining(duration);
    setRunning((r) => !r);
  };
  const pickDuration = (s) => {
    setDuration(s);
    setRemaining(s);
    setRunning(false);
  };

  // Atalhos: Espaço sorteia, Q e P dão protesto.
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === "INPUT" || e.repeat) return;
      if (e.code === "Space") {
        e.preventDefault();
        spin();
      } else if (e.key.toLowerCase() === "q") protest("left");
      else if (e.key.toLowerCase() === "p") protest("right");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const sideProps = (key) => ({
    side: SIDES[key],
    name: names[key],
    setName: (v) => setNames((n) => ({ ...n, [key]: v })),
    score: scores[key],
    photo: photos[key],
    spinning: spinning[key],
    onProtest: () => protest(key),
    onZoom: setZoom,
    winner: winner === key,
  });

  return (
    <div className="viewport">
      <div className={`stage ${shake ? "stage--shake" : ""}`} style={{ transform: `scale(${scale})` }}>
        <div className="wall" />
        <div className="floor" />

        <header className="topbar">
          <div className="logo">
            <span className="logo__main">PROTESTO!</span>
            <span className="logo__sub">Tribunal Kalinka</span>
          </div>
          <div className="round-pill">{round === 0 ? "Sessão aberta" : `Rodada ${round}`}</div>
        </header>

        <Side {...sideProps("left")} />
        <Side {...sideProps("right")} />

        <section className="bench" aria-label="Mesa do juiz">
          <Seal />
          <button className="gavel-btn" onClick={spin} disabled={!canSpin}>
            <Gavel />
            <span>{round === 0 ? "Sortear" : "Nova rodada"}</span>
          </button>

          <div className="timer">
            <div className={`timer__time ${remaining <= 10 && remaining > 0 && running ? "timer__time--hot" : ""}`}>
              {fmt(remaining)}
            </div>
            <div className="timer__row">
              <button className="chip chip--main" onClick={toggleTimer}>
                {running ? "Pausar" : "Falar"}
              </button>
              <button className="chip" onClick={() => pickDuration(duration)} aria-label="Reiniciar cronômetro">↺</button>
            </div>
            <div className="timer__row">
              {TIME_OPTIONS.map((s) => (
                <button key={s} className={`chip chip--small ${duration === s ? "chip--on" : ""}`} onClick={() => pickDuration(s)}>
                  {s}s
                </button>
              ))}
            </div>
          </div>

          <div className="verdict">
            <div className="verdict__label">Veredito</div>
            <div className="timer__row">
              <button className="chip chip--cereja" onClick={() => verdict("left")} disabled={phase !== "debate"}>
                ◀ Vence
              </button>
              <button className="chip chip--folha" onClick={() => verdict("right")} disabled={phase !== "debate"}>
                Vence ▶
              </button>
            </div>
          </div>
        </section>

        <div className="dialogue" aria-live="polite">
          <div className="dialogue__name">Juiz</div>
          <p className="dialogue__text">{dialogue}</p>
          <div className="dialogue__keys">Espaço: sortear · Q / P: protesto</div>
        </div>

        {shout && (
          <div className={`shout shout--${shout.side} shout--${shout.kind}`} key={shout.id}>
            <div className="shout__bubble">{shout.text}</div>
            {shout.kind === "verdict" && <div className="shout__name">{names[shout.side]}</div>}
          </div>
        )}

        {zoom && (
          <button className="lightbox" onClick={() => setZoom(null)} aria-label="Fechar foto ampliada">
            <img src={zoom} alt="Prova ampliada" />
          </button>
        )}
      </div>
    </div>
  );
}
