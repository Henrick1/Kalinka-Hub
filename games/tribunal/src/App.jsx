import { useEffect, useRef, useState } from "react";
import { PHOTOS, createBag, findPhoto, preparePhotos, randomPhoto } from "./photos.js";
import * as sfx from "./sound.js";
import Courtroom from "./Courtroom.jsx";
import ObjectionBurst from "../../../src/art/Objection.jsx";
import LOGO from "../../../src/art/court-kalinka-logo.webp";
import { useHost } from "./net/useHost.js";
import { JoinQR, LobbyPlayers, PlayersPanel } from "./net/Players.jsx";

const STAGE_W = 1280;
const STAGE_H = 720;
const DIALOGUE_HOLD_MS = 3500; // quanto tempo a fala fica na tela depois de terminar


// A primeira rodada é sempre o exemplo: cai "Exemplo 1" na esquerda e "Exemplo 2" na direita.
const FIRST_ROUND = ["Exemplo 1", "Exemplo 2"];

const SIDES = {
  left: { key: "left", proof: "Acusado 1", className: "side--left" },
  right: { key: "right", proof: "Acusado 2", className: "side--right" },
};

// Falas do juiz: cada rodada sorteia uma frase diferente (sem repetir a anterior).
// a = acusado da esquerda, b = acusado da direita.
const LINES = {
  spinning: [
    "Ordem no tribunal! Alguém aqui vai sair condenado e eu já tô torcendo.",
    "Silêncio! Estou sorteando os réus com toda a imparcialidade de um juiz que não dormiu.",
    "Tragam os acusados! E alguém traz um café pra mim também.",
    "Rodando a roleta da justiça... que Deus tenha piedade, porque eu não vou ter.",
    "Sorteando os réus. Quem tiver culpa no cartório, pode ir confessando.",
    "Atenção! A justiça é cega, mas o sorteio tá de olho em vocês.",
    "Embaralhando os suspeitos... ninguém sai até eu terminar meu lanche.",
  ],
  debate: [
    (a, b) => `${a} contra ${b}! Esquerda defende ${a}, direita defende ${b}. Sem chorar depois.`,
    (a, b) => `Hoje no banco dos réus: ${a} e ${b}. Esquerda fica com ${a}, direita com ${b}. Que vença o menos pior.`,
    (a, b) => `${a} na esquerda, ${b} na direita. Eu sinceramente não confio em nenhum dos dois.`,
    (a, b) => `Esquerda defende ${a}, direita defende ${b}. Advogado bom é advogado que grita, então gritem!`,
    (a, b) => `O tribunal chama ${a} e ${b}! Esquerda com ${a}, direita com ${b}. Mintam com convicção.`,
    (a, b) => `${a} versus ${b}. Esquerda defende ${a}, direita defende ${b}. Eu já decidi, mas finjam que não.`,
    (a, b) => `Que caso! Esquerda defende ${a}, direita defende ${b}. Quem perder lava a louça do tribunal.`,
    (a, b) => `${a} e ${b} se apresentam ao tribunal. Esquerda com ${a}, direita com ${b}. Provas? Pra quê provas?`,
  ],
  empty: "Cadê os réus?! Coloque pelo menos 2 fotos em games/tribunal/fotos/ ou eu condeno o tribunal inteiro.",
};

const lastLine = {};
function pickLine(kind) {
  const list = LINES[kind];
  let i = Math.floor(Math.random() * list.length);
  if (list.length > 1 && i === lastLine[kind]) i = (i + 1) % list.length;
  lastLine[kind] = i;
  return list[i];
}

const MSG = {
  spinning: () => pickLine("spinning"),
  debate: (a, b) => pickLine("debate")(a, b),
  empty: LINES.empty,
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
    if (!text) return;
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
  return [shown, !!text && shown.length === text.length];
}

