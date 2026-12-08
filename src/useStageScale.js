import { useEffect, useState } from "react";

export const STAGE_W = 1280;
export const STAGE_H = 720;

// Telas desenhadas em 1280×720 (como uma TV) e escaladas para caber na janela.
export default function useStageScale() {
  const calc = () => Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
  const [scale, setScale] = useState(calc);
  useEffect(() => {
    const onResize = () => setScale(calc());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return scale;
}
