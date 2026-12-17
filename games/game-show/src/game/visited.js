// Perguntas já abertas no tabuleiro (ficam salvas no navegador).
import { useState } from "react";

const KEY = "visitedQuestions";
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
};
const write = (list) => {
  try {
    if (list.length) localStorage.setItem(KEY, JSON.stringify(list));
    else localStorage.removeItem(KEY);
  } catch {
    /* sem armazenamento: vale só enquanto a página estiver aberta */
  }
};

export function useVisited() {
  const [visited, setVisited] = useState(read);
  return {
    visited,
    markVisited: (id) => {
      const next = [...new Set([...read(), id])];
      write(next);
      setVisited(next);
    },
  };
}

export const clearVisited = () => write([]);
