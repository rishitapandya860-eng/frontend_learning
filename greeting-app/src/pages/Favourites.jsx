import ItemList from "../components/ItemList";
import { useFavourites } from "../context/FavouritesContext";

export default function Favourites({ items }) {
  const { favs } = useFavourites();
  const saved = items.filter((i) => favs.includes(i.id));

  return (
    <>
      <h1>Favourites</h1>
      {saved.length === 0 ? <p>No favourites yet.</p> : <ItemList items={saved} />}
    </>
  );
}