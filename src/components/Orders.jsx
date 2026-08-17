import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function Orders() {
  const { orders, goProducts, navigate } = useApp();
  const [expanded, setExpanded] = useState(null);

  if (orders.length === 0) {
    return (
      <div className="orders-page section-sm">
        <div className="container">
          <div className="page-header-inline">
            <h1 className="section-title">My Orders</h1>
          </div>
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <h2 className="empty-state-title">No orders yet</h2>
            <p className="empty-state-text">
              You haven't placed any orders. Start shopping to see them here.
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
    <div className="orders-page section-sm">
      <div className="container">
        <div className="page-header-inline">
          <div>
            <h1 className="section-title">My Orders</h1>
            <p className="section-subtitle">{orders.length} order{orders.length !== 1 ? "s" : ""} placed</p>
          </div>
          <button className="btn btn-outline btn-sm" onClick={() => goProducts()}>
            Shop More
          </button>
        </div>

        <div className="orders-list">
          {orders.map((order) => {
            const isOpen = expanded === order.id;
            const date = new Date(order.date).toLocaleDateString("en-IN", {
              day: "numeric", month: "short", year: "numeric",
            });
            const paymentLabel = { cod: "Cash on Delivery", upi: "UPI", card: "Card" }[order.paymentMethod] || order.paymentMethod;
            const itemCount = order.items.reduce((s, i) => s + i.quantity, 0);

            return (
              <div key={order.id} className="order-card card">
                {/* Order header — always visible */}
                <button
                  className="order-header"
                  onClick={() => setExpanded(isOpen ? null : order.id)}
                  aria-expanded={isOpen}
                  aria-controls={`order-body-${order.id}`}
                >
                  <div className="order-meta">
                    <div className="order-id-row">
                      <span className="order-id">{order.id}</span>
                      <span className="badge badge-success">{order.status}</span>
                    </div>
                    <div className="order-info-row">
                      <span>📅 {date}</span>
                      <span>📦 {itemCount} item{itemCount !== 1 ? "s" : ""}</span>
                      <span>💳 {paymentLabel}</span>
                    </div>
                  </div>
                  <div className="order-header-right">
                    <span className="order-total">₹{order.grandTotal.toLocaleString("en-IN")}</span>
                    <span className="order-toggle-icon">{isOpen ? "▲" : "▼"}</span>
                  </div>
                </button>

                {/* Order body — expandable */}
                {isOpen && (
                  <div id={`order-body-${order.id}`} className="order-body">
                    <hr className="divider" />

                    {/* Items */}
                    <div className="checkout-items-list">
                      {order.items.map((item) => (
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

                    <div className="order-detail-grid">
                      {/* Pricing */}
                      <div>
                        <h4 className="order-detail-heading">Price Breakdown</h4>
                        <div className="cart-summary-rows">
                          <div className="cart-summary-row">
                            <span>Subtotal</span><span>₹{order.subtotal.toLocaleString("en-IN")}</span>
                          </div>
                          {order.totalDiscount > 0 && (
                            <div className="cart-summary-row discount-row">
                              <span>Discount</span><span>−₹{order.totalDiscount.toLocaleString("en-IN")}</span>
                            </div>
                          )}
                          <div className="cart-summary-row">
                            <span>Delivery</span>
                            <span>{order.deliveryCharge === 0 ? <span className="free-delivery">FREE</span> : `₹${order.deliveryCharge}`}</span>
                          </div>
                          <div className="cart-summary-total">
                            <span>Total</span><span>₹{order.grandTotal.toLocaleString("en-IN")}</span>
                          </div>
                        </div>
                      </div>

                      {/* Delivery Info */}
                      <div>
                        <h4 className="order-detail-heading">Delivery Address</h4>
                        <div className="order-address">
                          <p><strong>{order.customer.fullName}</strong></p>
                          <p>{order.address.address}</p>
                          <p>{order.address.city}, {order.address.state} – {order.address.pincode}</p>
                          <p>📞 {order.customer.phone}</p>
                          <p>📧 {order.customer.email}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
