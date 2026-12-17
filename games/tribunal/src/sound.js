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

// Veredito: três batidas do martelo, o alçapão abrindo e o acusado caindo.
export const verdict = () => {
  [0, 0.16, 0.32].forEach((d) => tone(120, 0.22, { volume: 0.28, type: "triangle", slide: 50, delay: d }));
  tone(98, 0.9, { volume: 0.1, type: "sawtooth", slide: 49, delay: 0.32 });
};
// Revelação das acusações: rufar de tambor, contagem e fanfarra no final.
export const drum = () => tone(90 + Math.random() * 25, 0.09, { volume: 0.16, type: "triangle", slide: 60 });
export const count = (step) => tone(420 + step * 45, 0.12, { volume: 0.09, type: "square" });
export const heartbeat = () => {
  tone(70, 0.16, { volume: 0.32, type: "sine", slide: 45 });
  tone(70, 0.16, { volume: 0.24, type: "sine", slide: 45, delay: 0.22 });
};
export const fanfare = () => {
  [523, 659, 784].forEach((f, i) => tone(f, 0.18, { volume: 0.07, type: "sawtooth", delay: i * 0.12 }));
  tone(1046, 0.8, { volume: 0.08, type: "sawtooth", delay: 0.36 });
  tone(131, 0.8, { volume: 0.18, type: "triangle", delay: 0.36 });
};
export const trapdoor = () => {
  tone(220, 0.12, { volume: 0.18, type: "square", slide: 90 });
  tone(1400, 0.9, { volume: 0.05, type: "sine", slide: 180, delay: 0.1 });
  tone(70, 0.45, { volume: 0.3, type: "triangle", slide: 35, delay: 0.95 });
};

// Ruído filtrado: base do vento do tomate voando e do "splash" quando estoura.
function noise(duration, { volume = 0.2, delay = 0, from = 800, to = 800, q = 1 } = {}) {
  try {
    const c = audio();
    const t = c.currentTime + delay;
    const buf = c.createBuffer(1, Math.ceil(c.sampleRate * duration), c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buf;
    const filter = c.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, t);
    filter.frequency.exponentialRampToValueAtTime(to, t + duration);
    const gain = c.createGain();
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    src.connect(filter).connect(gain).connect(c.destination);
    src.start(t);
    src.stop(t + duration);
  } catch {
    /* sem áudio */
  }
}
// Tomate: vento passando e o estouro molhado.
export const whoosh = () => noise(0.55, { volume: 0.12, from: 2400, to: 500, q: 0.8 });
export const splat = () => {
  noise(0.28, { volume: 0.5, from: 900, to: 160, q: 0.7 });
  tone(110, 0.16, { volume: 0.22, type: "sine", slide: 45 });
};
