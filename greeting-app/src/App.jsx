import { Routes, Route, NavLink } from "react-router";
import ThemeToggle from "./components/ThemeToggle";
import Home from "./pages/Home";
import Details from "./pages/Details";
import Favourites from "./pages/Favourites";

const items = [
  { id: 1, title: "First item", description: "About the first one" },
  { id: 2, title: "Second item", description: "About the second one" },
];

export default function App() {
  return (
    <div className="container">
      <nav className="header">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/favourites">Favourites</NavLink>
        <ThemeToggle />
      </nav>
      <Routes>
        <Route path="/" element={<Home items={items} />} />
        <Route path="/item/:id" element={<Details items={items} />} />
        <Route path="/favourites" element={<Favourites items={items} />} />
        <Route path="*" element={<h2>Page not found</h2>} />
      </Routes>
    </div>
  );
}