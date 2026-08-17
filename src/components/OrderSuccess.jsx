import { useApp } from "../context/AppContext";

export default function OrderSuccess() {
  const { orderSuccess, navigate, goProducts } = useApp();

  if (!orderSuccess) {
    return (
      <div className="empty-state" style={{ paddingTop: "120px" }}>
        <div className="empty-state-icon">📦</div>
        <h2 className="empty-state-title">No order found</h2>
        <button className="btn btn-primary" onClick={() => goProducts()}>Browse Products</button>
      </div>
    );
  }

  const o = orderSuccess;
  const date = new Date(o.date).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });

  const paymentLabel = { cod: "Cash on Delivery", upi: "UPI", card: "Card" }[o.paymentMethod] || o.paymentMethod;

  return (
    <div className="order-success-page section-sm">
      <div className="container" style={{ maxWidth: "720px" }}>
        {/* Success header */}
        <div className="success-hero card">
          <div className="success-check">✓</div>
          <h1 className="success-title">Order Placed Successfully!</h1>
          <p className="success-subtitle">
            Thank you, {o.customer.fullName.split(" ")[0]}! Your order has been confirmed.
          </p>
          <div className="success-order-id">
            Order ID: <strong>{o.id}</strong>
          </div>
          <p className="success-date">{date}</p>
        </div>

        {/* Order Items */}
        <div className="card checkout-section" style={{ marginTop: "var(--space-4)" }}>
          <h2 className="checkout-section-title">📦 Items Ordered</h2>
          <div className="checkout-items-list">
            {o.items.map((item) => (
              <div key={item.id} className="checkout-item">
                <img src={item.image} alt={item.name} className="checkout-item-img"
                  onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600"; }} />
                <div className="checkout-item-info">
                  <p className="checkout-item-name">{item.name}</p>
                  <p className="checkout-item-meta">{item.brand} · Qty: {item.quantity}</p>
                </div>
                <span className="checkout-item-price">
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>

          <hr className="divider" />
          <div className="cart-summary-rows">
            <div className="cart-summary-row">
              <span>Subtotal</span><span>₹{o.subtotal.toLocaleString("en-IN")}</span>
            </div>
            {o.totalDiscount > 0 && (
              <div className="cart-summary-row discount-row">
                <span>Discount</span><span>−₹{o.totalDiscount.toLocaleString("en-IN")}</span>
              </div>
            )}
            <div className="cart-summary-row">
              <span>Delivery</span>
              <span>{o.deliveryCharge === 0 ? <span className="free-delivery">FREE</span> : `₹${o.deliveryCharge}`}</span>
            </div>
          </div>
          <hr className="divider" />
          <div className="cart-summary-total">
            <span>Total Paid</span>
            <span>₹{o.grandTotal.toLocaleString("en-IN")}</span>
          </div>
        </div>

        {/* Delivery Info */}
        <div className="card checkout-section" style={{ marginTop: "var(--space-4)" }}>
          <h2 className="checkout-section-title">🚚 Delivery Details</h2>
          <div className="success-details-grid">
            <div className="success-detail">
              <span className="sd-label">Name</span>
              <span className="sd-value">{o.customer.fullName}</span>
            </div>
            <div className="success-detail">
              <span className="sd-label">Email</span>
              <span className="sd-value">{o.customer.email}</span>
            </div>
            <div className="success-detail">
              <span className="sd-label">Phone</span>
              <span className="sd-value">{o.customer.phone}</span>
            </div>
            <div className="success-detail">
              <span className="sd-label">Address</span>
              <span className="sd-value">
                {o.address.address}, {o.address.city}, {o.address.state} – {o.address.pincode}
              </span>
            </div>
            <div className="success-detail">
              <span className="sd-label">Payment</span>
              <span className="sd-value">{paymentLabel}</span>
            </div>
            <div className="success-detail">
              <span className="sd-label">Status</span>
              <span className="sd-value">
                <span className="badge badge-success">{o.status}</span>
              </span>
            </div>
            <div className="success-detail">
              <span className="sd-label">Est. Delivery</span>
              <span className="sd-value">2–5 business days</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="success-cta">
          <button className="btn btn-primary btn-lg" onClick={() => goProducts()}>
            Continue Shopping
          </button>
          <button className="btn btn-secondary btn-lg" onClick={() => navigate("orders")}>
            View My Orders
          </button>
        </div>
      </div>
    </div>
  );
}