function GavelIcon({ size = 54 }) {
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

// Comandos do jogo (aparecem só na gaveta aberta com a seta ↑).
const COMMANDS = [
  { keys: ["Espaço"], label: "Nova rodada" },
  { keys: ["←"], label: "Condenar o acusado 1" },
  { keys: ["→"], label: "Condenar o acusado 2" },
  { keys: ["Q"], label: "Objection! do acusado 1" },
  { keys: ["P"], label: "Objection! do acusado 2" },
  { keys: ["Clique"], label: "Ampliar a foto" },
  { keys: ["J"], label: "Jogadores, pontos e votação" },
  { keys: ["↑"], label: "Abrir / fechar os comandos" },
];

function CommandDrawer({ open }) {
  return (
    <aside className={`drawer ${open ? "drawer--open" : ""}`} aria-hidden={!open}>
      <div className="drawer__handle" />
      <h2 className="drawer__title">Comandos</h2>
      <ul className="drawer__list">
        {COMMANDS.map((c) => (
          <li key={c.label} className="drawer__item">
            <span className="drawer__keys">
              {c.keys.map((k) => (
                <kbd key={k} className="drawer__key">
                  {k}
                </kbd>
              ))}
            </span>
            <span className="drawer__label">{c.label}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

// Tela inicial: fundo azul da capa com raios girando, linhas de ação e o logo do jogo.
function TitleScreen({ leaving, onStart, host }) {
  return (
    <div className={`title ${leaving ? "title--leaving" : ""}`}>
      <button className="title__start" onClick={onStart} aria-label="Começar" />
      <span className="title__rays" />
      <span className="title__lines" />
      <span className="title__glow" />
      <span className="title__drape" />
      <span className="title__floor" />
      <img className="title__logo" src={LOGO} alt="Court Kalinka" draggable="false" />
      <JoinQR code={host.code} className="title__qr" />
      <LobbyPlayers players={host.players} online={host.online} />
    </div>
  );
}

// fate: "condemned" (o lado executado), "spared" (o outro) ou null
function Evidence({ side, photo, spinning, fate, onZoom, votes }) {
  return (
    <section className={`evidence ${side.className} ${fate ? `evidence--${fate}` : ""}`}>
      <div className="evidence__tab">{side.proof}</div>
      {votes != null && (
        <div className="evidence__votes" key={votes}>
          {votes} {votes === 1 ? "voto" : "votos"}
        </div>
      )}
      <button
        className={`evidence__frame ${spinning ? "evidence__frame--spinning" : ""}`}
        onClick={() => onZoom(photo)}
        disabled={!photo || spinning || fate === "condemned"}
        aria-label={photo ? `Ampliar foto de ${photo.name}` : side.proof}
      >
        {photo ? (
          <>
            {photo.bg ? (
              <img className="evidence__bg" src={photo.bg} alt="" onError={(e) => (e.currentTarget.style.display = "none")} />
            ) : (
              <img className="evidence__blur" src={photo.show || photo.url} alt="" />
            )}
            <img
              className="evidence__photo"
              src={photo.show || photo.url}
              alt={photo.name}
              onError={(e) => {
                if (e.currentTarget.src !== photo.url) e.currentTarget.src = photo.url;
              }}
            />
            {photo.name && <span className="evidence__name">{photo.name}</span>}
          </>
        ) : (
          <span className="evidence__empty">?</span>
        )}
        {fate === "condemned" && (
          <span className="evidence__stamp" aria-hidden="true">
            CULPADO
          </span>
        )}
      </button>
    </section>
  );
}

export default function App() {
  const scale = useStageScale();
  const bag = useRef(createBag(PHOTOS));
  const timers = useRef([]);

  const [photos, setPhotos] = useState({ left: null, right: null });
  const [spinning, setSpinning] = useState({ left: false, right: false });
  const [phase, setPhase] = useState("idle"); // idle | spinning | debate
  const [round, setRound] = useState(0);
  const [speaker, setSpeaker] = useState("Juiz");
  const [message, setMessage] = useState(PHOTOS.length < 2 ? MSG.empty : "");
  const [boxVisible, setBoxVisible] = useState(PHOTOS.length < 2);
  const [shout, setShout] = useState(null); // { side, id }
  const [shake, setShake] = useState(false);
  const [zoom, setZoom] = useState(null);
  const [verdict, setVerdict] = useState(null); // "left" | "right"
  const [drawer, setDrawer] = useState(false);
  const [screen, setScreen] = useState("title"); // title | leaving | game
  const [panel, setPanel] = useState(false);
  const [accused, setAccused] = useState({ left: null, right: null });
  const host = useHost({
    n: round,
    phase,
    left: phase === "debate" ? accused.left : null,
    right: phase === "debate" ? accused.right : null,
    verdict,
  });
  const showVotes = phase === "debate" && host.players.length > 0;

  const [dialogue, dialogueDone] = useTypewriter(message);
  const canSpin = PHOTOS.length >= 2 && phase !== "spinning";

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    preparePhotos();
  }, []);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

  const say = (who, text) => {
    setSpeaker(who);
    setMessage(text);
    setBoxVisible(true);
  };

  // A caixa de diálogo some sozinha depois que a fala do resultado termina.
  useEffect(() => {
    if (!dialogueDone || phase !== "debate" || PHOTOS.length < 2) return;
    const id = setTimeout(() => setBoxVisible(false), DIALOGUE_HOLD_MS);
    return () => clearTimeout(id);
  }, [dialogueDone, phase, message]);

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
    setVerdict(null);
    setZoom(null);
    setPhase("spinning");
    setRound((r) => r + 1);
    say("Juiz", MSG.spinning());
    setSpinning({ left: true, right: true });

    const [ex1, ex2] = FIRST_ROUND.map(findPhoto);
    let a, b;
    if (round === 0 && ex1 && ex2) {
      a = ex1;
      b = ex2;
      bag.current.skip(a, b);
    } else {
      a = bag.current.draw();
      b = bag.current.draw(a);
    }
    setAccused({ left: a.name, right: b.name });
    spinSide("left", a, 20);
    spinSide("right", b, 27, () => {
      setPhase("debate");
      say("Juiz", MSG.debate(a.name, b.name));
    });
  };

  const protest = (key) => {
    if (phase !== "debate" || verdict) return;
    const next = { side: key, id: Date.now() };
    sfx.protest();
    setShout(next);
    setShake(true);
    later(() => setShake(false), 500);
    later(() => setShout((cur) => (cur === next ? null : cur)), 1400);
  };

  // Veredito: o lado escolhido é condenado e executado (cai pelo alçapão).
  const condemn = (key) => {
    if (phase !== "debate" || verdict) return;
    setVerdict(key);
    setShout(null);
    setZoom(null);
    setBoxVisible(false);
    sfx.verdict();
    setShake(true);
    later(() => setShake(false), 500);
    later(() => sfx.trapdoor(), 1100);
  };

  // Sai da tela inicial e já começa a primeira rodada.
  const start = () => {
    if (screen !== "title") return;
    sfx.verdict();
    setScreen("leaving");
    later(() => {
      setScreen("game");
      if (PHOTOS.length >= 2) spin();
    }, 650);
  };

  // Atalhos: Espaço sorteia, Q e P dão protesto, setas ← e → condenam um lado.
  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space" || e.key.startsWith("Arrow")) e.preventDefault();
      if (e.repeat) return;
      if (screen !== "game") {
        if (e.code === "Space" || e.key === "Enter") start();
        return;
      }
      if (e.code === "Space") {
        e.preventDefault();
        // tira o foco de botões para o Espaço não "clicar" neles também
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
        spin();
      } else if (e.key.toLowerCase() === "j") {
        setPanel((v) => !v);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setDrawer((d) => !d);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setDrawer(false);
      } else if (e.key.toLowerCase() === "q") protest("left");
      else if (e.key.toLowerCase() === "p") protest("right");
      else if (e.key === "ArrowLeft") {
        e.preventDefault();
        condemn("left");
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        condemn("right");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const fateOf = (key) => (!verdict ? null : verdict === key ? "condemned" : "spared");
  const lines = phase === "spinning" ? "neutral" : shout ? shout.side : null;

  return (
    <div className="viewport">
      <div className={`stage ${shake ? "stage--shake" : ""}`} style={{ transform: `scale(${scale})` }}>
        <Courtroom />
        {lines && <div className={`speedlines speedlines--${lines}`} />}
        {verdict && <div className="verdict-flash" key={verdict} />}

        <Evidence side={SIDES.left} photo={photos.left} spinning={spinning.left} fate={fateOf("left")} onZoom={setZoom} votes={showVotes ? host.tally.left : null} />
        <Evidence side={SIDES.right} photo={photos.right} spinning={spinning.right} fate={fateOf("right")} onZoom={setZoom} votes={showVotes ? host.tally.right : null} />

        <div className="judge">
          <button className="gavel" onClick={spin} disabled={!canSpin} aria-label={round === 0 ? "Sortear acusados" : "Nova rodada"}>
            <GavelIcon />
          </button>
          <div className="judge__label">{round === 0 ? "Sortear" : "Nova rodada"}</div>
        </div>

        <div className={`textbox ${boxVisible ? "" : "textbox--hidden"}`} aria-live="polite">
          <div className="textbox__name">{speaker}</div>
          <p className="textbox__text">{dialogue}</p>
          {dialogueDone && <span className="textbox__next" aria-hidden="true" />}
        </div>

        {shout && (
          <div className={`shout shout--${shout.side}`} key={shout.id}>
            <div className="shout__flash" />
            <ObjectionBurst className="shout__svg" tail={shout.side} />
          </div>
        )}

        <CommandDrawer open={drawer} />

        <PlayersPanel open={panel} host={host} onClose={() => setPanel(false)} />

        {screen !== "game" && <TitleScreen leaving={screen === "leaving"} onStart={start} host={host} />}

        {zoom && (
          <button className="lightbox" onClick={() => setZoom(null)} aria-label="Fechar foto ampliada">
            <div className="lightbox__frame">
              <img src={zoom.url} alt={zoom.name} />
              {zoom.name && <div className="lightbox__name">{zoom.name}</div>}
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
