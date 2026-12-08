import { useEffect, useRef, useState } from "react";
import { PHOTOS, createBag, randomPhoto } from "./photos.js";
import * as sfx from "./sound.js";

const STAGE_W = 1280;
const STAGE_H = 720;
const TALK_SECONDS = 60;

// Palavra do grito de protesto (o "Objection!" do jogo).
const SHOUT_WORD = "PROTESTO!";

const SIDES = {
  left: { key: "left", label: "Bancada Cereja", proof: "Prova A", className: "side--left" },
  right: { key: "right", label: "Bancada Folha", proof: "Prova B", className: "side--right" },
};

const MSG = {
  idle: "O Tribunal Kalinka está em sessão. Bata o martelo para sortear as provas.",
  spinning: "Ordem no tribunal! As provas estão sendo sorteadas…",
  timeUp: "Tempo esgotado. A palavra passa para a outra bancada.",
  empty: "Não há provas suficientes. Coloque pelo menos 2 fotos na pasta games/tribunal/fotos/.",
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

// Fala do juiz aparecendo letra por letra.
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
    }, 20);
    return () => clearInterval(id);
  }, [text]);
  return shown;
}

const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

function GavelIcon({ size = 54 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-45 30 26)">
        <rect x="14" y="14" width="32" height="14" rx="3" />
        <path d="M20 14v14M40 14v14" />
        <path d="M30 28v26" />
      </g>
      <path d="M34 56h22M38 50h14" />
    </svg>
  );
}

// Balão serrilhado do PROTESTO!, com o rabicho apontando para quem protestou.
function ShoutBubble({ side }) {
  const tail = side === "left" ? "95,330 40,420 170,318" : "665,330 720,420 590,318";
  return (
    <svg className="shout__svg" viewBox="0 0 760 430" aria-hidden="true">
      <defs>
        <linearGradient id="shout-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9a8" />
          <stop offset=".45" stopColor="#ff9a3c" />
          <stop offset="1" stopColor="#e0263f" />
        </linearGradient>
      </defs>
      <polygon
        className="shout__bubble"
        points="60,70 150,38 170,8 250,40 330,4 380,36 470,6 520,42 610,20 640,60 730,58 700,130 750,180 700,232 742,300 650,300 620,340 520,318 440,352 380,320 290,350 230,318 140,340 110,300 20,300 56,236 8,180 60,128 22,70"
      />
      <polygon className="shout__bubble" points={tail} />
      <text x="380" y="222" textAnchor="middle" textLength="610" lengthAdjust="spacingAndGlyphs" className="shout__word" transform="skewX(-8) translate(32 0)">
        {SHOUT_WORD}
      </text>
    </svg>
  );
}

