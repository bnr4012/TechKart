import "./productcard.css";
function ProductCard({
  id,
    image,name,price,discount,
    isWishlisted,
    onAddToCart,
    onToggleWishlist,ratings
}) {
  return (
    <div className="card">
      <span className="discount">{discount}</span>
      <button className={`wishlisted ${isWishlisted? "active":""}`}
      onClick={onToggleWishlist}
      >
        {isWishlisted? "❤️":"🤍"}
      </button>

      <img
        alt={name}
        src={image}
        className="product-image"
      />

      <div className="rating">
        <span>{"⭐".repeat(Math.floor(ratings))}</span>
        
        <span>{"✰".repeat(5-Math.floor(ratings))}</span>
        <span style={{margin:"19px",color:"blue",border:"solid ",borderRadius:"50%",backgroundColor:"orange",padding:"3px"}}>{ratings}</span>


      </div>

      <h4 className="name">{name}</h4>


      <p className="price">{price}</p>
      <button className="button" onClick={onAddToCart}>ADD TO CART</button>
    </div>
  );
}

export default ProductCard;