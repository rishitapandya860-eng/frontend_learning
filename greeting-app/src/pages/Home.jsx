import ItemList from "../components/ItemList";

export default function Home(props) {
  return (
    <>
      <h1>Home</h1>
      <ItemList {...props} />
    </>
  );
}
