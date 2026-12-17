// Telas da TV ligadas aos celulares: o QR code para entrar, os jogadores na tela
// inicial e o painel de jogadores e pontos (tecla J).
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { joinUrl } from "./room.js";

export function JoinQR({ code, className = "" }) {
  const [src, setSrc] = useState(null);
  useEffect(() => {
    let alive = true;
    QRCode.toDataURL(joinUrl(code), { margin: 1, width: 360, color: { dark: "#081443", light: "#ffffff" } })
      .then((url) => alive && setSrc(url))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [code]);
  return (
    <div className={`qr ${className}`}>
      {src ? <img className="qr__img" src={src} alt="QR code para entrar no jogo" /> : <div className="qr__img" />}
      <div className="qr__code">
        Sala <b>{code}</b>
      </div>
    </div>
  );
}

// Jogadores que já entraram, em fila no chão da tela inicial.
// Só mostra quem está com o celular conectado agora.
export function LobbyPlayers({ players, online }) {
  const here = players.filter((p) => online.includes(p.id));
  if (!here.length) return null;
  return (
    <ul className="lobby">
      {here.map((p) => (
        <li key={p.id} className="lobby__chip">
          {p.name}
        </li>
      ))}
    </ul>
  );
}

export function PlayersPanel({ open, host, onClose }) {
  const sorted = [...host.players].sort((a, b) => b.points - a.points);
  const here = sorted.filter((p) => host.online.includes(p.id));
  const away = sorted.filter((p) => !host.online.includes(p.id));
  const [showAway, setShowAway] = useState(false);
  const row = (p) => {
    const side = host.defenders.left === p.id ? "1" : host.defenders.right === p.id ? "2" : null;
    const debating = !!side;
    const voted = host.votes[p.id];
    return (
      <li key={p.id} className={`player ${debating ? "player--debating" : ""}`}>
        <span className={`player__dot ${host.online.includes(p.id) ? "player__dot--on" : ""}`} />
        <span className="player__name">{p.name}</span>
        {voted && (
          <span className="player__voted" title="Já votou">
            ✓
          </span>
        )}
        {debating && (
          <span className="player__mic player__mic--on" title="Defende este acusado nesta rodada (não vota)">
            Defende {side}
          </span>
        )}
        <span className="player__times" title="Vezes que já defendeu">
          {host.defended[p.id] ?? 0}×
        </span>
        <button className="player__btn" onClick={() => host.addPoints(p.id, -1)} aria-label={`Tirar ponto de ${p.name}`}>
          −
        </button>
        <span className="player__points">{p.points}</span>
        <button className="player__btn" onClick={() => host.addPoints(p.id, 1)} aria-label={`Dar ponto para ${p.name}`}>
          +
        </button>
        <button
          className="player__remove"
          onClick={() => window.confirm(`Remover ${p.name} do jogo?`) && host.removePlayer(p.id)}
          aria-label={`Remover ${p.name}`}
        >
          ×
        </button>
      </li>
    );
  };
  return (
    <aside className={`panel ${open ? "panel--open" : ""}`} aria-hidden={!open}>
      <div className="panel__head">
        <h2 className="panel__title">Jogadores</h2>
        <button className="panel__close" onClick={onClose} aria-label="Fechar">
          ×
        </button>
      </div>
      <div className="panel__join">
        <JoinQR code={host.code} className="qr--small" />
        <p className="panel__hint">
          Aponte a câmera do celular para entrar e votar.
          {host.status !== "SUBSCRIBED" && <span className="panel__offline"> Sem conexão com o servidor.</span>}
        </p>
      </div>
      {here.length === 0 ? (
        <p className="panel__empty">{sorted.length ? "Ninguém conectado agora." : "Ninguém entrou ainda."}</p>
      ) : (
        <ul className="panel__list">{here.map((p) => row(p))}</ul>
      )}
      {away.length > 0 && (
        <div className="panel__away">
          <button className="panel__away-toggle" onClick={() => setShowAway(!showAway)}>
            {showAway ? "▾" : "▸"} Fora da sala ({away.length})
          </button>
          <button
            className="panel__reset"
            onClick={() => window.confirm(`Tirar da lista ${away.length} jogador(es) que saíram?`) && host.removeAway()}
          >
            Limpar quem saiu
          </button>
        </div>
      )}
      {showAway && away.length > 0 && <ul className="panel__list panel__list--away">{away.map((p) => row(p))}</ul>}
      {host.debaters.length > 0 && (
        <button className="panel__reset panel__redraw" onClick={host.redrawDefenders}>
          Sortear outros defensores
        </button>
      )}
      {sorted.length > 0 && (
        <button className="panel__reset" onClick={() => window.confirm("Zerar os pontos de todo mundo?") && host.resetPoints()}>
          Zerar pontos
        </button>
      )}
    </aside>
  );
}
