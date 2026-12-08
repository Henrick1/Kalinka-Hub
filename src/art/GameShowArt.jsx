// Arte do Kalinka Game Show (Halloween) usada no slot e na tela do jogo.

function Pumpkin({ width, height, eyes = "#2a1500", stroke = 3 }) {
  return (
    <svg aria-hidden="true" width={width} height={height} viewBox="0 0 78 66">
      <path d="M39 12c-3-6-1-10 4-12" stroke="#3f7d2a" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="39" cy="40" rx="36" ry="25" fill="#f07c1b" stroke="#111" strokeWidth={stroke} />
      <path d="M27 17c-4 14-4 32 0 47M51 17c4 14 4 32 0 47" stroke="#c75d0d" strokeWidth="2.5" fill="none" />
      <path d="M22 34l8-6 4 9zM56 34l-8-6-4 9z" fill={eyes} />
      <path d="M22 47c6 7 28 7 34 0l-5 3-4-3-4 4-4-4-4 3z" fill={eyes} />
    </svg>
  );
}

export function GameShowTile() {
  return (
    <div className="gs-tile">
      <div className="gs-tile__moon" />
      <div className="gs-tile__pumpkin">
        <Pumpkin width={74} height={62} />
      </div>
      <div className="gs-tile__title">
        <div className="gs-tile__kalinka">Kalinka</div>
        <div className="gs-tile__show">Game Show</div>
      </div>
    </div>
  );
}

export function GameShowBanner({ game }) {
  return (
    <div className="gs-banner">
      <div className="gs-banner__moon" />
      <svg aria-hidden="true" className="gs-banner__hills" width="1280" height="200" viewBox="0 0 1280 200">
        <path d="M0 140 Q160 90 320 130 T640 120 T960 135 T1280 110 V200 H0Z" fill="#0d0617" />
        <path d="M980 130 v-70 l18-12 18 12 v70 M990 70 h16 M1060 128 l20-60 l20 60" stroke="#0d0617" strokeWidth="10" fill="#0d0617" />
      </svg>
      <div className="gs-banner__pumpkin">
        <Pumpkin width={230} height={196} eyes="#ffd36b" stroke={2} />
      </div>
      <div className="gs-banner__title">
        <div className="gs-banner__kalinka">Kalinka</div>
        <div className="gs-banner__show">Game Show</div>
        <div className="gs-banner__edition">{game.edition}</div>
      </div>
      <div className="gs-banner__tags">
        {game.tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}
