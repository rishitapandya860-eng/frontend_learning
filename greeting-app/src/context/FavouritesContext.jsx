import { createContext, useContext, useState, useEffect } from "react";

const FavouritesContext = createContext(null);

export function FavouritesProvider({ children }) {
  const [favs, setFavs] = useState(
    () => JSON.parse(localStorage.getItem("favs")) ?? []
  );

  useEffect(() => {
    localStorage.setItem("favs", JSON.stringify(favs));
  }, [favs]);

  const toggleFav = (id) =>
    setFavs((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );

  return (
    <FavouritesContext value={{ favs, toggleFav }}>
      {children}
    </FavouritesContext>
  );
}

export const useFavourites = () => useContext(FavouritesContext);
