// Tela do celular: entrar no jogo com um nome, votar entre os dois acusados
// (quem não está debatendo) e ver o placar. A TV é quem manda no estado.
import { useEffect, useRef, useState } from "react";
import { cleanCode, cleanName, newId, openRoom } from "../net/room.js";
import { PHOTOS } from "../photos.js";
import LOGO from "../../../../src/art/court-kalinka-logo.webp";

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

function Round({ state, me }) {
  const { round, debaters, votes } = state;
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
        {myVote && <p className="status">Você votou em {round[myVote]}.</p>}
      </div>
    );
  }

  if (debaters?.includes(me.id)) {
    return (
      <div className="debating">
        <div className="debating__title">Você está debatendo!</div>
        <p className="status">
          Defenda {round.left} ou {round.right} na frente de todo mundo. Quem está debatendo não vota.
        </p>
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
    </div>
  );
}

function Scoreboard({ players, meId }) {
  const sorted = [...players].sort((a, b) => b.points - a.points);
  return (
    <section className="board">
      <h2 className="board__title">Placar</h2>
      <ol className="board__list">
        {sorted.map((p, i) => (
          <li key={p.id} className={`board__row ${p.id === meId ? "board__row--me" : ""}`}>
            <span className="board__pos">{i + 1}</span>
            <span className="board__name">{p.name}</span>
            <span className="board__pts">{p.points}</span>
          </li>
        ))}
      </ol>
    </section>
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
    if (me && me.name === name) {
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
        <img className="phone__logo" src={LOGO} alt="Court Kalinka" />
      </header>

      {me && (
        <div className="me">
          <span className="me__name">{me.name}</span>
          <span className="me__pts">
            {me.points} {Math.abs(me.points) === 1 ? "ponto" : "pontos"}
          </span>
          <button className="me__edit" onClick={() => setWantJoin(false)}>
            Trocar nome
          </button>
        </div>
      )}

      <section className="phone__body">{body}</section>

      {me && state && state.players.length > 0 && <Scoreboard players={state.players} meId={myId} />}

      {validCode && <footer className="phone__foot">Sala {code}</footer>}
    </main>
  );
}
