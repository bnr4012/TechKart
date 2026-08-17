import { useApp } from "../context/AppContext";

export default function Footer() {
  const { navigate, goProducts, updateFilter } = useApp();

  function handleBrand(brand) {
    updateFilter("brand", brand);
    goProducts();
  }
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <button className="navbar-logo footer-logo" onClick={() => navigate("home")}>
              <span className="logo-icon">⚡</span>
              <span className="logo-text">TechStore</span>
            </button>
            <p className="footer-tagline">
              India's premier destination for flagship and mid-range smartphones.
              Authentic products, competitive prices, fast delivery.
            </p>
            <div className="footer-badges">
              <span className="footer-badge">✓ 100% Genuine</span>
              <span className="footer-badge">✓ Easy Returns</span>
              <span className="footer-badge">✓ Secure Pay</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h3 className="footer-col-title">Quick Links</h3>
            <ul className="footer-links">
              <li><button onClick={() => navigate("home")}>Home</button></li>
              <li><button onClick={() => goProducts()}>All Products</button></li>
              <li><button onClick={() => navigate("cart")}>Cart</button></li>
              <li><button onClick={() => navigate("wishlist")}>Wishlist</button></li>
              <li><button onClick={() => navigate("orders")}>My Orders</button></li>
            </ul>
          </div>

          {/* Brands */}
          <div className="footer-col">
            <h3 className="footer-col-title">Top Brands</h3>
            <ul className="footer-links">
              {["Apple","Samsung","Google","OnePlus","Xiaomi","Realme","Motorola","Vivo"].map(b => (
                <li key={b}>
                  <button onClick={() => handleBrand(b)}>
                    {b}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="footer-col">
            <h3 className="footer-col-title">Support</h3>
            <ul className="footer-links">
              <li><span>📧 support@techstore.in</span></li>
              <li><span>📞 1800-123-4567</span></li>
              <li><span>⏰ Mon–Sat, 9 AM – 7 PM</span></li>
            </ul>
            <div className="footer-info" style={{ marginTop: "var(--space-4)" }}>
              <p className="footer-disclaimer">
                This is a <strong>portfolio demo</strong> project built with React + CSS.
                No real payments are processed.
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} TechStore. Built with React &amp; ❤️ for B.Tech Portfolio.</p>
          <p className="footer-tech">React · Vite · Pure CSS · localStorage</p>
        </div>
      </div>
    </footer>
  );
}
