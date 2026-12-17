// Gaveta de jogadores (canto inferior esquerdo): adicionar, pontuar e, na tela de
// pergunta, dar os pontos da pergunta para quem acertou.
import { useContext, useState } from "react";
import { useLocation } from "react-router-dom";
import { PlayersContext } from "../PlayersContext";
import { findQuestion } from "../game/data";
import { clearVisited } from "../game/visited";

export default function PlayerDrawer() {
  const { players, addPlayer, removePlayer, updateScore, setPlayerName, setPlayerColor, setPlayerScore, clearPlayers } =
    useContext(PlayersContext);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [color, setColor] = useState("#e23b3b");
  const { pathname } = useLocation();
  const bonus = findQuestion(pathname.split("/").pop())?.points ?? null;
  const ranked = [...players].sort((a, b) => b.score - a.score);

  const add = (e) => {
    e.preventDefault();
    addPlayer({ name: name.trim() || "Jogador", color, score: 0 });
    setName("");
  };

  const newGame = () => {
    if (!window.confirm("Começar um jogo novo? O tabuleiro volta inteiro e os jogadores são apagados.")) return;
    clearVisited();
    clearPlayers();
    window.location.hash = "#/categories";
    window.location.reload();
  };

  return (
    <div className={`drawer ${open ? "drawer--open" : ""}`}>
      <button className="drawer__toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="drawer__icon">{open ? "×" : "☰"}</span>
        {!open && ranked.length > 0 && (
          <span className="drawer__mini">
            {ranked.slice(0, 3).map((p) => (
              <span key={p.id} className="drawer__mini-item">
                <i style={{ background: p.color }} />
                {p.name} <b>{p.score}</b>
              </span>
            ))}
          </span>
        )}
        {!open && ranked.length === 0 && <span className="drawer__mini">Jogadores</span>}
      </button>

      <aside className="drawer__panel" inert={open ? undefined : ""}>
        <h3 className="drawer__title">Jogadores</h3>
        <form className="drawer__form" onSubmit={add}>
          <input
            className="drawer__input"
            placeholder="Nome do jogador"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={20}
          />
          <input className="drawer__color" type="color" value={color} onChange={(e) => setColor(e.target.value)} />
          <button className="drawer__add">Adicionar</button>
        </form>

        <ul className="drawer__list">
          {ranked.length === 0 && <li className="drawer__empty">Nenhum jogador ainda.</li>}
          {ranked.map((p) => (
            <li key={p.id} className="prow">
              <input className="prow__color" type="color" value={p.color} onChange={(e) => setPlayerColor(p.id, e.target.value)} />
              <input className="prow__name" value={p.name} onChange={(e) => setPlayerName(p.id, e.target.value)} />
              <button className="prow__btn" onClick={() => updateScore(p.id, -100)} aria-label="Tirar 100 pontos">
                −
              </button>
              <input
                className="prow__score"
                type="number"
                step="100"
                value={p.score}
                onChange={(e) => setPlayerScore(p.id, e.target.value)}
              />
              <button className="prow__btn" onClick={() => updateScore(p.id, 100)} aria-label="Dar 100 pontos">
                +
              </button>
              {bonus && (
                <button className="prow__bonus" onClick={() => updateScore(p.id, bonus)}>
                  +{bonus}
                </button>
              )}
              <button className="prow__remove" onClick={() => removePlayer(p.id)} aria-label={`Remover ${p.name}`}>
                ×
              </button>
            </li>
          ))}
        </ul>

        <button className="drawer__reset" onClick={newGame}>
          Novo jogo
        </button>
      </aside>
    </div>
  );
}
