import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createHashRouter, Navigate, RouterProvider } from "react-router-dom";
import "./index.css";
import Categories from "./pages/Categories.jsx";
import Question from "./pages/Question.jsx";

// Hash router: o jogo roda dentro de /games/game-show/ no Kalinka Hub,
// então as rotas ficam depois do "#" e funcionam em qualquer pasta.
const router = createHashRouter([
  {
    path: "/",
    element: <Navigate to="/categories" replace />,
    errorElement: <div>404 Not Found</div>,
  },
  {
    path: "/categories",
    element: <Categories />,
  },
  {
    path: "/categories/:questionId",
    element: <Question />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
