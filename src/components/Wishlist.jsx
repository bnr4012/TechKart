import { useApp } from "../context/AppContext";

export default function Wishlist() {
  const {
    wishlistItems, wishlistCount,
    removeFromWishlist, clearWishlist,
    addToCart, isInCart,
    goProducts, openProduct, addToast,
  } = useApp();

  function handleMoveToCart(item) {
    addToCart(item);
    removeFromWishlist(item.id);
    addToast(`${item.name} moved to cart`, "success");
  }

  function handleRemove(item) {
    removeFromWishlist(item.id);
    addToast(`${item.name} removed from wishlist`, "info");
  }

  function handleClearAll() {
    clearWishlist();
    addToast("Wishlist cleared", "info");
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page section-sm">
        <div className="container">
          <div className="page-header">
            <h1>Wishlist</h1>
            <p>Save products you love</p>
          </div>
          <div className="empty-state">
            <div className="empty-state-icon">♡</div>
            <h2 className="empty-state-title">Your wishlist is empty</h2>
            <p className="empty-state-text">
              Save your favourite products here so you can buy them later.
            </p>
            <button className="btn btn-primary" onClick={() => goProducts()}>
              Browse Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page section-sm">
      <div className="container">
        {/* Header */}
        <div className="cart-page-header">
          <div>
            <h1 className="section-title">Wishlist</h1>
            <p className="section-subtitle">
              {wishlistCount} saved product{wishlistCount !== 1 ? "s" : ""}
            </p>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={handleClearAll}>
            🗑 Clear All
          </button>
        </div>

        <div className="wishlist-grid">
          {wishlistItems.map((item) => {
            const outOfStock = item.stock === 0;
            const inCart = isInCart(item.id);
            const savings = item.originalPrice - item.price;

            return (
              <div key={item.id} className="wishlist-card card">
                {/* Image */}
                <div className="wl-image-wrap" onClick={() => openProduct(item)} role="button" tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && openProduct(item)}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="wl-image"
                    onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600"; }}
                  />
                  {outOfStock && (
                    <div className="wl-oos-overlay">Out of Stock</div>
                  )}
                </div>

                {/* Info */}
                <div className="wl-info">
                  <p className="wl-brand">{item.brand}</p>
                  <h3 className="wl-name" onClick={() => openProduct(item)}
                    role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && openProduct(item)}>
                    {item.name}
                  </h3>
                  <div className="wl-price-row">
                    <span className="price-current">₹{item.price.toLocaleString("en-IN")}</span>
                    {savings > 0 && (
                      <>
                        <span className="price-original">₹{item.originalPrice.toLocaleString("en-IN")}</span>
                        <span className="badge badge-success">{item.discount}% OFF</span>
                      </>
                    )}
                  </div>

                  <p className={`wl-stock ${outOfStock ? "out" : ""}`}>
                    {outOfStock ? "✕ Out of Stock" : "✓ In Stock"}
                  </p>
                </div>

                {/* Actions */}
                <div className="wl-actions">
                  <button
                    className={`btn btn-primary btn-sm ${inCart ? "btn-secondary" : ""}`}
                    onClick={() => handleMoveToCart(item)}
                    disabled={outOfStock}
                  >
                    {inCart ? "✓ In Cart" : "Move to Cart"}
                  </button>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => handleRemove(item)}
                    aria-label={`Remove ${item.name} from wishlist`}
                  >
                    🗑 Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: "var(--space-8)", textAlign: "center" }}>
          <button className="btn btn-outline" onClick={() => goProducts()}>
            ← Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
