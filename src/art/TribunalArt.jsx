// Arte do Tribunal Kalinka no slot e na tela do jogo.
function GavelIcon({ size }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-45 30 26)">
        <rect x="14" y="14" width="32" height="14" rx="3" />
        <path d="M20 14v14M40 14v14" />
        <path d="M30 28v26" />
      </g>
      <path d="M34 56h22M38 50h14" />
    </svg>
  );
}

export function TribunalTile() {
  return (
    <div className="tb-tile">
      <div className="tb-tile__icon"><GavelIcon size={40} /></div>
      <div className="tb-tile__name">Tribunal</div>
      <div className="tb-tile__rule" />
      <div className="tb-tile__name">Kalinka</div>
    </div>
  );
}

export function TribunalBanner({ game }) {
  return (
    <div className="tb-banner">
      <div className="tb-banner__frame tb-banner__frame--left">Prova A</div>
      <div className="tb-banner__frame tb-banner__frame--right">Prova B</div>
      <div className="tb-banner__center">
        <GavelIcon size={84} />
        <div className="tb-banner__name">Tribunal<br />Kalinka</div>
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
