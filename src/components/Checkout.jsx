import { useState } from "react";
import { useApp } from "../context/AppContext";

const INDIAN_STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat",
  "Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh",
  "Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab",
  "Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh",
  "Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh",
];

const PAYMENT_METHODS = [
  { id: "cod",  label: "Cash on Delivery", icon: "💵", desc: "Pay when your order arrives" },
  { id: "upi",  label: "UPI",              icon: "📱", desc: "Google Pay, PhonePe, Paytm, etc." },
  { id: "card", label: "Credit / Debit Card", icon: "💳", desc: "Visa, Mastercard, RuPay" },
];

const EMPTY_FORM = {
  fullName: "", email: "", phone: "",
  address: "", city: "", state: "", pincode: "",
  paymentMethod: "cod",
  upiId: "", cardNumber: "", cardExpiry: "", cardCvv: "", cardName: "",
};

const EMPTY_ERRORS = Object.fromEntries(Object.keys(EMPTY_FORM).map((k) => [k, ""]));

export default function Checkout() {
  const {
    cartItems, cartCount, subtotal, totalDiscount, deliveryCharge, grandTotal,
    placeOrder, navigate, goProducts,
  } = useApp();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState(EMPTY_ERRORS);
  const [submitting, setSubmitting] = useState(false);

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page section-sm">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">🛒</div>
            <h2 className="empty-state-title">Cart is empty</h2>
            <p className="empty-state-text">Add products to your cart before checking out.</p>
            <button className="btn btn-primary" onClick={() => goProducts()}>Browse Products</button>
          </div>
        </div>
      </div>
    );
  }

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
  }

  function validate() {
    const e = { ...EMPTY_ERRORS };
    let valid = true;

    if (!form.fullName.trim() || form.fullName.trim().length < 3) {
      e.fullName = "Full name must be at least 3 characters."; valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Enter a valid email address."; valid = false;
    }
    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      e.phone = "Enter a valid 10-digit Indian mobile number."; valid = false;
    }
    if (!form.address.trim() || form.address.trim().length < 10) {
      e.address = "Enter a complete street address (min 10 chars)."; valid = false;
    }
    if (!form.city.trim()) {
      e.city = "City is required."; valid = false;
    }
    if (!form.state) {
      e.state = "Please select a state."; valid = false;
    }
    if (!/^\d{6}$/.test(form.pincode)) {
      e.pincode = "Enter a valid 6-digit pincode."; valid = false;
    }

    if (form.paymentMethod === "upi") {
      if (!/^[\w.\-]{2,256}@[a-zA-Z]{2,64}$/.test(form.upiId)) {
        e.upiId = "Enter a valid UPI ID (e.g. name@upi)."; valid = false;
      }
    }
    if (form.paymentMethod === "card") {
      if (!/^\d{16}$/.test(form.cardNumber.replace(/\s/g, ""))) {
        e.cardNumber = "Enter a valid 16-digit card number."; valid = false;
      }
      if (!/^\d{2}\/\d{2}$/.test(form.cardExpiry)) {
        e.cardExpiry = "Enter expiry in MM/YY format."; valid = false;
      }
      if (!/^\d{3,4}$/.test(form.cardCvv)) {
        e.cardCvv = "Enter a valid 3 or 4-digit CVV."; valid = false;
      }
      if (!form.cardName.trim()) {
        e.cardName = "Name on card is required."; valid = false;
      }
    }

    setErrors(e);
    return valid;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    setTimeout(() => {
      placeOrder({
        items: cartItems,
        subtotal,
        totalDiscount,
        deliveryCharge,
        grandTotal,
        customer: {
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
        },
        address: {
          address: form.address,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
        },
        paymentMethod: form.paymentMethod,
      });
      setSubmitting(false);
    }, 800);
  }

  return (
    <div className="checkout-page section-sm">
      <div className="container">
        <div className="page-header-inline">
          <h1 className="section-title">Checkout</h1>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate("cart")}>
            ← Back to Cart
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="checkout-layout">
          {/* LEFT: Form */}
          <div className="checkout-form-col">
            {/* Customer Info */}
            <div className="card checkout-section">
              <h2 className="checkout-section-title">👤 Customer Information</h2>
              <div className="form-grid-2">
                <Field label="Full Name *" error={errors.fullName}>
                  <input className={`form-input ${errors.fullName ? "error" : ""}`}
                    type="text" placeholder="Rahul Sharma" value={form.fullName}
                    onChange={(e) => set("fullName", e.target.value)} autoComplete="name" />
                </Field>
                <Field label="Email Address *" error={errors.email}>
                  <input className={`form-input ${errors.email ? "error" : ""}`}
                    type="email" placeholder="rahul@email.com" value={form.email}
                    onChange={(e) => set("email", e.target.value)} autoComplete="email" />
                </Field>
                <Field label="Phone Number *" error={errors.phone}>
                  <input className={`form-input ${errors.phone ? "error" : ""}`}
                    type="tel" placeholder="9876543210" maxLength={10} value={form.phone}
                    onChange={(e) => set("phone", e.target.value.replace(/\D/, ""))} autoComplete="tel" />
                </Field>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="card checkout-section">
              <h2 className="checkout-section-title">📍 Shipping Address</h2>
              <div className="form-grid-1">
                <Field label="Street Address *" error={errors.address}>
                  <input className={`form-input ${errors.address ? "error" : ""}`}
                    type="text" placeholder="Flat 4B, Sunrise Apartments, MG Road"
                    value={form.address} onChange={(e) => set("address", e.target.value)}
                    autoComplete="street-address" />
                </Field>
              </div>
              <div className="form-grid-3">
                <Field label="City *" error={errors.city}>
                  <input className={`form-input ${errors.city ? "error" : ""}`}
                    type="text" placeholder="Mumbai" value={form.city}
                    onChange={(e) => set("city", e.target.value)} autoComplete="address-level2" />
                </Field>
                <Field label="State *" error={errors.state}>
                  <select className={`form-select ${errors.state ? "error" : ""}`}
                    value={form.state} onChange={(e) => set("state", e.target.value)}>
                    <option value="">Select State</option>
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Pincode *" error={errors.pincode}>
                  <input className={`form-input ${errors.pincode ? "error" : ""}`}
                    type="text" placeholder="400001" maxLength={6} value={form.pincode}
                    onChange={(e) => set("pincode", e.target.value.replace(/\D/, ""))}
                    autoComplete="postal-code" />
                </Field>
              </div>
            </div>

            {/* Payment */}
            <div className="card checkout-section">
              <h2 className="checkout-section-title">💳 Payment Method</h2>
              <div className="payment-methods">
                {PAYMENT_METHODS.map((pm) => (
                  <label
                    key={pm.id}
                    className={`payment-option ${form.paymentMethod === pm.id ? "selected" : ""}`}
                  >
                    <input
                      type="radio" name="payment" value={pm.id}
                      checked={form.paymentMethod === pm.id}
                      onChange={() => set("paymentMethod", pm.id)}
                    />
                    <span className="payment-icon">{pm.icon}</span>
                    <div>
                      <span className="payment-label">{pm.label}</span>
                      <span className="payment-desc">{pm.desc}</span>
                    </div>
                  </label>
                ))}
              </div>

              {/* UPI Fields */}
              {form.paymentMethod === "upi" && (
                <div className="payment-extra" style={{ marginTop: "var(--space-4)" }}>
                  <Field label="UPI ID *" error={errors.upiId}>
                    <input className={`form-input ${errors.upiId ? "error" : ""}`}
                      type="text" placeholder="yourname@upi" value={form.upiId}
                      onChange={(e) => set("upiId", e.target.value)} />
                  </Field>
                  <div className="alert alert-info" style={{ marginTop: "var(--space-3)" }}>
                    ℹ This is a demo. No real UPI payment will be processed.
                  </div>
                </div>
              )}

              {/* Card Fields */}
              {form.paymentMethod === "card" && (
                <div className="payment-extra" style={{ marginTop: "var(--space-4)" }}>
                  <div className="form-grid-1">
                    <Field label="Card Number *" error={errors.cardNumber}>
                      <input className={`form-input ${errors.cardNumber ? "error" : ""}`}
                        type="text" placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        value={form.cardNumber}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, "").slice(0, 16);
                          const spaced = val.replace(/(.{4})/g, "$1 ").trim();
                          set("cardNumber", spaced);
                        }} />
                    </Field>
                  </div>
                  <div className="form-grid-3">
                    <Field label="Expiry (MM/YY) *" error={errors.cardExpiry}>
                      <input className={`form-input ${errors.cardExpiry ? "error" : ""}`}
                        type="text" placeholder="08/27" maxLength={5} value={form.cardExpiry}
                        onChange={(e) => {
                          let v = e.target.value.replace(/\D/g, "").slice(0, 4);
                          if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2);
                          set("cardExpiry", v);
                        }} />
                    </Field>
                    <Field label="CVV *" error={errors.cardCvv}>
                      <input className={`form-input ${errors.cardCvv ? "error" : ""}`}
                        type="password" placeholder="•••" maxLength={4} value={form.cardCvv}
                        onChange={(e) => set("cardCvv", e.target.value.replace(/\D/g, "").slice(0, 4))}
                        autoComplete="cc-csc" />
                    </Field>
                    <Field label="Name on Card *" error={errors.cardName}>
                      <input className={`form-input ${errors.cardName ? "error" : ""}`}
                        type="text" placeholder="RAHUL SHARMA" value={form.cardName}
                        onChange={(e) => set("cardName", e.target.value.toUpperCase())} />
                    </Field>
                  </div>
                  <div className="alert alert-info" style={{ marginTop: "var(--space-3)" }}>
                    ℹ This is a demo. No real card payment will be processed.
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Summary */}
          <div className="checkout-summary-col">
            <div className="card checkout-section">
              <h2 className="checkout-section-title">🧾 Order Summary</h2>

              <div className="checkout-items-list">
                {cartItems.map((item) => (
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
                  <span>Subtotal</span>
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
                  <span>{deliveryCharge === 0 ? <span className="free-delivery">FREE</span> : `₹${deliveryCharge}`}</span>
                </div>
              </div>

              <hr className="divider" />

              <div className="cart-summary-total">
                <span>Total</span>
                <span>₹{grandTotal.toLocaleString("en-IN")}</span>
              </div>

              {totalDiscount > 0 && (
                <p className="checkout-savings">
                  🎉 You save ₹{totalDiscount.toLocaleString("en-IN")}
                </p>
              )}

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                style={{ width: "100%", marginTop: "var(--space-5)" }}
                disabled={submitting}
              >
                {submitting ? "Placing Order…" : `Place Order · ₹${grandTotal.toLocaleString("en-IN")}`}
              </button>

              <p className="checkout-disclaimer">
                🔒 This is a frontend demo. No real payment will be processed.
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      {children}
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}
