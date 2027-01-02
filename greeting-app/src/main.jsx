import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { FavouritesProvider } from "./context/FavouritesContext";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <FavouritesProvider>
      <App />
    </FavouritesProvider>
  </BrowserRouter>
);