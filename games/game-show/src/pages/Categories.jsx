// Tabuleiro: 7 categorias com perguntas de 100 a 700. Pergunta já aberta fica vazia.
import { Link } from "react-router-dom";
import cereja from "../assets/gameshow_logo-02-01.png";
import { CATEGORIES } from "../game/data";
import { useVisited } from "../game/visited";

export default function Categories() {
  const { visited, markVisited } = useVisited();
  return (
    <div className="board-page">
      <img className="board-logo" src={cereja} alt="Kalinka Game Show" />
      <div className="board">
        {CATEGORIES.map((cat, col) => (
          <div className="board__col" key={cat.code} style={{ "--col": col }}>
            <h2 className="board__head">{cat.title}</h2>
            {cat.questions.map((_, i) => {
              const id = `${cat.code}${i + 1}`;
              const done = visited.includes(id);
              return done ? (
                <span key={id} className="tile tile--done" aria-label={`${cat.title} ${i + 1}00, já respondida`} />
              ) : (
                <Link
                  key={id}
                  to={`/categories/${id}`}
                  className="tile"
                  style={{ "--row": i }}
                  onClick={() => markVisited(id)}
                  aria-label={`${cat.title} por ${i + 1}00 pontos`}
                >
                  <span className="tile__value">{i + 1}00</span>
                </Link>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
