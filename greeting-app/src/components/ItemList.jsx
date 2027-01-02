import { Link } from "react-router";
import { useFavourites } from "../context/FavouritesContext";

export default function ItemList({ items }) {
  const { favs, toggleFav } = useFavourites();

  return (
    <ul className="card-list">
      {items.map((item) => (
        <li key={item.id} className="card">
          <Link to={`/item/${item.id}`}>{item.title}</Link>
          <button onClick={() => toggleFav(item.id)}>
            {favs.includes(item.id) ? "★" : "☆"}
          </button>
        </li>
      ))}
    </ul>
  );
}