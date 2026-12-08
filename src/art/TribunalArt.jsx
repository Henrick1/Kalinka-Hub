// Capa do Tribunal Kalinka no slot e na tela do jogo: raios vermelhos,
// a mão de terno apontando, o balão PROTESTO! e o título em dourado.

function PointingHand({ className }) {
  return (
    <svg className={className} viewBox="0 0 270 120" aria-hidden="true">
      <g stroke="#1a0a10" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        {/* manga do terno, botões e punho da camisa */}
        <path d="M-20 28 H118 V104 H-20 Z" fill="#7d1220" />
        <path d="M-20 44 H112" stroke="#b51f33" strokeWidth="6" />
        <circle cx="92" cy="86" r="5" fill="#e8c46a" strokeWidth="3" />
        <path d="M114 24 H138 V108 H114 Z" fill="#fff" />
        {/* mão fechada com o indicador esticado */}
        <rect x="136" y="34" width="62" height="70" rx="20" fill="#f3c9a3" />
        <rect x="178" y="40" width="86" height="22" rx="11" fill="#f3c9a3" />
        <rect x="146" y="22" width="46" height="20" rx="10" fill="#f3c9a3" />
        <path d="M156 70 H192 M156 86 H190" fill="none" strokeWidth="4" />
      </g>
    </svg>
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
      <div className="tb-cover__rays" />
      <PointingHand className="tb-tile__hand" />
      <Title className="tb-title tb-tile__title" />
    </div>
  );
}

export function TribunalBanner({ game }) {
  return (
    <div className="tb-cover tb-banner">
      <div className="tb-cover__rays" />
      <PointingHand className="tb-banner__hand" />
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
