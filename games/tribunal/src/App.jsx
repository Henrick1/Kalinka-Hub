import { useEffect, useMemo, useRef, useState } from "react";
import { PHOTOS, createBag, findPhoto, preparePhotos, randomPhoto } from "./photos.js";
import * as sfx from "./sound.js";
import Courtroom from "./Courtroom.jsx";
import ObjectionBurst from "../../../src/art/Objection.jsx";
import LOGO from "../../../src/art/court-kalinka-logo.webp";
import { useHost } from "./net/useHost.js";
import { SPLAT_MS, Splat } from "./Tomatoes.jsx";
import TomatoScene from "./TomatoScene.jsx";
import { JoinQR, LobbyPlayers, PlayersPanel } from "./net/Players.jsx";

const STAGE_W = 1280;
const STAGE_H = 720;
const DIALOGUE_HOLD_MS = 3500; // quanto tempo a fala fica na tela depois de terminar


// A primeira rodada é sempre a de teste: cai "Nicolas Alves" na esquerda e "Patrick Fornazza" na direita.
const FIRST_ROUND = ["Nicolas Alves", "Patrick Fornazza"];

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
  reveal: [
    "Silêncio no tribunal! O júri já decidiu... vamos ver quem recebeu mais acusações.",
    "Hora da verdade! Quem será que o povo mais acusou? Segurem as cadeiras.",
    "Abram os envelopes! Vamos contar as acusações, e eu já tô suando.",
  ],
  winner: [
    (n, a, b) => `${n} recebeu mais acusações! ${a} a ${b}. O povo falou, e o povo é cruel.`,
    (n, a, b) => `O júri apontou o dedo para ${n}! ${a} a ${b}. Alguém chama um advogado melhor.`,
    (n, a, b) => `${n} é o mais acusado da noite, ${a} a ${b}! Eu sempre desconfiei dessa cara.`,
  ],
  final: [
    (a, b) => `Último julgamento! Só sobraram ${a} e ${b}. Quem escapar hoje é o último inocente do tribunal.`,
    (a, b) => `Chegamos ao fim! ${a} contra ${b}, o último julgamento. Esquerda defende ${a}, direita defende ${b}.`,
  ],
  champion: [
    (n) => `Acabou! ${n} é o único que sobrou. Não é inocente, só teve sorte.`,
    (n) => `Fim do tribunal! ${n} escapou de todos os julgamentos. Eu continuo desconfiado.`,
  ],
  tie: [(a) => `Empate! ${a} a ${a}. Nem o júri consegue decidir quem é pior.`],
  nobody: ["Ninguém votou?! Que júri preguiçoso. Vou ter que decidir sozinho."],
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
  { keys: ["Espaço"], label: "Revelar acusações / nova rodada" },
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
function Evidence({ side, photo, spinning, fate, onZoom, tally, defender, splats, hit }) {
  return (
    <section className={`evidence ${side.className} ${fate ? `evidence--${fate}` : ""} ${hit ? "evidence--hit" : ""}`}>
      <div className="evidence__tab">{side.proof}</div>
      {defender && (
        <div className="evidence__defender" key={defender}>
          Defesa: <b>{defender}</b>
          {fate === "spared" && <span className="evidence__point">+1</span>}
        </div>
      )}

      <button
        className={`evidence__frame ${spinning ? "evidence__frame--spinning" : ""}`}
        onClick={() => onZoom(photo)}
        disabled={!photo || spinning || fate === "condemned"}
        aria-label={photo && !spinning ? `Ampliar foto de ${photo.name}` : side.proof}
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
              alt={spinning ? "" : photo.name}
              onError={(e) => {
                if (e.currentTarget.src !== photo.url) e.currentTarget.src = photo.url;
              }}
            />
            {/* durante a roleta o nome fica escondido (a foto fica borrada pelo CSS) para não dar spoiler */}
            {photo.name && <span className="evidence__name">{spinning ? "???" : photo.name}</span>}
          </>
        ) : (
          <span className="evidence__empty">?</span>
        )}
        {splats.length > 0 && (
          <span className="splats">
            {splats.map((s) => (
              <Splat key={s.id} s={s} />
            ))}
          </span>
        )}
        {tally && (
          <span className={`tally tally--${tally.state}`}>
            <b className="tally__n" key={tally.count}>
              {tally.count}
            </b>
            <span className="tally__label">{tally.count === 1 ? "acusação" : "acusações"}</span>
          </span>
        )}
        {tally?.state === "win" && <span className="tally__crown">Mais acusado</span>}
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
  const [practice, setPractice] = useState(false); // rodada de teste (Nicolas Alves x Patrick Fornazza): sem defensores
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
  const [alive, setAlive] = useState(PHOTOS.length); // quantos réus ainda podem ser sorteados
  const [final, setFinal] = useState(false); // último julgamento (só restam 2)
  // revelação das acusações: { shown: {left, right}, final: {left, right}, winner, done }
  const [reveal, setReveal] = useState(null);
  const result = useMemo(
    () => (reveal?.done ? { left: reveal.final.left, right: reveal.final.right, winner: reveal.winner } : null),
    [reveal]
  );
  // Tomates: voando pelo palco e manchas grudadas em cada card
  const [flying, setFlying] = useState([]);
  const [splats, setSplats] = useState({ left: [], right: [] });
  const [hit, setHit] = useState({ left: 0, right: 0 });
  const tomatoId = useRef(1);
  const throwTomato = ({ side, name }) => {
    const frame = document.querySelector(`.${SIDES[side].className} .evidence__frame`);
    const stage = frame?.closest(".stage");
    if (!frame || !stage) return;
    const f = frame.getBoundingClientRect();
    const st = stage.getBoundingClientRect();
    const k = st.width / STAGE_W;
    const lx = 70 + Math.random() * (f.width / k - 140);
    const ly = 90 + Math.random() * (f.height / k - 200);
    const t = {
      id: tomatoId.current++,
      side,
      name,
      lx,
      ly,
      x: (f.left - st.left) / k + lx,
      y: (f.top - st.top) / k + ly,
      sx: STAGE_W / 2 + (Math.random() - 0.5) * 520,
      sy: STAGE_H + 220,
      spin: (Math.random() < 0.5 ? -1 : 1) * (360 + Math.random() * 360),
    };
    setFlying((list) => [...list.slice(-16), t]);
    sfx.whoosh();
  };
  const landTomato = (t) => {
    setFlying((list) => list.filter((x) => x.id !== t.id));
    sfx.splat();
    const s = { id: t.id, x: t.lx, y: t.ly, name: t.name, rot: Math.random() * 360, size: 180 + Math.random() * 70 };
    setSplats((all) => ({ ...all, [t.side]: [...all[t.side].slice(-14), s] }));
    setHit((h) => ({ ...h, [t.side]: t.id }));
    later(() => setHit((h) => (h[t.side] === t.id ? { ...h, [t.side]: 0 } : h)), 300);
    later(() => setSplats((all) => ({ ...all, [t.side]: all[t.side].filter((x) => x.id !== s.id) })), SPLAT_MS);
  };

  const host = useHost({
    n: round,
    practice,
    phase,
    left: phase === "debate" ? accused.left : null,
    right: phase === "debate" ? accused.right : null,
    verdict,
    closed: !!reveal,
    result,
  }, { onTomato: throwTomato });
  const totalVotes = host.tally.left + host.tally.right;
  const canReveal = phase === "debate" && !verdict && !reveal && host.players.length > 0;

  const [dialogue, dialogueDone] = useTypewriter(message);
  const canSpin = alive >= 2 && phase !== "spinning";
  const over = alive < 2 && PHOTOS.length >= 2; // só sobrou um: fim do tribunal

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
    if (!dialogueDone || phase !== "debate" || PHOTOS.length < 2 || over) return;
    const id = setTimeout(() => setBoxVisible(false), DIALOGUE_HOLD_MS);
    return () => clearTimeout(id);
  }, [dialogueDone, phase, message, over]);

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
      setPhotos((p) => ({ ...p, [key]: randomPhoto(bag.current.alive()) }));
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
    setReveal(null);
    setZoom(null);
    setFlying([]);
    setSplats({ left: [], right: [] });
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
    const isPractice = round === 0 && !!ex1 && !!ex2;
    const isFinal = !isPractice && bag.current.size() === 2;
    setPractice(isPractice);
    setFinal(isFinal);
    setAccused({ left: a.name, right: b.name });
    if (isFinal) {
      sfx.fanfare();
      say("Juiz", "Atenção, tribunal! Só restam dois réus...");
    }
    spinSide("left", a, 20);
    spinSide("right", b, 27, () => {
      setPhase("debate");
      say("Juiz", isFinal ? pickLine("final")(a.name, b.name) : MSG.debate(a.name, b.name));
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
  // O condenado sai do jogo de vez; quem foi poupado pode voltar a ser sorteado.
  // Na rodada de teste ninguém sai do jogo.
  const condemn = (key) => {
    if (phase !== "debate" || verdict) return;
    setVerdict(key);
    if (!practice) {
      bag.current.remove(photos[key]);
      setAlive(bag.current.size());
      if (bag.current.size() === 1) {
        const survivor = photos[key === "left" ? "right" : "left"];
        later(() => say("Juiz", pickLine("champion")(survivor.name)), 2600);
      }
    }
    setReveal(null);
    setShout(null);
    setZoom(null);
    setBoxVisible(false);
    sfx.verdict();
    setShake(true);
    later(() => setShake(false), 500);
    later(() => sfx.trapdoor(), 1100);
  };

  // Revela com suspense quem recebeu mais acusações (votos dos celulares).
  // Os dois contadores sobem juntos, param no empate, o coração bate e o maior dispara.
  const revealVotes = () => {
    if (!canReveal) return;
    const final = { ...host.tally };
    const low = Math.min(final.left, final.right);
    const high = Math.max(final.left, final.right);
    const winner = final.left === final.right ? (high === 0 ? null : "tie") : final.left > final.right ? "left" : "right";
    setShout(null);
    setZoom(null);
    setReveal({ shown: { left: 0, right: 0 }, final, winner, done: false });
    say("Juiz", pickLine("reveal"));

    // rufar de tambor até o fim
    let drumming = true;
    const roll = () => {
      if (!drumming) return;
      sfx.drum();
      later(roll, 75);
    };
    later(roll, 300);

    const show = (left, right) => setReveal((r) => r && { ...r, shown: { left, right } });
    let t = 2600;
    const stepA = Math.max(1, Math.ceil(low / 8));
    let n = 0;
    let s = 0;
    while (n < low) {
      n = Math.min(low, n + stepA);
      const v = n;
      const i = s++;
      later(() => {
        show(v, v);
        sfx.count(i);
      }, t);
      t += 520;
    }
    if (winner === "left" || winner === "right") {
      // pausa dramática no empate antes do lado mais acusado disparar
      t += 300;
      later(() => sfx.heartbeat(), t);
      later(() => sfx.heartbeat(), t + 800);
      t += 1700;
      const stepB = Math.max(1, Math.ceil((high - low) / 8));
      let m = low;
      while (m < high) {
        m = Math.min(high, m + stepB);
        const v = m;
        const i = s++;
        later(() => {
          show(winner === "left" ? v : low, winner === "right" ? v : low);
          sfx.count(i);
        }, t);
        t += 300;
      }
    }
    t += 500;
    later(() => {
      drumming = false;
      setReveal((r) => r && { ...r, shown: final, done: true });
      if (winner === "left" || winner === "right") {
        sfx.fanfare();
        setShake(true);
        later(() => setShake(false), 500);
        say("Juiz", pickLine("winner")(accused[winner], high, low));
      } else if (winner === "tie") {
        sfx.verdict();
        say("Juiz", pickLine("tie")(high));
      } else {
        say("Juiz", pickLine("nobody"));
      }
    }, t);
  };

  // Espaço e martelo: no debate, primeiro revelam as acusações; depois, nova rodada.
  const gavelAction = () => {
    if (reveal && !reveal.done) return;
    if (canReveal) revealVotes();
    else spin();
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
        gavelAction();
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

  const tallyOf = (key) => {
    if (!reveal) return null;
    const other = key === "left" ? "right" : "left";
    let state = "count";
    if (reveal.done) state = reveal.winner === key ? "win" : reveal.winner === other ? "lose" : "tie";
    return { count: reveal.shown[key], state };
  };
  const fateOf = (key) => (!verdict ? null : verdict === key ? "condemned" : "spared");
  const lines = phase === "spinning" ? "neutral" : shout ? shout.side : null;

  return (
    <div className="viewport">
      <div className={`stage ${shake ? "stage--shake" : ""}`} style={{ transform: `scale(${scale})` }}>
        <Courtroom />
        {lines && <div className={`speedlines speedlines--${lines}`} />}
        {verdict && <div className="verdict-flash" key={verdict} />}

        {final && (
          <div className={`final ${phase === "spinning" ? "final--intro" : ""}`} key={round}>
            <div className="final__text">Último julgamento</div>
          </div>
        )}

        {reveal && <div className={`reveal-dim ${reveal.done ? "reveal-dim--done" : ""}`} />}

        {["left", "right"].map((key) => (
          <Evidence
            key={key}
            side={SIDES[key]}
            photo={photos[key]}
            spinning={spinning[key]}
            fate={fateOf(key)}
            onZoom={setZoom}
            tally={tallyOf(key)}
            defender={phase === "debate" ? host.players.find((p) => p.id === host.defenders[key])?.name : null}
            splats={splats[key]}
            hit={hit[key]}
          />
        ))}

        <div className="judge">
          <button
            className="gavel"
            onClick={gavelAction}
            disabled={!canSpin || (reveal && !reveal.done)}
            aria-label={over ? "Fim do tribunal" : canReveal ? "Revelar acusações" : round === 0 ? "Sortear acusados" : "Nova rodada"}
          >
            <GavelIcon />
          </button>
          <div className="judge__label">{over ? "Fim" : canReveal ? "Revelar" : round === 0 ? "Sortear" : "Nova rodada"}</div>
          {phase === "debate" && host.players.length > 0 && !verdict && (
            <div className="judge__votes" key={totalVotes}>
              {totalVotes} {totalVotes === 1 ? "voto" : "votos"}
            </div>
          )}
        </div>

        <div className={`textbox ${boxVisible ? "" : "textbox--hidden"}`} aria-live="polite">
          <div className="textbox__name">{speaker}</div>
          <p className="textbox__text">{dialogue}</p>
          {dialogueDone && <span className="textbox__next" aria-hidden="true" />}
        </div>

        <TomatoScene flying={flying} onLand={landTomato} />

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
