function ProductCard({ name, price }) {
  return (
    <div style={{ border: "1px solid gray", padding: 12, margin: 8 }}>
      <h3>{name}</h3>
      <p>₹{price}</p>
    </div>
  );
}

export default ProductCards;