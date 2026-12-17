// Palco fixo de 1280x720 que escala para caber na janela inteira, sem barras de
// rolagem em nenhuma tela (igual aos outros jogos do Kalinka Hub).
import { useEffect, useState } from "react";

export const STAGE_W = 1280;
export const STAGE_H = 720;

function useStageScale() {
  const calc = () => Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
  const [scale, setScale] = useState(calc);
  useEffect(() => {
    const onResize = () => setScale(calc());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return scale;
}

export default function Stage({ children }) {
  const scale = useStageScale();
  return (
    <div className="viewport">
      <div className="stage" style={{ transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}
