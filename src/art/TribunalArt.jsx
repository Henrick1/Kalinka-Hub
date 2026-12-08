// Arte do Protesto! — Tribunal Kalinka no slot e na tela do jogo.
const BURST =
  "50,0 57,22 74,4 72,27 96,14 83,38 100,50 82,60 97,84 72,72 70,98 56,78 44,100 38,77 18,94 24,70 2,78 16,56 0,44 18,36 6,12 29,26 30,3 43,22";

function Gavel({ size }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64">
      <g transform="rotate(-40 32 32)">
        <rect x="14" y="10" width="36" height="16" rx="4" fill="#6b3f22" stroke="#2a1608" strokeWidth="2.5" />
        <rect x="10" y="12" width="6" height="12" rx="2" fill="#c9a25b" stroke="#2a1608" strokeWidth="2" />
        <rect x="48" y="12" width="6" height="12" rx="2" fill="#c9a25b" stroke="#2a1608" strokeWidth="2" />
        <rect x="29" y="26" width="6" height="32" rx="3" fill="#8a5a33" stroke="#2a1608" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

function Burst({ className }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 100 100" preserveAspectRatio="none">
      <polygon points={BURST} fill="#fff" stroke="#2a1608" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function TribunalTile() {
  return (
    <div className="tb-tile">
      <Burst className="tb-tile__burst" />
      <div className="tb-tile__word">PROTESTO!</div>
      <div className="tb-tile__gavel"><Gavel size={54} /></div>
      <div className="tb-tile__sub">Tribunal Kalinka</div>
    </div>
  );
}

export function TribunalBanner({ game }) {
  return (
    <div className="tb-banner">
      <div className="tb-banner__frame tb-banner__frame--left"><span>?</span><em>Prova A</em></div>
      <div className="tb-banner__frame tb-banner__frame--right"><span>?</span><em>Prova B</em></div>
      <div className="tb-banner__center">
        <Burst className="tb-banner__burst" />
        <div className="tb-banner__word">PROTESTO!</div>
        <div className="tb-banner__sub">Tribunal Kalinka</div>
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
