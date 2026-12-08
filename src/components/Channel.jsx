import { useEffect, useRef } from "react";
import { playHover } from "../sound.js";
import { Back, Play } from "./icons.jsx";

export default function Channel({ game, onBack, onPlay }) {
  const playRef = useRef(null);
  useEffect(() => playRef.current?.focus(), []);

  return (
    <div className="channel">
      <div className="channel__banner">
        <game.Banner game={game} />
      </div>
      <div className="channel__bar">
        <button className="pill pill--menu" onMouseEnter={playHover} onClick={onBack}>
          <Back /> Menu
        </button>
        <button ref={playRef} className="pill pill--play" onMouseEnter={playHover} onClick={onPlay}>
          Jogar <Play />
        </button>
      </div>
    </div>
  );
}
