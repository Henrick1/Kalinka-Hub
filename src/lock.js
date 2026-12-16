// Jogos trancados no hub. Um jogo com `locked: true` em games.js fica com um
// cadeado no menu até alguém apertar 9 seis vezes seguidas. A liberação vale só
// para esta aba (sessionStorage): ao fechar a aba o jogo volta a ficar trancado.
const KEY = "kh-unlocked";
export const UNLOCK_KEY = "9";
export const UNLOCK_PRESSES = 6;

export function isUnlocked() {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function unlock() {
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    /* sem storage: fica liberado só enquanto a página estiver aberta */
  }
}
