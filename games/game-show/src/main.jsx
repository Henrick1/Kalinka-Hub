import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createHashRouter, RouterProvider } from "react-router-dom";
import "./game/styles.css";
import App from "./pages/App.jsx";
import Categories from "./pages/Categories.jsx";
import Question from "./pages/Question.jsx";
import RootLayout from "./pages/RootLayout";
import { PlayersProvider } from "./PlayersContext";

// Hash router: o jogo roda dentro de /games/game-show/ no Kalinka Hub,
// então as rotas ficam depois do "#" e funcionam em qualquer pasta.
const router = createHashRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <div>404 Not Found</div>,
    children: [
      { index: true, element: <App /> },
      { path: "categories", element: <Categories /> },
      { path: "categories/:questionId", element: <Question /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PlayersProvider>
      <RouterProvider router={router} />
    </PlayersProvider>
  </StrictMode>
);
