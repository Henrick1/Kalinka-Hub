// Tomates jogados pela plateia (pelos celulares). O tomate sai "de dentro da tela",
// grande e perto de quem olha, voa em arco girando até o card do acusado, estoura e
// deixa uma mancha que escorre e some depois de alguns segundos.
import { useEffect, useMemo, useRef } from "react";
import "./tomato.css";

export const FLIGHT_MS = 720;
export const SPLAT_MS = 5200;

export function Tomato({ className = "" }) {
  return (
    <span className={`tomato ${className}`}>
      <span className="tomato__shine" />
      <svg className="tomato__stem" viewBox="-20 -14 40 28" aria-hidden="true">
        <path
          d="M0 -2 L-16 -8 L-6 -1 L-15 8 L-2 2 L0 12 L3 2 L16 7 L7 -1 L17 -9 L3 -3 L2 -12 Z"
          fill="#2f9a3a"
          stroke="#165c1f"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <rect x="-2" y="-13" width="4" height="9" rx="2" fill="#3b7a24" />
      </svg>
    </span>
  );
}

// t: { id, x, y, sx, sy, spin } (coordenadas no palco de 1280x720)
export function FlyingTomato({ t, onLand }) {
  const ref = useRef(null);
  const landRef = useRef(onLand);
  landRef.current = onLand;
  useEffect(() => {
    const el = ref.current;
    const dx = t.sx - t.x;
    const dy = t.sy - t.y;
    const anim = el.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(3.6) rotate(0deg)`, filter: "blur(3px)" },
        { transform: `translate(${dx * 0.42}px, ${dy * 0.42 - 170}px) scale(1.5) rotate(${t.spin * 0.5}deg)`, filter: "blur(0px)", offset: 0.45 },
        { transform: `translate(0px, 0px) scale(.55) rotate(${t.spin}deg)`, filter: "blur(0px)" },
      ],
      { duration: FLIGHT_MS, easing: "cubic-bezier(.35, .1, .65, 1)", fill: "forwards" }
    );
    anim.onfinish = () => landRef.current(t);
    return () => anim.cancel();
  }, [t]);
  return (
    <div className="flying-tomato" style={{ left: t.x, top: t.y }} ref={ref}>
      <Tomato />
    </div>
  );
}

// Números "aleatórios" fixos para cada mancha (a forma não muda a cada render).
function seeded(seed) {
  let s = seed % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function Splat({ s }) {
  const shape = useMemo(() => {
    const rnd = seeded(s.id);
    const n = 22;
    const pts = Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + rnd() * 0.12;
      // pontas e reentrâncias alternadas: forma de respingo, não de bolha
      const r = i % 2 ? 30 + rnd() * 12 : 46 + rnd() * 40;
      return [Math.cos(a) * r, Math.sin(a) * r];
    });
    // contorno suave passando pelo meio de cada par de pontos
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let d = `M${mid(pts[n - 1], pts[0]).join(" ")}`;
    pts.forEach((p, i) => {
      const m = mid(p, pts[(i + 1) % n]);
      d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
    });
    const drops = Array.from({ length: 11 }, () => {
      const a = rnd() * Math.PI * 2;
      const r = 62 + rnd() * 34;
      return { x: Math.cos(a) * r, y: Math.sin(a) * r, r: 3 + rnd() * 8 };
    });
    const drips = Array.from({ length: 3 }, () => ({ x: -30 + rnd() * 60, w: 7 + rnd() * 7, h: 30 + rnd() * 45 }));
    const seeds = Array.from({ length: 7 }, () => ({ x: -26 + rnd() * 52, y: -24 + rnd() * 48, rot: rnd() * 180 }));
    return { d, drops, drips, seeds };
  }, [s.id]);

  return (
    <div className="splat" style={{ left: s.x, top: s.y, "--rot": `${s.rot}deg`, "--size": `${s.size}px` }}>
      <svg viewBox="-110 -110 220 220" className="splat__svg" aria-hidden="true">
        <defs>
          <radialGradient id={`sg${s.id}`} cx="40%" cy="38%" r="70%">
            <stop offset="0" stopColor="#ff5a3c" />
            <stop offset=".55" stopColor="#d4180d" />
            <stop offset="1" stopColor="#8a0904" />
          </radialGradient>
        </defs>
        <g fill={`url(#sg${s.id})`}>
          {shape.drips.map((dr, i) => (
            <rect key={i} className="splat__drip" x={dr.x - dr.w / 2} y={10} width={dr.w} height={dr.h + 30} rx={dr.w / 2} style={{ animationDelay: `${0.2 + i * 0.15}s` }} />
          ))}
          <path d={shape.d} />
          {shape.drops.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={p.r} />
          ))}
        </g>
        <ellipse cx="-14" cy="-16" rx="16" ry="9" fill="rgba(255, 210, 190, .45)" transform="rotate(-30)" />
        {shape.seeds.map((p, i) => (
          <ellipse key={i} cx={p.x} cy={p.y} rx="4" ry="2.4" fill="#f7d77a" opacity=".85" transform={`rotate(${p.rot} ${p.x} ${p.y})`} />
        ))}
      </svg>
      {s.name && <span className="splat__by">{s.name}</span>}
    </div>
  );
}
