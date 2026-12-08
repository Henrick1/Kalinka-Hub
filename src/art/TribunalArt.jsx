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

function Title({ className }) {
  return (
    <div className={className}>
      <span className="tb-title__top">Tribunal</span>
      <span className="tb-title__main">Kalinka</span>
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
