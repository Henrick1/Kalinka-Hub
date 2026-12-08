import { useEffect, useRef, useState } from "react";
import cereja from "./assets/cereja.webp";
import { PHOTOS, createBag, randomPhoto } from "./photos.js";
import * as sfx from "./sound.js";

const STAGE_W = 1280;
const STAGE_H = 720;

// Palavra do grito de protesto (o "Objection!" do jogo).
const SHOUT_WORD = "PROTESTO!";

const SIDES = {
  left: { key: "left", label: "Bancada Cereja", proof: "Prova A", className: "side--left" },
  right: { key: "right", label: "Bancada Folha", proof: "Prova B", className: "side--right" },
};

const MSG = {
  idle: "O Tribunal Kalinka está em sessão. Bata o martelo para sortear as provas!",
  spinning: "Ordem no tribunal! As provas estão sendo sorteadas...",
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

// Fala aparecendo letra por letra, com o "bip" de cada letra.
function useTypewriter(text) {
  const [shown, setShown] = useState("");
  useEffect(() => {
    let i = 0;
    setShown("");
    const id = setInterval(() => {
      i++;
      setShown(text.slice(0, i));
      if (i % 2 === 0 && text[i - 1] !== " ") sfx.blip();
      if (i >= text.length) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [text]);
  return [shown, shown.length === text.length];
}

function GavelIcon({ size = 58 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64">
      <g transform="rotate(-40 32 30)">
        <rect x="13" y="12" width="38" height="17" rx="4" fill="#7a3f1d" stroke="#2a1306" strokeWidth="3" />
        <rect x="9" y="14" width="7" height="13" rx="2" fill="#e8c46a" stroke="#2a1306" strokeWidth="2.5" />
        <rect x="48" y="14" width="7" height="13" rx="2" fill="#e8c46a" stroke="#2a1306" strokeWidth="2.5" />
        <rect x="29" y="29" width="7" height="30" rx="3" fill="#a5612f" stroke="#2a1306" strokeWidth="3" />
      </g>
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
          <stop offset="0" stopColor="#fff3b0" />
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
      <div className="evidence">
        <div className="evidence__tab">{side.proof}</div>
        <button
          className={`evidence__frame ${spinning ? "evidence__frame--spinning" : ""}`}
          onClick={() => onZoom(photo)}
          disabled={!photo || spinning}
          aria-label={photo ? `Ampliar ${side.proof}` : side.proof}
        >
          {photo ? (
            <>
              <img className="evidence__blur" src={photo} alt="" />
              <img className="evidence__photo" src={photo} alt={side.proof} />
            </>
          ) : (
            <span className="evidence__empty">?</span>
          )}
        </button>
      </div>

      <div className="desk">
        <div className="desk__top" />
        <div className="desk__front">
          <div className="plaque">
            <label className="plaque__name">
              <span className="visually-hidden">Nome da {side.label}</span>
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={22} placeholder={side.label} />
            </label>
            <span className="plaque__score" aria-label={`${score} pontos`}>{score}</span>
          </div>
          <div className={`desk__actions ${debating ? "" : "desk__actions--off"}`}>
            <button className="ds-btn ds-btn--protest" onClick={onProtest} disabled={!debating}>
              Protesto!
            </button>
            <button className="ds-btn ds-btn--win" onClick={onVictory} disabled={!debating}>
              Vitória
            </button>
          </div>
        </div>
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
  const [speaker, setSpeaker] = useState("Juiz");
  const [message, setMessage] = useState(PHOTOS.length < 2 ? MSG.empty : MSG.idle);
  const [shout, setShout] = useState(null); // { side, id }
  const [verdictBand, setVerdictBand] = useState(null); // { side, id }
  const [shake, setShake] = useState(false);
  const [zoom, setZoom] = useState(null);
  const [winner, setWinner] = useState(null);

  const [dialogue, dialogueDone] = useTypewriter(message);
  const canSpin = PHOTOS.length >= 2 && phase !== "spinning";

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

  const say = (who, text) => {
    setSpeaker(who);
    setMessage(text);
  };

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
    setPhase("spinning");
    setRound((r) => r + 1);
    say("Juiz", MSG.spinning);
    setSpinning({ left: true, right: true });

    const a = bag.current.draw();
    const b = bag.current.draw(a);
    spinSide("left", a, 20);
    spinSide("right", b, 27, () => {
      setPhase("debate");
      say("Juiz", `As provas foram apresentadas! ${names.left} defende a Prova A e ${names.right} defende a Prova B. Podem começar!`);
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
    say(names[key], "PROTESTO!");
  };

  const victory = (key) => {
    if (phase !== "debate") return;
    sfx.gavel();
    setShout(null);
    setScores((s) => ({ ...s, [key]: s[key] + 1 }));
    setWinner(key);
    setPhase("verdict");
    const next = { side: key, id: Date.now() };
    setVerdictBand(next);
    later(() => setVerdictBand((cur) => (cur === next ? null : cur)), 2400);
    say("Juiz", `O tribunal declara vitória de ${names[key]}! Bata o martelo para a próxima rodada.`);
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

  const lines = phase === "spinning" ? "neutral" : shout ? shout.side : null;

  return (
    <div className="viewport">
      <div className={`stage ${shake ? "stage--shake" : ""}`} style={{ transform: `scale(${scale})` }}>
        <div className="court" />
        {lines && <div className={`speedlines speedlines--${lines}`} />}

        <div className="crest" aria-hidden="true">
          <img src={cereja} alt="" />
        </div>

        <section className="judge" aria-label="Bancada do juiz">
          <button className="gavel" onClick={spin} disabled={!canSpin} aria-label={round === 0 ? "Sortear provas" : "Nova rodada"}>
            <GavelIcon />
          </button>
          <div className="judge__bench">
            <div className="nameplate">
              <span className="nameplate__title">Tribunal Kalinka</span>
              <span className="nameplate__round">{round === 0 ? "Sessão aberta" : `Rodada ${round}`}</span>
            </div>
          </div>
        </section>

        <Side {...sideProps("left")} />
        <Side {...sideProps("right")} />

        <div className="textbox" aria-live="polite">
          <div className="textbox__name">{speaker}</div>
          <p className="textbox__text">{dialogue}</p>
          {dialogueDone && <span className="textbox__next" aria-hidden="true" />}
        </div>

        {shout && (
          <div className={`shout shout--${shout.side}`} key={shout.id}>
            <div className="shout__flash" />
            <ShoutBubble side={shout.side} />
          </div>
        )}

        {verdictBand && (
          <div className="verdict" key={verdictBand.id}>
            <div className="verdict__kicker">Veredito</div>
            <div className="verdict__word">Vitória!</div>
            <div className="verdict__name">{names[verdictBand.side]}</div>
          </div>
        )}

        {zoom && (
          <button className="lightbox" onClick={() => setZoom(null)} aria-label="Fechar prova ampliada">
            <div className="lightbox__frame">
              <img src={zoom} alt="Prova ampliada" />
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
