function ProductCard({name,price,category}){
    return(
        <div style={{ border:"1px solid gray", borderRadius:8,padding:12 }}>
            <h3>{name}</h3>
            <p>{category}</p>
            <p>{price}</p>
            </div>
    );
}
export default ProductCard;
