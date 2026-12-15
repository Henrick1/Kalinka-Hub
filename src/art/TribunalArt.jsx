// Capa do Court Kalinka no slot e na tela do jogo: fundo azul com linhas de ação
// e o logo do jogo (court-kalinka-logo.webp, já com fundo transparente).
import LOGO from "./court-kalinka-logo.webp";

function Logo({ className }) {
  return <img className={`tb-logo-img ${className}`} src={LOGO} alt="Court Kalinka" draggable="false" />;
}

export function TribunalTile() {
  return (
    <div className="tb-cover tb-tile">
      <div className="tb-cover__lines" />
      <div className="tb-cover__glow" />
      <Logo className="tb-tile__logo" />
    </div>
  );
}

export function TribunalBanner({ game }) {
  return (
    <div className="tb-cover tb-banner">
      <div className="tb-cover__lines" />
      <div className="tb-cover__glow" />
      <div className="tb-cover__floor" />
      <Logo className="tb-banner__logo" />
      <div className="tb-banner__edition">{game.edition}</div>
      <div className="tb-banner__tags">
        {game.tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}
