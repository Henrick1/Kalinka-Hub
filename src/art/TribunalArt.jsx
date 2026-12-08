// Arte do Tribunal Kalinka no slot e na tela do jogo.
const CHERRY = "./kalinka-cherry.webp";

export function TribunalTile() {
  return (
    <div className="tb-tile">
      <div className="tb-tile__crest"><img src={CHERRY} alt="" /></div>
      <div className="tb-tile__plate">Tribunal Kalinka</div>
    </div>
  );
}

export function TribunalBanner({ game }) {
  return (
    <div className="tb-banner">
      <div className="tb-banner__frame tb-banner__frame--left"><em>Acusado 1</em>?</div>
      <div className="tb-banner__frame tb-banner__frame--right"><em>Acusado 2</em>?</div>
      <div className="tb-banner__crest"><img src={CHERRY} alt="" /></div>
      <div className="tb-banner__plate">Tribunal Kalinka</div>
      <div className="tb-banner__edition">{game.edition}</div>
      <div className="tb-banner__tags">
        {game.tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}
