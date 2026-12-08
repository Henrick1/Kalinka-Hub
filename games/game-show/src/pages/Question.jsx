import { useState } from "react";
import { useParams } from "react-router-dom";
import "../App.css";

export default function Question() {
  const params = useParams();
  const [showAnswer, setShowAnswer] = useState(false);

  const handleClick = () => {
    setShowAnswer(true);
  };

  return (
    <div className="flex flex-col gap-2" onClick={handleClick}>
      {params.questionId === "J1" && (
        <div>
          <h1>Adivinhe o jogo.</h1>
          <h3>*Imagem</h3>
          {showAnswer && (
            <div className="answer">Xayah - League of Legends</div>
          )}
        </div>
      )}
      {params.questionId === "L1" && (
        <div>
          <h1>Coach ou League of Legends?</h1>
          <h3>
            Eles me dizem que eu não sei quando desistir, como se isso fosse uma
            fraqueza
          </h3>
          {showAnswer && (
            <div className="answer">Xayah - League of Legends</div>
          )}
        </div>
      )}
      {params.questionId === "A1" && (
        <div>
          <h1>Anime ou não?</h1>
          <h3>
            Um senhor de 58 anos descobre que morrerá de câncer, até que um
            meteoro o transforma num robô e ele se torna um herói
          </h3>
          {showAnswer && <div className="answer">Verdadeiro - Inuyashiki</div>}
        </div>
      )}
      {params.questionId === "S1" && (
        <div>
          <h1>SLA</h1>
          <h3>SLA</h3>
          {showAnswer && <div className="answer">Verdadeiro - Inuyashiki</div>}
        </div>
      )}
      {params.questionId === "C1" && (
        <div>
          <h1>Curiosidades Aleatórias</h1>
          <h3>Qual é a série com mais temporadas existentes?</h3>
          {showAnswer && <div className="answer">Simpsons - 35 Temporadas</div>}
        </div>
      )}
      {params.questionId === "D1" && (
        <div>
          <h1>Adivinhe o filme</h1>
          <h3>
            Um assassino de aluguel, seu parceiro filosófico, a namorada viciada
            de um gângster e um boxeador decadente se cruzam nesta ampla e
            cômica trama criminal. Suas aventuras se desenrolam em três
            histórias que se entrelaçam de forma engenhosa, viajando para frente
            e para trás no tempo.
          </h3>
          {showAnswer && <div className="answer">Pulp Fiction</div>}
        </div>
      )}
    </div>
  );
}
