// Sons curtos do menu, gerados na hora (sem arquivos de áudio).
let ctx;
const KEY = "kalinka-hub:sound";

// localStorage pode não existir (navegação privada, páginas embutidas): o som fica ligado.
let memory = "on";
export const isSoundOn = () => {
  try {
    return (localStorage.getItem(KEY) ?? memory) !== "off";
  } catch {
    return memory !== "off";
  }
};
export const setSoundOn = (on) => {
  memory = on ? "on" : "off";
  try {
    localStorage.setItem(KEY, memory);
  } catch {
    /* sem armazenamento: vale só nesta sessão */
  }
};

function tone(freq, duration, volume = 0.05, delay = 0) {
  if (!isSoundOn()) return;
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + duration);
  } catch {
    /* navegador sem áudio: ignora */
  }
}

export const playHover = () => tone(1320, 0.08, 0.03);
export const playSelect = () => {
  tone(880, 0.1);
  tone(1320, 0.14, 0.05, 0.08);
};
export const playBack = () => tone(520, 0.12);
