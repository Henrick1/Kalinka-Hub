// Tela do celular: entrar no jogo com um nome, votar entre os dois acusados
// (quem não está debatendo). Não mostra placar. A TV é quem manda no estado.
import { useEffect, useRef, useState } from "react";
import { cleanCode, cleanName, newId, openRoom } from "../net/room.js";
import { Tomato } from "../Tomatoes.jsx";
import { PHOTOS } from "../photos.js";
import EMBLEM from "../../../../src/art/cereja-tribunal.svg";

const store = {
  get: (k) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* sem armazenamento */
    }
  },
};

const myId = (() => {
  let id = store.get("ck-id");
  if (!id) {
    id = newId();
    store.set("ck-id", id);
  }
  return id;
})();

const photoOf = (name) => PHOTOS.find((p) => p.name === name);

function CodeForm({ onCode }) {
  const [value, setValue] = useState("");
  return (
    <form
      className="card"
      onSubmit={(e) => {
        e.preventDefault();
        if (cleanCode(value).length === 4) onCode(cleanCode(value));
      }}
    >
      <label className="card__label" htmlFor="code">
        Código da sala
      </label>
      <input
        id="code"
        className="input input--code"
        value={value}
        onChange={(e) => setValue(cleanCode(e.target.value))}
        placeholder="ABCD"
        autoComplete="off"
        autoCapitalize="characters"
        inputMode="text"
      />
      <button className="btn" disabled={cleanCode(value).length !== 4}>
        Continuar
      </button>
    </form>
  );
}

function NameForm({ initial, onJoin }) {
  const [value, setValue] = useState(initial || "");
  const name = cleanName(value);
  return (
    <form
      className="card"
      onSubmit={(e) => {
        e.preventDefault();
        if (name) onJoin(name);
      }}
    >
      <label className="card__label" htmlFor="name">
        Seu nome
      </label>
      <input
        id="name"
        className="input"
        value={value}
        maxLength={18}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Como te chamam?"
        autoComplete="nickname"
      />
      <button className="btn" disabled={!name}>
        Entrar no jogo
      </button>
    </form>
  );
}

function VoteButton({ side, name, chosen, onVote }) {
  const photo = photoOf(name);
  return (
    <button className={`vote vote--${side} ${chosen ? "vote--chosen" : ""}`} onClick={onVote}>
      <span className="vote__tab">{side === "left" ? "Acusado 1" : "Acusado 2"}</span>
      <span className="vote__photo">{photo ? <img src={photo.url} alt="" /> : <span className="vote__q">?</span>}</span>
      <span className="vote__name">{name}</span>
      {chosen && <span className="vote__check">Seu voto</span>}
    </button>
  );
}

// Jogar tomate num acusado (quem não está defendendo, durante o debate).
function TomatoBar({ round, onThrow }) {
  const [cool, setCool] = useState(false);
  const [shots, setShots] = useState([]);
  const fire = (side) => {
    if (cool) return;
    onThrow(side);
    navigator.vibrate?.(18);
    const id = Date.now();
    setShots((s) => [...s.slice(-4), { id, side }]);
    setTimeout(() => setShots((s) => s.filter((x) => x.id !== id)), 700);
    setCool(true);
    setTimeout(() => setCool(false), 750);
  };
  return (
    <div className="tomatoes">
      <p className="tomatoes__title">Jogue tomates!</p>
      <div className="tomatoes__row">
        {["left", "right"].map((side) => (
          <button key={side} className={`toss toss--${side}`} disabled={cool} onClick={() => fire(side)}>
            <Tomato className="toss__tomato" />
            <span className="toss__name">{round[side]}</span>
            {shots
              .filter((s) => s.side === side)
              .map((s) => (
                <Tomato key={s.id} className="toss__shot" />
              ))}
          </button>
        ))}
      </div>
    </div>
  );
}

