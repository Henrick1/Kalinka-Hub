import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./tribunal.css";
import App from "./App.jsx";
import { isUnlocked } from "../../../src/lock.js";

// Trancado no hub: sem a liberação desta aba (9 seis vezes no menu), a página do
// jogo volta para o hub em vez de abrir.
if (!isUnlocked()) location.replace(new URL("../../index.html", location.href));
else createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
