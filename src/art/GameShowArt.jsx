// Capa do Kalinka Game Show no slot e na tela do jogo: o fundo de cemitério com a
// lua vermelha e o logo do jogo, tirados da arte original do Game Show.
import BG from "./gameshow-bg.webp";
import LOGO from "./gameshow-logo.webp";

export function GameShowTile() {
  return (
    <div className="gs-cover gs-tile" style={{ backgroundImage: `url(${BG})` }}>
      <div className="gs-cover__shade" />
      <img className="gs-logo gs-tile__logo" src={LOGO} alt="Kalinka Game Show" draggable="false" />
    </div>
  );
}

export function GameShowBanner({ game }) {
  return (
    <div className="gs-cover gs-banner" style={{ backgroundImage: `url(${BG})` }}>
      <div className="gs-cover__shade" />
      <img className="gs-logo gs-banner__logo" src={LOGO} alt="Kalinka Game Show" draggable="false" />
      <div className="gs-banner__edition">{game.edition}</div>
      <div className="gs-banner__tags">
        {game.tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}
