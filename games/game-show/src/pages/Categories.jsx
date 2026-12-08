import "../App.css";
import { Link } from "react-router-dom";
import { useState } from "react";

// localStorage pode estar bloqueado (navegação privada, páginas embutidas).
const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* sem armazenamento: vale só nesta sessão */
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      /* sem armazenamento */
    }
  },
};

export default function Categories() {
  const questions = [1, 2, 3, 4, 5, 6, 7];

  // Estado para armazenar perguntas visitadas
  const [visited, setVisited] = useState(() => {
    const storedData = storage.get("visitedQuestions");
    return storedData ? JSON.parse(storedData) : [];
  });

  // Função para marcar pergunta como visitada
  const handleClick = (category) => {
    const updatedVisited = [...new Set([...visited, category])];
    setVisited(updatedVisited);
    storage.set("visitedQuestions", JSON.stringify(updatedVisited));
  };

  return (
    <div>
      <h1 className="font-[Pastorof] mb-[30px]">Kalinka Game Show</h1>
      <div className="flex gap-4">
        <div className="flex flex-col gap-2 mx-[50px]">
          <h2>Adivinhe o XXX</h2>
          {questions.map((category) => (
            <Link
              key={category}
              to={`/categories/J${category}`}
              onClick={() => handleClick(`J${category}`)}
              className={
                visited.includes(`J${category}`)
                  ? "pointer-events-none text-gray-400"
                  : ""
              }
            >
              <button
                className={`bg-red-500 text-pink-500 px-4 py-2 rounded ${
                  visited.includes(`J${category}`) ? "opacity-50" : ""
                }`}
              >
                {category}00
              </button>
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2 mx-[50px]">
          <h2>Coach ou lol?</h2>
          {questions.map((category) => (
            <Link
              key={category}
              to={`/categories/L${category}`}
              onClick={() => handleClick(`L${category}`)}
              className={
                visited.includes(`L${category}`)
                  ? "pointer-events-none text-gray-400"
                  : "text-black"
              }
            >
              <button
                className={`bg-red-500 text-pink-500 px-4 py-2 rounded ${
                  visited.includes(`L${category}`) ? "opacity-50" : ""
                }`}
              >
                {category}00
              </button>
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2 mx-[50px]">
          <h2>Anime ou não?</h2>
          {questions.map((category) => (
            <Link
              key={category}
              to={`/categories/A${category}`}
              onClick={() => handleClick(`A${category}`)}
              className={
                visited.includes(`A${category}`)
                  ? "pointer-events-none text-gray-400"
                  : ""
              }
            >
              <button
                className={`bg-red-500 text-pink-500 px-4 py-2 rounded ${
                  visited.includes(`A${category}`) ? "opacity-50" : ""
                }`}
              >
                {category}00
              </button>
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2 mx-[50px]">
          <h2>Adivinhe o XXX</h2>
          {questions.map((category) => (
            <Link
              key={category}
              to={`/categories/S${category}`}
              onClick={() => handleClick(`S${category}`)}
              className={
                visited.includes(`S${category}`)
                  ? "pointer-events-none text-gray-400"
                  : ""
              }
            >
              <button
                className={`bg-red-500 text-pink-500 px-4 py-2 rounded ${
                  visited.includes(`S${category}`) ? "opacity-50" : ""
                }`}
              >
                {category}00
              </button>
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2 mx-[50px]">
          <h2>Curiosidades Aleatórias</h2>
          {questions.map((category) => (
            <Link
              key={category}
              to={`/categories/C${category}`}
              onClick={() => handleClick(`C${category}`)}
              className={
                visited.includes(`C${category}`)
                  ? "pointer-events-none text-gray-400"
                  : ""
              }
            >
              <button
                className={`bg-red-500 text-pink-500 px-4 py-2 rounded ${
                  visited.includes(`C${category}`) ? "opacity-50" : ""
                }`}
              >
                {category}00
              </button>
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2 mx-[50px]">
          <h2>Adivinhe o Filme</h2>
          {questions.map((category) => (
            <Link
              key={category}
              to={`/categories/D${category}`}
              onClick={() => handleClick(`D${category}`)}
              className={
                visited.includes(`D${category}`) ? "pointer-events-none" : ""
              }
            >
              <button
                className={`bg-red-500 text-pink-500 px-4 py-2 rounded hover:border-2 hover:border-pink-500${
                  visited.includes(`D${category}`)
                    ? "opacity-50 text-white"
                    : ""
                }`}
              >
                {category}00
              </button>
            </Link>
          ))}
        </div>
      </div>
      <button
        onClick={() => {
          storage.remove("visitedQuestions");
          setVisited([]);
        }}
        className="fixed bottom-4 right-4 p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition"
      ></button>
    </div>
  );
}
