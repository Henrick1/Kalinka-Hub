// Efeitos sonoros gerados na hora (sem arquivos de áudio).
let ctx;
const audio = () => (ctx ??= new (window.AudioContext || window.webkitAudioContext)());

function tone(freq, duration, { volume = 0.06, type = "sine", delay = 0, slide } = {}) {
  try {
    const c = audio();
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slide) osc.frequency.exponentialRampToValueAtTime(slide, t + duration);
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain).connect(c.destination);
    osc.start(t);
    osc.stop(t + duration);
  } catch {
    /* sem áudio */
  }
}

export const tick = () => tone(900 + Math.random() * 300, 0.04, { volume: 0.03, type: "square" });
export const land = () => tone(330, 0.18, { volume: 0.08, type: "triangle" });
export const gavel = () => {
  tone(140, 0.25, { volume: 0.25, type: "triangle", slide: 60 });
  tone(140, 0.25, { volume: 0.2, type: "triangle", slide: 60, delay: 0.22 });
};
export const protest = () => {
  [523, 659, 784, 1046].forEach((f) => tone(f, 0.5, { volume: 0.05, type: "sawtooth" }));
  tone(196, 0.6, { volume: 0.12, type: "square", slide: 98 });
};
export const blip = () => tone(1200, 0.025, { volume: 0.015, type: "square" });
export const alarm = () => [0, 0.18, 0.36].forEach((d) => tone(880, 0.14, { volume: 0.08, type: "square", delay: d }));
