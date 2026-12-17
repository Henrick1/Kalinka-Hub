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

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Sorteio justo dos defensores: vai primeiro quem defendeu menos vezes e, no
// empate, quem não defendeu na rodada anterior. Assim todo mundo passa pela
// defesa antes de alguém repetir, e ninguém emenda rodadas seguidas se houver
// gente suficiente. Só entra no sorteio quem está com o celular conectado.
function pickDefenders(players, online, counts, avoid) {
  const pool = players.filter((p) => online.includes(p.id));
  const ranked = shuffle(pool).sort(
    (a, b) => (counts[a.id] ?? 0) - (counts[b.id] ?? 0) || avoid.includes(a.id) - avoid.includes(b.id)
  );
  const [a, b] = shuffle(ranked.slice(0, 2).map((p) => p.id));
  return { left: a ?? null, right: b ?? null };
}

// round: { n, phase, left, right, verdict } vindos do jogo
// onTomato({ side, name }): chamado quando alguém joga um tomate num acusado
export function useHost(round, { onTomato } = {}) {
  const tomatoCb = useRef(onTomato);
  tomatoCb.current = onTomato;
  const lastThrow = useRef({});
  const [code] = useState(() => {
    const saved = load("ck-room", null);
    if (saved) return saved;
    const fresh = newRoomCode();
    save("ck-room", fresh);
    return fresh;
  });
  const [players, setPlayers] = useState(() => load("ck-players", []));
  // defensores da rodada: um jogador para cada acusado
  const [defenders, setDefenders] = useState({ left: null, right: null });
  const [defended, setDefended] = useState(() => load("ck-defended", {})); // quantas vezes cada um defendeu
  const lastPair = useRef(load("ck-last-defenders", []));
  const pickedFor = useRef(0);
  const awardedFor = useRef(0);
  const debaters = useMemo(() => [defenders.left, defenders.right].filter(Boolean), [defenders]);
  const [votes, setVotes] = useState({});
  const [online, setOnline] = useState([]);
  const [kicked, setKicked] = useState([]); // removidos: o celular deles não volta sozinho
  const [status, setStatus] = useState("CONNECTING");
  const room = useRef(null);

  // a votação fica aberta durante o debate, até sair o veredito
  const open = round.phase === "debate" && !round.verdict && !round.closed;
  const live = useRef({});
  // tomates valem durante o debate, até sair o veredito (mesmo com a votação fechada)
  const throwing = round.phase === "debate" && !round.verdict;
  live.current = { players, debaters, open, kicked, online, defended, defenders, throwing };

  useEffect(() => save("ck-players", players), [players]);
  useEffect(() => save("ck-defended", defended), [defended]);

  const draw = (avoid) => {
    const { players: ps, online: on, defended: counts } = live.current;
    const pick = pickDefenders(ps, on, counts, avoid);
    const next = { ...counts };
    for (const id of [pick.left, pick.right]) if (id) next[id] = (next[id] ?? 0) + 1;
    setDefended(next);
    setDefenders(pick);
    lastPair.current = [pick.left, pick.right].filter(Boolean);
    save("ck-last-defenders", lastPair.current);
    return pick;
  };

  // nova rodada: zera os votos e sorteia os defensores junto com os acusados
  useEffect(() => {
    setVotes({});
    if (!round.n || pickedFor.current === round.n) return;
    pickedFor.current = round.n;
    // rodada de teste: ninguém defende (e ninguém entra na conta da fila)
    if (round.practice) return setDefenders({ left: null, right: null });
    draw(lastPair.current);
  }, [round.n]);

  // veredito: o defensor do acusado que sobreviveu ganha 1 ponto
  useEffect(() => {
    if (!round.verdict || awardedFor.current === round.n) return;
    awardedFor.current = round.n;
    const winner = live.current.defenders[round.verdict === "left" ? "right" : "left"];
    if (winner) setPlayers((list) => list.map((p) => (p.id === winner ? { ...p, points: p.points + 1 } : p)));
  }, [round.n, round.verdict]);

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
            // quem chega depois entra na fila da defesa junto com quem defendeu menos
            setDefended((d) => {
              if (id in d) return d;
              const known = list.map((p) => d[p.id] ?? 0);
              return { ...d, [id]: known.length ? Math.min(...known) : 0 };
            });
            return [...list, { id, name: n, points: 0 }];
          });
        },
        tomato: ({ id, side }) => {
          const { players: ps, debaters: ds, throwing: ok } = live.current;
          if (!ok || (side !== "left" && side !== "right") || ds.includes(id)) return;
          const player = ps.find((p) => p.id === id);
          if (!player) return;
          // no máximo um tomate a cada 0,7 s por celular
          const now = Date.now();
          if (now - (lastThrow.current[id] ?? 0) < 700) return;
          lastThrow.current[id] = now;
          tomatoCb.current?.({ side, name: player.name });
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
      round: { n: round.n, phase: round.phase, left: round.left, right: round.right, verdict: round.verdict, open, result: round.result, throwing },
      debaters,
      defenders,
      votes,
      kicked,
    }),
    [players, round.n, round.phase, round.left, round.right, round.verdict, round.result, open, throwing, debaters, defenders, votes, kicked]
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
    defenders,
    defended,
    votes,
    tally,
    open,
    addPoints: (id, delta) =>
      setPlayers((list) => list.map((p) => (p.id === id ? { ...p, points: p.points + delta } : p))),
    // sorteia outros defensores para a rodada atual (desfaz a contagem dos anteriores)
    redrawDefenders: () => {
      if (round.practice) return;
      const current = [defenders.left, defenders.right].filter(Boolean);
      const counts = { ...defended };
      for (const id of current) counts[id] = Math.max(0, (counts[id] ?? 1) - 1);
      live.current.defended = counts;
      const pick = draw(current);
      // quem virou defensor não vota: tira o voto que já tinha dado
      setVotes((v) => withoutKey(withoutKey(v, pick.left), pick.right));
    },
    removePlayer: (id) => {
      setPlayers((list) => list.filter((p) => p.id !== id));
      setKicked((k) => (k.includes(id) ? k : [...k, id]));
      setDefenders((d) => ({ left: d.left === id ? null : d.left, right: d.right === id ? null : d.right }));
      setVotes((v) => withoutKey(v, id));
    },
    // novo jogo: zera os pontos e a fila da defesa
    // tira da lista quem não está mais conectado (sem bloquear: se voltar, entra de novo)
    removeAway: () => {
      const gone = players.filter((p) => !online.includes(p.id)).map((p) => p.id);
      setPlayers((list) => list.filter((p) => !gone.includes(p.id)));
      setDefended((d) => Object.fromEntries(Object.entries(d).filter(([id]) => !gone.includes(id))));
    },
    resetPoints: () => {
      setPlayers((list) => list.map((p) => ({ ...p, points: 0 })));
      setDefended({});
      lastPair.current = [];
      save("ck-last-defenders", []);
    },
  };
}
