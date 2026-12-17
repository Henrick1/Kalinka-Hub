// Pergunta: Espaço revela a resposta. Backspace (ou o botão) volta ao tabuleiro.
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { findQuestion } from "../game/data";

function Clue({ category, question }) {
  if (category.kind === "frame") return <img className="clue__frame" src={question.frame} alt="Cena do filme" />;
  if (category.kind === "quote")
    return (
      <blockquote className="clue__text clue__text--quote">
        <span className="clue__mark">“</span>
        {question.clue}
        <span className="clue__mark">”</span>
      </blockquote>
    );
  if (category.kind === "title") return <p className="clue__text clue__text--title">{question.clue}</p>;
  const long = question.clue.length > 150;
  return <p className={`clue__text ${long ? "clue__text--long" : ""}`}>{question.clue}</p>;
}

export default function Question() {
  const { questionId } = useParams();
  const navigate = useNavigate();
  const found = findQuestion(questionId);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space" && !e.repeat) {
        e.preventDefault();
        setShown(true);
      } else if (e.key === "Backspace" && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) {
        e.preventDefault();
        navigate("/categories");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  if (!found) {
    return (
      <div className="question">
        <p className="clue__text">Pergunta não encontrada.</p>
        <Link className="back" to="/categories">
          Voltar ao tabuleiro
        </Link>
      </div>
    );
  }

  const { category, question, points } = found;
  return (
    <div className={`question question--${category.kind} ${shown ? "question--shown" : ""}`}>
      <header className="question__head">
        <span className="question__cat">{category.title}</span>
        <span className="question__points">{points}</span>
      </header>
      {category.hint && <p className="question__hint">{category.hint}</p>}

      <div className="question__body">
        <div className="clue">
          <Clue category={category} question={question} />
        </div>
        {shown && (
          <div className="answer">
            {question.poster && <img className="answer__poster" src={question.poster} alt="" />}
            <div className="answer__text">
              <span className="answer__label">Resposta</span>
              <span className="answer__value">{question.answer}</span>
              {question.detail && <span className="answer__detail">{question.detail}</span>}
            </div>
          </div>
        )}
      </div>

      <Link className="back" to="/categories">
        ← Tabuleiro
      </Link>
    </div>
  );
}
