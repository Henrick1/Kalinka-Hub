// Balão "Objection!": estouro branco cheio de pontas, contorno fino,
// e a palavra em vermelho com profundidade 3D. Usado na capa e no grito do jogo.
// Se houver uma imagem na pasta objection-img/, ela é usada no lugar do desenho.
const IMAGES = import.meta.glob("./objection-img/*.{png,webp,jpg,jpeg,gif}", {
  eager: true,
  query: "?url",
  import: "default",
});
const IMAGE = Object.values(IMAGES)[0];

const W = 400;
const H = 280;
const CX = 200;
const CY = 128;

// Pontas do estouro (fixas, para o desenho não mudar a cada vez).
const SPIKES = [1, 0.9, 1.08, 0.92, 1.02, 0.88, 1.1, 0.94, 1, 0.9, 1.06, 0.93, 1.03, 0.89, 1.09, 0.95, 1, 0.91, 1.07, 0.92, 1.04, 0.88, 1.08, 0.94, 1.01, 0.9, 1.05, 0.93];

function burstPoints(rx, ry) {
  const n = SPIKES.length;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const outer = SPIKES[i];
    const b = a + Math.PI / n;
    pts.push(`${(CX + Math.cos(a) * rx * outer).toFixed(1)},${(CY + Math.sin(a) * ry * outer).toFixed(1)}`);
    pts.push(`${(CX + Math.cos(b) * rx * 0.8).toFixed(1)},${(CY + Math.sin(b) * ry * 0.8).toFixed(1)}`);
  }
  return pts.join(" ");
}
const BURST = burstPoints(200, 132);

const TAILS = {
  left: "70,180 8,276 128,200",
  right: "330,180 392,276 272,200",
};

const WORD = "Objection!";
const DEPTH = 8;

export default function ObjectionBurst({ className, tail }) {
  if (IMAGE) return <img className={className} src={IMAGE} alt={WORD} draggable="false" />;
  return (
    <svg className={className} viewBox={`0 0 ${W} ${H}`} aria-label={WORD} role="img" overflow="visible">
      {tail && <polygon points={TAILS[tail]} fill="#fff" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />}
      <polygon points={BURST} fill="#fff" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      <g
        transform={`rotate(-7 ${CX} ${CY}) skewX(-10) translate(20 0)`}
        fontFamily="'Permanent Marker', 'Brush Script MT', cursive"
        fontSize="80"
        textAnchor="middle"
      >
        {Array.from({ length: DEPTH }, (_, i) => DEPTH - i).map((d) => (
          <text key={d} x={CX + d * 1.3} y={CY + 30 + d * 1.5} textLength="296" lengthAdjust="spacingAndGlyphs" fill="#6e0710">
            {WORD}
          </text>
        ))}
        <text x={CX} y={CY + 30} textLength="296" lengthAdjust="spacingAndGlyphs" fill="#ec1c24" stroke="#ec1c24" strokeWidth="1.5">
          {WORD}
        </text>
      </g>
    </svg>
  );
}
