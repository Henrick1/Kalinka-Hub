import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./celular.css";
import Phone from "./Phone.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Phone />
  </StrictMode>
);