function Round({ state, me }) {
  const { round, votes } = state;
  const defending = state.defenders?.left === me.id ? "left" : state.defenders?.right === me.id ? "right" : null;
  const [pending, setPending] = useState(null);
  const confirmed = votes?.[me.id];
  const myVote = round.open ? pending || confirmed : confirmed;

  useEffect(() => setPending(null), [round.n]);

  if (round.phase === "spinning") return <p className="status status--big">Sorteando os acusados…</p>;
  if (round.phase !== "debate" || !round.left) return <p className="status status--big">Aguardando a próxima rodada</p>;

  if (round.verdict) {
    const condemned = round[round.verdict];
    return (
      <div className="result">
        <div className="result__stamp">CULPADO</div>
        <div className="result__name">{condemned}</div>
        {defending &&
          (defending === round.verdict ? (
            <p className="status">Seu acusado foi condenado. Sem ponto desta vez.</p>
          ) : (
            <p className="status status--win">{round[defending]} sobreviveu! +1 ponto pra você.</p>
          ))}
        {myVote && <p className="status">Você votou em {round[myVote]}.</p>}
      </div>
    );
  }

  if (round.result) {
    const { winner, left, right } = round.result;
    return (
      <div className="result">
        {winner === "left" || winner === "right" ? (
          <>
            <div className="result__title">Mais acusado</div>
            <div className="result__name">{round[winner]}</div>
            <p className="status">
              {Math.max(left, right)} a {Math.min(left, right)}
            </p>
          </>
        ) : (
          <div className="result__title">{winner === "tie" ? `Empate! ${left} a ${right}` : "Ninguém votou"}</div>
        )}
        {myVote && <p className="status">Você acusou {round[myVote]}.</p>}
      </div>
    );
  }

  if (defending) {
    const photo = photoOf(round[defending]);
    return (
      <div className="debating">
        <div className="debating__title">Você é a defesa!</div>
        {photo && <img className="debating__photo" src={photo.url} alt="" />}
        <div className="result__name">{round[defending]}</div>
        <p className="status">
          Defenda {round[defending]} na frente de todo mundo. Se ele sobreviver ao veredito, você ganha 1 ponto. A defesa não vota.
        </p>
      </div>
    );
  }

  if (!round.open) {
    return (
      <div className="result">
        <div className="result__title">Votação encerrada</div>
        <p className="status">Contando as acusações na TV…</p>
        {myVote && <p className="status">Você acusou {round[myVote]}.</p>}
        {round.throwing && <TomatoBar round={round} onThrow={(side) => state.send("tomato", { id: me.id, side })} />}
      </div>
    );
  }

  return (
    <div className="ballot">
      <p className="ballot__title">Quem é o culpado?</p>
      <div className="ballot__options">
        {["left", "right"].map((side) => (
          <VoteButton
            key={side}
            side={side}
            name={round[side]}
            chosen={myVote === side}
            onVote={() => {
              setPending(side);
              state.send("vote", { id: me.id, side });
            }}
          />
        ))}
      </div>
      {myVote && confirmed !== myVote && <p className="status">Enviando voto…</p>}
      <TomatoBar round={round} onThrow={(side) => state.send("tomato", { id: me.id, side })} />
    </div>
  );
}

export default function Phone() {
  const [code, setCode] = useState(() => cleanCode(new URLSearchParams(location.search).get("sala")) || "");
  const [name, setName] = useState(() => store.get("ck-name") || "");
  const [wantJoin, setWantJoin] = useState(() => !!store.get("ck-name"));
  const [state, setState] = useState(null);
  const [status, setStatus] = useState("CONNECTING");
  const [hostSeen, setHostSeen] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const room = useRef(null);
  const joinTry = useRef({ manual: false, tries: 0 });

  const validCode = code.length === 4;

  useEffect(() => {
    if (!validCode) return;
    const r = openRoom(code, {
      presenceId: myId,
      handlers: {
        state: (s) => {
          if (!s || !Array.isArray(s.players) || !s.round) return;
          setState(s);
          setHostSeen(Date.now());
        },
      },
      onStatus: (st) => {
        setStatus(st);
        if (st === "SUBSCRIBED") r.send("hello", {});
      },
    });
    room.current = r;
    return () => r.close();
  }, [code, validCode]);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 2000);
    return () => clearInterval(id);
  }, []);

  const me = state?.players.find((p) => p.id === myId);
  const kicked = state?.kicked?.includes(myId);

  // Entra (ou volta) no jogo: reenvia até a TV confirmar.
  useEffect(() => {
    if (!wantJoin || status !== "SUBSCRIBED" || !name) return;
    if (me) {
      joinTry.current = { manual: false, tries: 0 };
      return;
    }
    if (kicked && !joinTry.current.manual) {
      setWantJoin(false);
      return;
    }
    if (joinTry.current.tries > 6) return;
    joinTry.current.tries++;
    room.current?.send("join", { id: myId, name, manual: joinTry.current.manual });
  }, [wantJoin, status, name, me, kicked, hostSeen]);

  const join = (n) => {
    store.set("ck-name", n);
    setName(n);
    joinTry.current = { manual: true, tries: 0 };
    setWantJoin(true);
    room.current?.send("join", { id: myId, name: n, manual: true });
  };

  const hostAway = status === "SUBSCRIBED" && now - hostSeen > 10000;
  const send = (event, payload) => room.current?.send(event, payload);

  let body;
  if (!validCode) body = <CodeForm onCode={setCode} />;
  else if (status !== "SUBSCRIBED") body = <p className="status status--big">Conectando…</p>;
  else if (!wantJoin || (!me && kicked)) body = <NameForm initial={name} onJoin={join} />;
  else if (!state || hostAway) body = <p className="status status--big">Esperando a TV do jogo…</p>;
  else if (!me) body = <p className="status status--big">Entrando…</p>;
  else body = <Round state={{ ...state, send }} me={me} />;

  return (
    <main className="phone">
      <header className="phone__head">
        <img className="phone__logo" src={EMBLEM} alt="Court Kalinka" />
      </header>

      {me && (
        <div className="me">
          <div className="me__coin" aria-label={`${me.points} pontos`}>
            <b className="me__pts">{me.points}</b>
            <span className="me__unit">{Math.abs(me.points) === 1 ? "ponto" : "pontos"}</span>
          </div>
          <div className="me__info">
            <span className="me__label">Jogador</span>
            <span className="me__name">{me.name}</span>
          </div>
        </div>
      )}

      <section className="phone__body">{body}</section>

      {validCode && <footer className="phone__foot">Sala {code}</footer>}
    </main>
  );
}
