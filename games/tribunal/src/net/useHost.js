// Lado da TV: guarda os jogadores, os pontos, quem está debatendo e os votos,
// e manda tudo para os celulares sempre que algo muda (e a cada poucos segundos).
import { useEffect, useMemo, useRef, useState } from "react";
import { cleanName, newRoomCode, openRoom } from "./room.js";

const load = (key, fallback) => {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v ?? fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* sem armazenamento */
  }
};

const withoutKey = (obj, key) => {
  if (!(key in obj)) return obj;
  const copy = { ...obj };
  delete copy[key];
  return copy;
};

// round: { n, phase, left, right, verdict } vindos do jogo
export function useHost(round) {
  const [code] = useState(() => {
    const saved = load("ck-room", null);
    if (saved) return saved;
    const fresh = newRoomCode();
    save("ck-room", fresh);
    return fresh;
  });
  const [players, setPlayers] = useState(() => load("ck-players", []));
  const [debaters, setDebaters] = useState([]);
  const [votes, setVotes] = useState({});
  const [online, setOnline] = useState([]);
  const [kicked, setKicked] = useState([]); // removidos: o celular deles não volta sozinho
  const [status, setStatus] = useState("CONNECTING");
  const room = useRef(null);

  // a votação fica aberta durante o debate, até sair o veredito
  const open = round.phase === "debate" && !round.verdict && !round.closed;
  const live = useRef({});
  live.current = { players, debaters, open, kicked };

  useEffect(() => save("ck-players", players), [players]);

  // nova rodada: zera votos e debatedores
  useEffect(() => {
    setVotes({});
    setDebaters([]);
  }, [round.n]);

  useEffect(() => {
    const r = openRoom(code, {
      handlers: {
        hello: () => sendState(),
        join: ({ id, name, manual }) => {
          const n = cleanName(name);
          if (typeof id !== "string" || id.length > 64 || !n) return;
          if (live.current.kicked.includes(id)) {
            if (!manual) return;
            setKicked((k) => k.filter((x) => x !== id));
          }
          setPlayers((list) => {
            const found = list.find((p) => p.id === id);
            // o nome fica fixo depois de entrar na sala
            if (found) return list;
            if (list.length >= 40) return list;
            return [...list, { id, name: n, points: 0 }];
          });
        },
        vote: ({ id, side }) => {
          const { players: ps, debaters: ds, open: isOpen } = live.current;
          if (!isOpen || (side !== "left" && side !== "right")) return;
          if (!ps.some((p) => p.id === id) || ds.includes(id)) return;
          setVotes((v) => (v[id] === side ? v : { ...v, [id]: side }));
        },
      },
      onOnline: setOnline,
      onStatus: setStatus,
    });
    room.current = r;
    return () => r.close();
  }, [code]);

  const state = useMemo(
    () => ({
      players,
      round: { n: round.n, phase: round.phase, left: round.left, right: round.right, verdict: round.verdict, open, result: round.result },
      debaters,
      votes,
      kicked,
    }),
    [players, round.n, round.phase, round.left, round.right, round.verdict, round.result, open, debaters, votes, kicked]
  );
  const stateRef = useRef(state);
  stateRef.current = state;
  function sendState() {
    room.current?.send("state", stateRef.current);
  }

  useEffect(() => {
    sendState();
  }, [state, status]);
  useEffect(() => {
    const id = setInterval(sendState, 4000);
    return () => clearInterval(id);
  }, []);

  const tally = useMemo(() => {
    const t = { left: 0, right: 0 };
    for (const side of Object.values(votes)) t[side]++;
    return t;
  }, [votes]);

  return {
    code,
    status,
    players,
    online,
    debaters,
    votes,
    tally,
    open,
    addPoints: (id, delta) =>
      setPlayers((list) => list.map((p) => (p.id === id ? { ...p, points: p.points + delta } : p))),
    toggleDebater: (id) => {
      if (debaters.includes(id)) return setDebaters(debaters.filter((x) => x !== id));
      setDebaters([...debaters, id].slice(-2));
      setVotes((v) => withoutKey(v, id));
    },
    removePlayer: (id) => {
      setPlayers((list) => list.filter((p) => p.id !== id));
      setKicked((k) => (k.includes(id) ? k : [...k, id]));
      setDebaters((d) => d.filter((x) => x !== id));
      setVotes((v) => withoutKey(v, id));
    },
    resetPoints: () => setPlayers((list) => list.map((p) => ({ ...p, points: 0 }))),
  };
}
