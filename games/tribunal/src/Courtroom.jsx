// Fundo da sala do tribunal (desenho próprio): sanefa vermelha, painéis de madeira,
// janela em arco com luz entre duas colunas, brasão com a balança e a cereja,
// a bancada do juiz embaixo do martelo e o piso.
export default function Courtroom() {
  return (
    <svg className="court" viewBox="0 0 1280 720" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1dbb3" />
          <stop offset="1" stopColor="#d3ad78" />
        </linearGradient>
        <linearGradient id="upper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ecd2a6" />
          <stop offset="1" stopColor="#dcb986" />
        </linearGradient>
        <linearGradient id="panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9a5a2b" />
          <stop offset="1" stopColor="#6e3916" />
        </linearGradient>
        <linearGradient id="wainscot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7d4420" />
          <stop offset="1" stopColor="#4e260c" />
        </linearGradient>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfe0ff" />
          <stop offset="1" stopColor="#fff6dc" />
        </linearGradient>
        <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff8e0" stopOpacity=".7" />
          <stop offset="1" stopColor="#fff8e0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="column" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9c3a0" />
          <stop offset=".5" stopColor="#fff4dd" />
          <stop offset="1" stopColor="#c7ab82" />
        </linearGradient>
        <linearGradient id="bench" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b3414" />
          <stop offset="1" stopColor="#3a1a07" />
        </linearGradient>
        <linearGradient id="goldG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbe7a6" />
          <stop offset=".55" stopColor="#e8c46a" />
          <stop offset="1" stopColor="#b8862c" />
        </linearGradient>
        <linearGradient id="drape" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7d0f1f" />
          <stop offset="1" stopColor="#c41e35" />
        </linearGradient>
        <radialGradient id="vignette" cx="50%" cy="45%" r="75%">
          <stop offset=".6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#1a0a02" stopOpacity=".45" />
        </radialGradient>
      </defs>

      {/* parede, faixas e painéis */}
      <rect width="1280" height="720" fill="url(#wall)" />
      <rect x="14" y="112" width="132" height="190" rx="6" fill="url(#upper)" stroke="#a9774a" strokeOpacity=".55" strokeWidth="2" /><rect x="174" y="112" width="132" height="190" rx="6" fill="url(#upper)" stroke="#a9774a" strokeOpacity=".55" strokeWidth="2" /><rect x="334" y="112" width="132" height="190" rx="6" fill="url(#upper)" stroke="#a9774a" strokeOpacity=".55" strokeWidth="2" /><rect x="494" y="112" width="132" height="190" rx="6" fill="url(#upper)" stroke="#a9774a" strokeOpacity=".55" strokeWidth="2" /><rect x="654" y="112" width="132" height="190" rx="6" fill="url(#upper)" stroke="#a9774a" strokeOpacity=".55" strokeWidth="2" /><rect x="814" y="112" width="132" height="190" rx="6" fill="url(#upper)" stroke="#a9774a" strokeOpacity=".55" strokeWidth="2" /><rect x="974" y="112" width="132" height="190" rx="6" fill="url(#upper)" stroke="#a9774a" strokeOpacity=".55" strokeWidth="2" /><rect x="1134" y="112" width="132" height="190" rx="6" fill="url(#upper)" stroke="#a9774a" strokeOpacity=".55" strokeWidth="2" />
      <rect y="330" width="1280" height="320" fill="url(#wainscot)" />
      <rect y="322" width="1280" height="14" fill="#5c2f12" />
      <rect y="320" width="1280" height="4" fill="#e8c46a" />
      <rect x="14" y="372" width="132" height="230" rx="6" fill="url(#panel)" stroke="#3d1d09" strokeWidth="3" /><rect x="26" y="384" width="108" height="206" rx="4" fill="none" stroke="#c48a4e" strokeOpacity=".45" strokeWidth="2" /><rect x="174" y="372" width="132" height="230" rx="6" fill="url(#panel)" stroke="#3d1d09" strokeWidth="3" /><rect x="186" y="384" width="108" height="206" rx="4" fill="none" stroke="#c48a4e" strokeOpacity=".45" strokeWidth="2" /><rect x="334" y="372" width="132" height="230" rx="6" fill="url(#panel)" stroke="#3d1d09" strokeWidth="3" /><rect x="346" y="384" width="108" height="206" rx="4" fill="none" stroke="#c48a4e" strokeOpacity=".45" strokeWidth="2" /><rect x="494" y="372" width="132" height="230" rx="6" fill="url(#panel)" stroke="#3d1d09" strokeWidth="3" /><rect x="506" y="384" width="108" height="206" rx="4" fill="none" stroke="#c48a4e" strokeOpacity=".45" strokeWidth="2" /><rect x="654" y="372" width="132" height="230" rx="6" fill="url(#panel)" stroke="#3d1d09" strokeWidth="3" /><rect x="666" y="384" width="108" height="206" rx="4" fill="none" stroke="#c48a4e" strokeOpacity=".45" strokeWidth="2" /><rect x="814" y="372" width="132" height="230" rx="6" fill="url(#panel)" stroke="#3d1d09" strokeWidth="3" /><rect x="826" y="384" width="108" height="206" rx="4" fill="none" stroke="#c48a4e" strokeOpacity=".45" strokeWidth="2" /><rect x="974" y="372" width="132" height="230" rx="6" fill="url(#panel)" stroke="#3d1d09" strokeWidth="3" /><rect x="986" y="384" width="108" height="206" rx="4" fill="none" stroke="#c48a4e" strokeOpacity=".45" strokeWidth="2" /><rect x="1134" y="372" width="132" height="230" rx="6" fill="url(#panel)" stroke="#3d1d09" strokeWidth="3" /><rect x="1146" y="384" width="108" height="206" rx="4" fill="none" stroke="#c48a4e" strokeOpacity=".45" strokeWidth="2" />
      <rect y="640" width="1280" height="80" fill="#3a1d0a" />
      <path d="M0 640 H1280" stroke="#e8c46a" strokeWidth="3" />
      <path d="M0 668 H1280 M0 694 H1280" stroke="#2a1306" strokeWidth="2" opacity=".6" />

      {/* janela em arco com raios de luz */}
      <path d="M572 330 V120 A68 68 0 0 1 708 120 V330 Z" fill="#5c2f12" />
      <path d="M582 330 V122 A58 58 0 0 1 698 122 V330 Z" fill="url(#sky)" />
      <path d="M640 64 V330 M582 200 H698" stroke="#5c2f12" strokeWidth="6" />
      <path d="M582 330 L698 330 L760 720 L520 720 Z" fill="url(#ray)" opacity=".55" />

      {/* colunas */}
      {[548, 708].map((x) => (
        <g key={x}>
          <rect x={x} y="40" width="24" height="600" fill="url(#column)" stroke="#9c7a4c" strokeWidth="2" />
          <path d={`M${x + 8} 60 V620 M${x + 16} 60 V620`} stroke="#b89466" strokeWidth="2" opacity=".6" />
          <rect x={x - 6} y="36" width="36" height="14" rx="3" fill="url(#goldG)" stroke="#8a6a1e" strokeWidth="2" />
          <rect x={x - 6} y="626" width="36" height="14" rx="3" fill="url(#goldG)" stroke="#8a6a1e" strokeWidth="2" />
        </g>
      ))}

      {/* brasão: balança da justiça com a cereja */}
      <g transform="translate(640 132)">
        <circle r="56" fill="url(#goldG)" stroke="#2a1306" strokeWidth="5" />
        <circle r="44" fill="#7d0f1f" stroke="#fbe7a6" strokeWidth="3" />
        <g stroke="#fbe7a6" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M0 -26 V24 M-14 26 H14 M-28 -14 H28" />
          <path d="M-28 -14 L-36 6 M-28 -14 L-20 6 M28 -14 L20 6 M28 -14 L36 6" strokeWidth="2.5" />
          <path d="M-38 6 Q-28 16 -18 6 Z M18 6 Q28 16 38 6 Z" fill="#fbe7a6" />
        </g>
        <circle cx="-6" cy="-30" r="7" fill="#e0263f" stroke="#2a1306" strokeWidth="2" />
        <circle cx="6" cy="-28" r="7" fill="#e0263f" stroke="#2a1306" strokeWidth="2" />
        <path d="M-6 -37 Q0 -50 8 -46 M6 -35 Q4 -44 8 -46" stroke="#2a1306" strokeWidth="2" fill="none" />
      </g>

      {/* bancada do juiz */}
      <path d="M534 450 H746 V720 H534 Z" fill="url(#bench)" stroke="#2a1306" strokeWidth="4" />
      <rect x="524" y="436" width="232" height="22" rx="4" fill="url(#goldG)" stroke="#2a1306" strokeWidth="3" />
      <rect x="556" y="484" width="168" height="130" rx="8" fill="none" stroke="#e8c46a" strokeWidth="3" opacity=".7" />
      <rect x="570" y="498" width="140" height="102" rx="6" fill="#5a2a0d" stroke="#2a1306" strokeWidth="2" />

      {/* sanefa vermelha com acabamento dourado */}
      <path d="M0 0 H1280 V46 A40 30 0 0 1 1200 46 A40 30 0 0 1 1120 46 A40 30 0 0 1 1040 46 A40 30 0 0 1 960 46 A40 30 0 0 1 880 46 A40 30 0 0 1 800 46 A40 30 0 0 1 720 46 A40 30 0 0 1 640 46 A40 30 0 0 1 560 46 A40 30 0 0 1 480 46 A40 30 0 0 1 400 46 A40 30 0 0 1 320 46 A40 30 0 0 1 240 46 A40 30 0 0 1 160 46 A40 30 0 0 1 80 46 A40 30 0 0 1 0 46 Z" fill="url(#drape)" />
      <path d="M0 0 H1280 V12 H0 Z" fill="#5c0a16" />
      <path d="M0 46 A40 30 0 0 0 80 46 A40 30 0 0 0 160 46 A40 30 0 0 0 240 46 A40 30 0 0 0 320 46 A40 30 0 0 0 400 46 A40 30 0 0 0 480 46 A40 30 0 0 0 560 46 A40 30 0 0 0 640 46 A40 30 0 0 0 720 46 A40 30 0 0 0 800 46 A40 30 0 0 0 880 46 A40 30 0 0 0 960 46 A40 30 0 0 0 1040 46 A40 30 0 0 0 1120 46 A40 30 0 0 0 1200 46 A40 30 0 0 0 1280 46 " stroke="#e8c46a" strokeWidth="4" fill="none" />

      <rect width="1280" height="720" fill="url(#vignette)" />
    </svg>
  );
}
