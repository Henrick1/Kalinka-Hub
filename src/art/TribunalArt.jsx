import { useId } from "react";

// Capa do Tribunal Kalinka no slot e na tela do jogo: fundo azul com linhas de ação,
// o personagem da capa (imagem), o balão PROTESTO! e o título.

// Imagem do personagem da capa: a primeira imagem da pasta tribunal-capa/.
const COVER_IMAGES = import.meta.glob("./tribunal-capa/*.{png,webp,jpg,jpeg}", {
  eager: true,
  query: "?url",
  import: "default",
});
const COVER = Object.values(COVER_IMAGES)[0];

function CoverFigure({ className }) {
  if (COVER) return <img className={`tb-figure ${className}`} src={COVER} alt="" />;
  return (
    <div className={`tb-figure tb-figure--empty ${className}`}>
      <svg viewBox="0 0 100 120" aria-hidden="true">
        <circle cx="50" cy="34" r="20" />
        <path d="M12 120 C12 82 28 66 50 66 C72 66 88 82 88 120 Z" />
      </svg>
      <span>Imagem da capa</span>
    </div>
  );
}

function ShoutBubble({ className }) {
  return (
    <svg className={className} viewBox="0 0 400 200" aria-hidden="true">
      <defs>
        <linearGradient id="tb-shout" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset=".45" stopColor="#ff9a3c" />
          <stop offset="1" stopColor="#e0263f" />
        </linearGradient>
      </defs>
      <polygon
        points="30,40 80,22 92,4 136,24 178,2 204,22 252,4 278,26 326,12 342,36 392,36 374,78 398,104 372,130 392,170 340,168 322,192 270,178 226,198 196,178 146,196 116,176 66,190 52,166 6,166 26,132 2,104 28,76 10,40"
        fill="#fff" stroke="#1a0a10" strokeWidth="6" strokeLinejoin="round"
      />
      <text x="200" y="124" textAnchor="middle" textLength="320" lengthAdjust="spacingAndGlyphs"
        className="tb-shout__word" transform="skewX(-8) translate(16 0)">
        PROTESTO!
      </text>
    </svg>
  );
}

// Estrela de 4 pontas em X: pontas compridas nas diagonais, cintura fina entre elas.
function starPoints(long, short) {
  const pts = [];
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? long : short;
    const a = ((45 + i * 45) * Math.PI) / 180;
    pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
  }
  return pts.join(" ");
}

// Logo: letras serifadas grossas em degradê azul, contorno branco e preto,
// com um brilho em estrela atrás do "T".
function Title({ className }) {
  const id = useId().replace(/:/g, "");
  const words = [
    { text: "Tribunal", x: 64, y: 176, size: 96, length: 420 },
    { text: "Kalinka", x: 150, y: 298, size: 124, length: 452 },
  ];
  return (
    <div className={className}>
      <svg className="tb-logo" viewBox="0 0 620 326" aria-label="Tribunal Kalinka" role="img">
        <defs>
          <linearGradient id={`${id}-blue`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#36a6f0" />
            <stop offset=".5" stopColor="#0e62c2" />
            <stop offset="1" stopColor="#06215f" />
          </linearGradient>
          <radialGradient id={`${id}-spark`} gradientUnits="userSpaceOnUse" r="98">
            <stop offset="0" stopColor="#fff36b" />
            <stop offset=".35" stopColor="#ffc21a" />
            <stop offset="1" stopColor="#f08a12" />
          </radialGradient>
          <radialGradient id={`${id}-glow`}>
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".5" stopColor="#fff200" />
            <stop offset="1" stopColor="#fff200" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* brilho em estrela: X preto comprido, disco preto, anel laranja e estrela amarela */}
        <g transform="translate(92 58)">
          <polygon points={starPoints(150, 13)} fill="#0a0a0a" />
          <circle r="80" fill="#0a0a0a" />
          <circle r="66" fill="none" stroke="#f39a1d" strokeWidth="5" strokeDasharray="300 115" transform="rotate(150)" />
          <polygon points={starPoints(98, 10)} fill={`url(#${id}-spark)`} />
          <circle r="22" fill={`url(#${id}-glow)`} />
          <circle r="11" fill="#fff8a8" />
        </g>

        {words.map((w) => (
          <g key={w.text} className="tb-logo__word" fontSize={w.size}>
            <text x={w.x} y={w.y} textLength={w.length} lengthAdjust="spacingAndGlyphs" className="tb-logo__outer">
              {w.text}
            </text>
            <text x={w.x} y={w.y} textLength={w.length} lengthAdjust="spacingAndGlyphs" className="tb-logo__inner">
              {w.text}
            </text>
            <text x={w.x} y={w.y} textLength={w.length} lengthAdjust="spacingAndGlyphs" fill={`url(#${id}-blue)`}>
              {w.text}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function TribunalTile() {
  return (
    <div className="tb-cover tb-tile">
      <div className="tb-cover__lines" />
      <div className="tb-cover__glow" />
      <CoverFigure className="tb-tile__figure" />
      <Title className="tb-title tb-tile__title" />
    </div>
  );
}

export function TribunalBanner({ game }) {
  return (
    <div className="tb-cover tb-banner">
      <div className="tb-cover__lines" />
      <div className="tb-cover__glow" />
      <div className="tb-cover__floor" />
      <CoverFigure className="tb-banner__figure" />
      <ShoutBubble className="tb-banner__shout" />
      <div className="tb-banner__lockup">
        <Title className="tb-title tb-banner__title" />
        <div className="tb-banner__edition">{game.edition}</div>
      </div>
      <div className="tb-banner__tags">
        {game.tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}
