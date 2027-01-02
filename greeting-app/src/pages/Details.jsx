import { useParams, useNavigate } from "react-router";
import { useFavourites } from "../context/FavouritesContext";  

export default function Details({ items }) {                    
  const { favs, toggleFav } = useFavourites();                  
  const { id } = useParams();
    const navigate = useNavigate();
  const item = items.find((i) => String(i.id) === id);
  if (!item) return <h2>Item not found</h2>;

  return (
    <>
      <button onClick={() => navigate(-1)}>Back</button>
      <h1>{item.title}</h1>
      <p>{item.description}</p>
      <button onClick={() => toggleFav(item.id)}>
        {favs.includes(item.id) ? "Remove favourite" : "Add favourite"}
      </button>
    </>
  );
}
