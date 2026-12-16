import React, { createContext, useState, useEffect } from "react";

export const PlayersContext = createContext(null);

function makeId() {
  return Math.random().toString(36).slice(2, 9);
}

export function PlayersProvider({ children }) {
  const [players, setPlayers] = useState(() => {
    try {
      const raw = localStorage.getItem("kg_players");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error("Failed to parse players from storage", e);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("kg_players", JSON.stringify(players));
    } catch (e) {
      console.error("Failed to save players to storage", e);
    }
  }, [players]);

  function addPlayer({ name = "Player", color = "#ff0000", score = 0 } = {}) {
    const p = { id: makeId(), name, color, score };
    setPlayers((s) => [...s, p]);
    return p.id;
  }

  function removePlayer(id) {
    setPlayers((s) => s.filter((p) => p.id !== id));
  }

  function updateScore(id, delta) {
    setPlayers((s) => s.map((p) => (p.id === id ? { ...p, score: p.score + delta } : p)));
  }

  function setPlayerScore(id, score) {
    const n = Number(score) || 0;
    setPlayers((s) => s.map((p) => (p.id === id ? { ...p, score: n } : p)));
  }

  function setPlayerName(id, name) {
    setPlayers((s) => s.map((p) => (p.id === id ? { ...p, name } : p)));
  }

  function setPlayerColor(id, color) {
    setPlayers((s) => s.map((p) => (p.id === id ? { ...p, color } : p)));
  }

  function clearPlayers() {
    try {
      localStorage.removeItem("kg_players");
    } catch (e) {
      console.error("Failed to remove players from storage", e);
    }
    setPlayers([]);
  }

  return (
    <PlayersContext.Provider
      value={{ players, addPlayer, removePlayer, updateScore, setPlayerName, setPlayerColor, setPlayerScore, clearPlayers }}
    >
      {children}
    </PlayersContext.Provider>
  );
}

export default PlayersProvider;
