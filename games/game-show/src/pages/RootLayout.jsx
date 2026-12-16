import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";
import PlayerDrawer from "../components/PlayerDrawer";
import bg from "../assets/bg.png";

export default function RootLayout() {
  useEffect(() => {
    try {
      const started = localStorage.getItem("kg_started");
      if (started) {
        document.body.style.backgroundImage = `url(${bg})`;
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundRepeat = "no-repeat";
        document.body.style.backgroundPosition = "center top";
        document.body.style.backgroundAttachment = "fixed";
      } else {
        // ensure default grey when not started
        document.body.style.backgroundImage = "";
      }
    } catch (e) {
      // ignore
    }

    return () => {
      try {
        // no cleanup here so background persists across routes once started
      } catch (e) {}
    };
  }, []);

  return (
    <>
      <Outlet />
      <PlayerDrawer />
    </>
  );
}
