import React, { useContext, useState } from "react";
import { PlayersContext } from "../PlayersContext";
import { useParams } from "react-router-dom";
import "../App.css";

export default function PlayerDrawer() {
  const { players, addPlayer, removePlayer, updateScore, setPlayerName, setPlayerColor, setPlayerScore } = useContext(PlayersContext);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [color, setColor] = useState("#2b8aee");

  function handleAdd(e) {
    e.preventDefault();
    const n = name.trim() || "Jogador";
    addPlayer({ name: n, color, score: 0 });
    setName("");
  }

  // derive bonus from route param if available (e.g. 'A3' -> 3 * 100)
  const { questionId } = useParams();
  let bonusValue = null;
  if (questionId) {
    const m = String(questionId).match(/(\d+)/);
    if (m) {
      const n = parseInt(m[1], 10);
      if (!Number.isNaN(n)) bonusValue = n * 100;
    }
  }

  return (
    <div className={`player-drawer ${open ? "open" : ""}`} aria-hidden={!open}>
      {/* Small arrow toggle pinned to the left edge */}
      <button
        className="drawer-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Fechar gaveta de jogadores" : "Abrir gaveta de jogadores"}
        title={open ? "Fechar" : "Abrir jogadores"}
      >
        {open ? "◀" : "▶"}
      </button>

      <div className="drawer-panel" role="dialog" aria-hidden={!open}>
        <h4>Jogadores</h4>
        <form onSubmit={handleAdd} className="drawer-form">
          <input
            placeholder="Nome do jogador"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="drawer-input"
          />
          <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="drawer-color" />
          <button className="drawer-add" type="submit">Adicionar</button>
        </form>

        <div className="players-list">
          {players.length === 0 && <div className="empty">Nenhum jogador. Adicione um!</div>}
          {players.map((p) => (
            <div key={p.id} className="player-row">
              <div className="player-meta">
                <input
                  className="player-name"
                  value={p.name}
                  onChange={(e) => setPlayerName(p.id, e.target.value)}
                />
                <input
                  type="color"
                  className="player-dot"
                  value={p.color}
                  onChange={(e) => setPlayerColor(p.id, e.target.value)}
                />
              </div>
              <div className="player-score">
                <button onClick={() => updateScore(p.id, -1)} className="score-btn">-</button>
                <input
                  className="score-input"
                  type="number"
                  value={p.score}
                  onChange={(e) => setPlayerScore(p.id, e.target.value)}
                />
                <button onClick={() => updateScore(p.id, +1)} className="score-btn">+</button>
              </div>
              {bonusValue && open && (
                <button
                  className="player-bonus"
                  onClick={() => updateScore(p.id, bonusValue)}
                  title={`Adicionar ${bonusValue} pontos`}
                >
                  +{bonusValue}
                </button>
              )}
              <button className="player-remove" onClick={() => removePlayer(p.id)} aria-label="Remover jogador">Remover</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
