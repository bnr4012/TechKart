import { useState } from "react";
import { useApp } from "../context/AppContext";
import products from "../data/products";
import ProductCard from "./ProductCard";

function StarRating({ rating }) {
  return (
    <span className="stars" aria-label={`${rating} stars out of 5`}>
      {[1,2,3,4,5].map((s) => (
        <span key={s} style={{ opacity: s <= Math.round(rating) ? 1 : 0.25 }}>★</span>
      ))}
    </span>
  );
}

export default function ProductDetails() {
  const {
    selectedProduct: product,
    addToCart, isInCart,
    toggleWishlist, isInWishlist,
    addToast, navigate, goProducts,
  } = useApp();

  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="empty-state" style={{ paddingTop: "120px" }}>
        <div className="empty-state-icon">📦</div>
        <h2 className="empty-state-title">Product not found</h2>
        <button className="btn btn-primary" onClick={() => goProducts()}>Browse Products</button>
      </div>
    );
  }

  const inCart = isInCart(product.id);
  const inWish = isInWishlist(product.id);
  const outOfStock = product.stock === 0;
  const savings = product.originalPrice - product.price;

  function handleAddToCart() {
    if (outOfStock) return;
    addToCart(product, qty);
    addToast(`${product.name} (×${qty}) added to cart`, "success");
  }

  function handleBuyNow() {
    if (outOfStock) return;
    addToCart(product, qty);
    addToast(`${product.name} added to cart`, "success");
    navigate("checkout");
  }

  function handleWishlist() {
    toggleWishlist(product);
    addToast(
      inWish ? "Removed from wishlist" : `${product.name} added to wishlist`,
      "info"
    );
  }

  // Related products: same brand or category, excluding current
  const related = products
    .filter((p) => p.id !== product.id && (p.brand === product.brand || p.category === product.category))
    .slice(0, 4);

  return (
    <div className="product-detail-page section-sm">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <span onClick={() => navigate("home")}>Home</span>
          <span className="sep">›</span>
          <span onClick={() => goProducts()}>Products</span>
          <span className="sep">›</span>
          <span onClick={() => goProducts(product.brand)}>{product.brand}</span>
          <span className="sep">›</span>
          <span className="current">{product.name}</span>
        </nav>

        <div className="pd-layout">
          {/* Image */}
          <div className="pd-image-col">
            <div className="pd-image-wrap">
              <img
                src={product.image}
                alt={product.name}
                className="pd-image"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600";
                }}
              />
              {product.badge && (
                <span className={`badge badge-${getBadgeColor(product.badge)} pd-badge`}>
                  {product.badge}
                </span>
              )}
            </div>

            {/* Wishlist full button */}
            <button
              className={`btn btn-outline pd-wish-btn ${inWish ? "wished" : ""}`}
              onClick={handleWishlist}
            >
              {inWish ? "♥ In Wishlist" : "♡ Add to Wishlist"}
            </button>
          </div>

          {/* Info */}
          <div className="pd-info-col">
            <p className="pd-brand">{product.brand} · {product.category}</p>
            <h1 className="pd-name">{product.name}</h1>

            {/* Rating */}
            <div className="pd-rating-row">
              <StarRating rating={product.ratings} />
              <span className="pd-rating-val">{product.ratings}</span>
              <span className="pd-reviews">{product.reviews.toLocaleString("en-IN")} reviews</span>
            </div>

            {/* Price */}
            <div className="pd-price-block">
              <span className="pd-price">₹{product.price.toLocaleString("en-IN")}</span>
              {savings > 0 && (
                <>
                  <span className="pd-original">₹{product.originalPrice.toLocaleString("en-IN")}</span>
                  <span className="badge badge-success pd-discount">{product.discount}% OFF</span>
                </>
              )}
            </div>
            {savings > 0 && (
              <p className="pd-savings">
                You save ₹{savings.toLocaleString("en-IN")} on this product
              </p>
            )}

            {/* Stock status */}
            <p className={`pd-stock-label ${outOfStock ? "out" : product.stock <= 5 ? "low" : "ok"}`}>
              {outOfStock
                ? "✕ Out of Stock"
                : product.stock <= 5
                ? `⚠ Only ${product.stock} units left`
                : "✓ In Stock"}
            </p>

            {/* Description */}
            <p className="pd-description">{product.description}</p>

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div className="pd-features">
                <h3 className="pd-features-title">Key Features</h3>
                <ul className="pd-features-list">
                  {product.features.map((f, i) => (
                    <li key={i}>
                      <span className="pd-feature-dot" aria-hidden="true">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quantity */}
            {!outOfStock && (
              <div className="pd-qty-row">
                <span className="pd-qty-label">Quantity:</span>
                <div className="qty-control">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    disabled={qty <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span aria-live="polite">{qty}</span>
                  <button
                    onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                    disabled={qty >= product.stock}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <span className="pd-qty-hint">Max: {product.stock}</span>
              </div>
            )}

            {/* CTA buttons */}
            <div className="pd-cta-row">
              <button
                className="btn btn-primary btn-lg pd-cart-btn"
                onClick={handleAddToCart}
                disabled={outOfStock}
              >
                {outOfStock ? "Out of Stock" : inCart ? "✓ Added to Cart" : "Add to Cart"}
              </button>
              <button
                className="btn btn-accent btn-lg pd-buy-btn"
                onClick={handleBuyNow}
                disabled={outOfStock}
              >
                Buy Now
              </button>
            </div>

            {/* Trust badges */}
            <div className="pd-trust">
              <span>🚚 Free delivery on orders ₹50k+</span>
              <span>🔄 7-day easy returns</span>
              <span>🛡 1-year warranty</span>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="pd-related">
            <h2 className="section-title" style={{ marginBottom: "var(--space-6)" }}>
              You may also like
            </h2>
            <div className="grid-auto">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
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
