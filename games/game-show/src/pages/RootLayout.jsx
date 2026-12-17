import { Outlet, useLocation } from "react-router-dom";
import PlayerDrawer from "../components/PlayerDrawer";
import Stage from "../game/Stage";
import bg from "../assets/bg.png";

// Moldura de todas as telas: o palco, o fundo de cemitério (a abertura revela o
// fundo sozinha) e a gaveta de jogadores.
export default function RootLayout() {
  const { pathname } = useLocation();
  const onTitle = pathname === "/";
  return (
    <Stage>
      {!onTitle && <div className="scene-bg" style={{ backgroundImage: `url(${bg})` }} />}
      {!onTitle && <div className="scene-shade" />}
      <Outlet />
      <PlayerDrawer />
    </Stage>
  );
}
