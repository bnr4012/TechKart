import { useApp } from "../context/AppContext";

export default function Cart() {
  const {
    cartItems, cartCount,
    subtotal, totalDiscount, deliveryCharge, grandTotal,
    removeFromCart, incrementQty, decrementQty, clearCart,
    navigate, goProducts, addToast,
  } = useApp();

  function handleRemove(item) {
    removeFromCart(item.id);
    addToast(`${item.name} removed from cart`, "info");
  }

  function handleClear() {
    clearCart();
    addToast("Cart cleared", "info");
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-page section-sm">
        <div className="container">
          <div className="page-header">
            <h1>Shopping Cart</h1>
            <p>Your cart is empty</p>
          </div>
          <div className="empty-state">
            <div className="empty-state-icon">🛒</div>
            <h2 className="empty-state-title">Your cart is empty</h2>
            <p className="empty-state-text">
              Add some products to your cart to get started.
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
    <div className="cart-page section-sm">
      <div className="container">
        {/* Header */}
        <div className="cart-page-header">
          <div>
            <h1 className="section-title">Shopping Cart</h1>
            <p className="section-subtitle">{cartCount} item{cartCount !== 1 ? "s" : ""} in your cart</p>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={handleClear}>
            🗑 Clear Cart
          </button>
        </div>

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            {cartItems.map((item) => {
              const savings = (item.originalPrice - item.price) * item.quantity;
              return (
                <div key={item.id} className="cart-item card">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-img"
                    onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600"; }}
                  />
                  <div className="cart-item-info">
                    <p className="cart-item-brand">{item.brand}</p>
                    <h3 className="cart-item-name">{item.name}</h3>
                    <div className="cart-item-price-row">
                      <span className="price-current">
                        ₹{item.price.toLocaleString("en-IN")}
                      </span>
                      {item.originalPrice > item.price && (
                        <span className="price-original">
                          ₹{item.originalPrice.toLocaleString("en-IN")}
                        </span>
                      )}
                      {item.discount > 0 && (
                        <span className="badge badge-success">{item.discount}% OFF</span>
                      )}
                    </div>
                    {savings > 0 && (
                      <p className="cart-item-savings">
                        You save ₹{savings.toLocaleString("en-IN")}
                      </p>
                    )}
                    <p className="cart-item-stock">
                      {item.stock <= 5 ? `Only ${item.stock} in stock` : "In Stock"}
                    </p>
                  </div>

                  <div className="cart-item-actions">
                    <div className="qty-control">
                      <button
                        onClick={() => decrementQty(item.id)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span aria-live="polite">{item.quantity}</span>
                      <button
                        onClick={() => incrementQty(item.id)}
                        disabled={item.quantity >= item.stock}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <p className="cart-item-total">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>

                    <button
                      className="btn btn-ghost btn-sm cart-remove-btn"
                      onClick={() => handleRemove(item)}
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      🗑 Remove
                    </button>
                  </div>
                </div>
              );
            })}

            <button className="btn btn-ghost btn-sm continue-shopping" onClick={() => goProducts()}>
              ← Continue Shopping
            </button>
          </div>

          {/* Order Summary */}
          <div className="cart-summary card">
            <h2 className="cart-summary-title">Order Summary</h2>

            <div className="cart-summary-rows">
              <div className="cart-summary-row">
                <span>Subtotal ({cartCount} item{cartCount !== 1 ? "s" : ""})</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              {totalDiscount > 0 && (
                <div className="cart-summary-row discount-row">
                  <span>Discount</span>
                  <span>−₹{totalDiscount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="cart-summary-row">
                <span>Delivery</span>
                <span>
                  {deliveryCharge === 0
                    ? <span className="free-delivery">FREE</span>
                    : `₹${deliveryCharge}`}
                </span>
              </div>
              {deliveryCharge > 0 && (
                <p className="cart-free-delivery-hint">
                  Add ₹{(50000 - subtotal).toLocaleString("en-IN")} more for free delivery
                </p>
              )}
            </div>

            <hr className="divider" />

            <div className="cart-summary-total">
              <span>Total</span>
              <span>₹{grandTotal.toLocaleString("en-IN")}</span>
            </div>

            {totalDiscount > 0 && (
              <div className="alert alert-success" style={{ marginTop: "var(--space-3)" }}>
                🎉 You're saving ₹{totalDiscount.toLocaleString("en-IN")} on this order!
              </div>
            )}

            <button
              className="btn btn-primary btn-lg cart-checkout-btn"
              onClick={() => navigate("checkout")}
            >
              Proceed to Checkout →
            </button>

            <div className="cart-trust">
              <span>🔒 Secure checkout</span>
              <span>🚚 Fast delivery</span>
              <span>🔄 Easy returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
