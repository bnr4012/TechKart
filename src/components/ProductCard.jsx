import { useApp } from "../context/AppContext";

function StarRating({ rating }) {
  return (
    <span className="stars" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} style={{ opacity: s <= Math.round(rating) ? 1 : 0.25 }}>★</span>
      ))}
    </span>
  );
}

export default function ProductCard({ product }) {
  const { addToCart, isInCart, toggleWishlist, isInWishlist, openProduct, addToast } = useApp();

  const inCart = isInCart(product.id);
  const inWish = isInWishlist(product.id);
  const outOfStock = product.stock === 0;

  function handleAddToCart(e) {
    e.stopPropagation();
    if (outOfStock) return;
    addToCart(product);
    addToast(`${product.name} added to cart`, "success");
  }

  function handleWishlist(e) {
    e.stopPropagation();
    toggleWishlist(product);
    addToast(
      isInWishlist(product.id)
        ? `Removed from wishlist`
        : `${product.name} added to wishlist`,
      "info"
    );
  }

  function handleView() {
    openProduct(product);
  }

  const savings = product.originalPrice - product.price;

  return (
    <article
      className={`product-card ${outOfStock ? "out-of-stock" : ""}`}
      onClick={handleView}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleView()}
      aria-label={`View ${product.name}`}
    >
      {/* Image */}
      <div className="pc-image-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="pc-image"
          loading="lazy"
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600"; }}
        />

        {/* Badges */}
        <div className="pc-badges">
          {product.badge && (
            <span className={`badge badge-${getBadgeColor(product.badge)}`}>
              {product.badge}
            </span>
          )}
          {product.discount > 0 && (
            <span className="badge badge-success">{product.discount}% OFF</span>
          )}
          {outOfStock && <span className="badge badge-danger">Out of Stock</span>}
        </div>

        {/* Wishlist */}
        <button
          className={`pc-wish-btn ${inWish ? "wished" : ""}`}
          onClick={handleWishlist}
          aria-label={inWish ? "Remove from wishlist" : "Add to wishlist"}
          title={inWish ? "Remove from wishlist" : "Add to wishlist"}
        >
          {inWish ? "♥" : "♡"}
        </button>
      </div>

      {/* Info */}
      <div className="pc-body">
        <p className="pc-brand">{product.brand}</p>
        <h3 className="pc-name" title={product.name}>{product.name}</h3>

        <div className="pc-rating">
          <StarRating rating={product.ratings} />
          <span className="pc-rating-val">{product.ratings}</span>
          <span className="pc-reviews">({product.reviews.toLocaleString("en-IN")})</span>
        </div>

        <div className="pc-price-row">
          <span className="price-current">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.originalPrice > product.price && (
            <>
              <span className="price-original">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
              <span className="price-discount">Save ₹{savings.toLocaleString("en-IN")}</span>
            </>
          )}
        </div>

        <p className="pc-stock">
          {outOfStock
            ? "Out of Stock"
            : product.stock <= 5
            ? `Only ${product.stock} left!`
            : `In Stock`}
        </p>
      </div>

      {/* Actions */}
      <div className="pc-actions" onClick={(e) => e.stopPropagation()}>
        <button
          className={`btn btn-sm ${inCart ? "btn-secondary" : "btn-primary"} pc-cart-btn`}
          onClick={handleAddToCart}
          disabled={outOfStock}
          aria-label={inCart ? "Already in cart" : `Add ${product.name} to cart`}
        >
          {outOfStock ? "Unavailable" : inCart ? "✓ In Cart" : "Add to Cart"}
        </button>
        <button
          className="btn btn-sm btn-ghost pc-view-btn"
          onClick={(e) => { e.stopPropagation(); handleView(); }}
          aria-label={`View details for ${product.name}`}
        >
          Details
        </button>
      </div>
    </article>
  );
}

function getBadgeColor(badge) {
  const map = {
    "Best Seller": "accent",
    "New": "primary",
    "Hot": "danger",
    "Deal": "success",
    "Hot Deal": "danger",
    "Clearance": "warning",
    "Gaming": "primary",
  };
  return map[badge] || "muted";
}