function Side({ side, name, setName, score, photo, spinning, phase, winner, onProtest, onVictory, onZoom }) {
  const debating = phase === "debate";
  return (
    <section className={`side ${side.className} ${winner ? "side--winner" : ""}`}>
      <button
        className={`frame ${spinning ? "frame--spinning" : ""}`}
        onClick={() => onZoom(photo)}
        disabled={!photo || spinning}
        aria-label={photo ? `Ampliar ${side.proof}` : side.proof}
      >
        {photo ? (
          <>
            <img className="frame__blur" src={photo} alt="" />
            <img className="frame__photo" src={photo} alt={side.proof} />
          </>
        ) : (
          <span className="frame__empty">{side.proof}</span>
        )}
      </button>

      <div className="side__meta">
        <span className="side__dot" aria-hidden="true" />
        <label className="side__name">
          <span className="visually-hidden">Nome da {side.label}</span>
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={24} placeholder={side.label} />
        </label>
        <span className="side__proof">{side.proof}</span>
        <span className="side__score" aria-label={`${score} pontos`}>{score}</span>
      </div>

      <div className={`side__actions ${debating ? "" : "side__actions--hidden"}`}>
        <button className="btn btn--protest" onClick={onProtest} tabIndex={debating ? 0 : -1}>
          Protesto!
        </button>
        <button className="btn btn--ghost" onClick={onVictory} tabIndex={debating ? 0 : -1}>
          Vitória
        </button>
      </div>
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
  const [shout, setShout] = useState(null); // { side, id }
  const [verdictBand, setVerdictBand] = useState(null); // { side, id }
  const [shake, setShake] = useState(false);
  const [zoom, setZoom] = useState(null);
  const [winner, setWinner] = useState(null);
  const [remaining, setRemaining] = useState(TALK_SECONDS);
  const [running, setRunning] = useState(false);

  const dialogue = useTypewriter(message);
  const canSpin = PHOTOS.length >= 2 && phase !== "spinning";

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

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
    setVerdictBand(null);
    setWinner(null);
    setRunning(false);
    setRemaining(TALK_SECONDS);
    setPhase("spinning");
    setRound((r) => r + 1);
    setMessage(MSG.spinning);
    setSpinning({ left: true, right: true });

    const a = bag.current.draw();
    const b = bag.current.draw(a);
    spinSide("left", a, 20);
    spinSide("right", b, 27, () => {
      setPhase("debate");
      setMessage(`Provas apresentadas. ${names.left} defende a prova A e ${names.right} a prova B. A palavra está com as bancadas.`);
    });
  };

  const protest = (key) => {
    if (phase !== "debate") return;
    const next = { side: key, id: Date.now() };
    sfx.protest();
    setShout(next);
    setShake(true);
    later(() => setShake(false), 500);
    later(() => setShout((cur) => (cur === next ? null : cur)), 1400);
    setMessage(`${names[key]}: Protesto!`);
  };

  const victory = (key) => {
    if (phase !== "debate") return;
    sfx.gavel();
    setRunning(false);
    setShout(null);
    setScores((s) => ({ ...s, [key]: s[key] + 1 }));
    setWinner(key);
    setPhase("verdict");
    const next = { side: key, id: Date.now() };
    setVerdictBand(next);
    later(() => setVerdictBand((cur) => (cur === next ? null : cur)), 2200);
    setMessage(`O tribunal decide a favor de ${names[key]}. Bata o martelo para a próxima rodada.`);
  };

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
    if (remaining === 0) setRemaining(TALK_SECONDS);
    setRunning((r) => !r);
  };
  const resetTimer = () => {
    setRunning(false);
    setRemaining(TALK_SECONDS);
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
    phase,
    winner: winner === key,
    onProtest: () => protest(key),
    onVictory: () => victory(key),
    onZoom: setZoom,
  });

  const debating = phase === "debate";
  const timerHot = running && remaining <= 10;

  return (
    <div className="viewport">
      <div className={`stage ${shake ? "stage--shake" : ""}`} style={{ transform: `scale(${scale})` }}>
        <div className="room" />

        <header className="title">
          <span className="title__rule" />
          <div>
            <h1 className="title__name">Tribunal Kalinka</h1>
            <div className="title__round">{round === 0 ? "Sessão aberta" : `Rodada ${round}`}</div>
          </div>
          <span className="title__rule" />
        </header>

        <Side {...sideProps("left")} />
        <Side {...sideProps("right")} />

        <section className="bench" aria-label="Mesa do juiz">
          <button className="gavel" onClick={spin} disabled={!canSpin} aria-label={round === 0 ? "Sortear provas" : "Nova rodada"}>
            <GavelIcon />
          </button>
          <div className="gavel__label">{round === 0 ? "Sortear" : "Nova rodada"}</div>

          <div className={`timer ${debating ? "" : "timer--hidden"}`}>
            <div className={`timer__time ${timerHot ? "timer__time--hot" : ""}`}>{fmt(remaining)}</div>
            <div className="timer__controls">
              <button className="icon-btn" onClick={toggleTimer} aria-label={running ? "Pausar cronômetro" : "Iniciar cronômetro"} tabIndex={debating ? 0 : -1}>
                {running ? (
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="3" y="2" width="4" height="12" rx="1" /><rect x="9" y="2" width="4" height="12" rx="1" /></svg>
                ) : (
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2l10 6-10 6z" /></svg>
                )}
              </button>
              <button className="icon-btn" onClick={resetTimer} aria-label="Reiniciar cronômetro" tabIndex={debating ? 0 : -1}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 8a5 5 0 1 0 1.6-3.7" /><path d="M3 2v3h3" /></svg>
              </button>
            </div>
          </div>
        </section>

        <div className="dialogue" aria-live="polite">
          <div className="dialogue__name">Juiz</div>
          <p className="dialogue__text">{dialogue}</p>
        </div>

        {shout && (
          <div className={`shout shout--${shout.side}`} key={shout.id}>
            <div className="shout__flash" />
            <ShoutBubble side={shout.side} />
          </div>
        )}

        {verdictBand && (
          <div className="verdict" key={verdictBand.id}>
            <div className="verdict__band">
              <div className="verdict__kicker">Veredito</div>
              <div className="verdict__name">{names[verdictBand.side]}</div>
            </div>
          </div>
        )}

        {zoom && (
          <button className="lightbox" onClick={() => setZoom(null)} aria-label="Fechar prova ampliada">
            <img src={zoom} alt="Prova ampliada" />
          </button>
        )}
      </div>
    </div>
  );
}
