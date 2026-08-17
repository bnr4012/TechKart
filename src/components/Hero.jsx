import { useApp } from "../context/AppContext";

export default function Hero() {
  const { goProducts, navigate } = useApp();

  return (
    <section className="hero" aria-label="Hero banner">
      <div className="hero-bg-shapes" aria-hidden="true">
        <div className="hero-shape hero-shape-1" />
        <div className="hero-shape hero-shape-2" />
        <div className="hero-shape hero-shape-3" />
      </div>

      <div className="container hero-content">
        <div className="hero-text">
          <p className="label-tag hero-label">India's Premium Tech Destination</p>
          <h1 className="hero-title">
            The Latest Smartphones,<br />
            <span className="hero-title-accent">All in One Place</span>
          </h1>
          <p className="hero-subtitle">
            Shop from 50+ flagship and mid-range smartphones from Apple, Samsung, Google,
            OnePlus, Xiaomi and more — with guaranteed authenticity and fast delivery.
          </p>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-num">50+</span>
              <span className="hero-stat-label">Products</span>
            </div>
            <div className="hero-stat-divider" aria-hidden="true" />
            <div className="hero-stat">
              <span className="hero-stat-num">15+</span>
              <span className="hero-stat-label">Brands</span>
            </div>
            <div className="hero-stat-divider" aria-hidden="true" />
            <div className="hero-stat">
              <span className="hero-stat-num">Free</span>
              <span className="hero-stat-label">Delivery ₹50k+</span>
            </div>
          </div>

          <div className="hero-actions">
            <button
              className="btn btn-primary btn-lg"
              onClick={() => goProducts()}
              aria-label="Shop all products"
            >
              Shop Now →
            </button>
            <button
              className="btn btn-outline btn-lg"
              onClick={() => goProducts()}
              aria-label="Explore all products"
            >
              Explore Products
            </button>
          </div>

          <div className="hero-trust">
            <span>✓ 100% Genuine</span>
            <span>✓ Easy Returns</span>
            <span>✓ Secure Payments</span>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-phone-mockup">
            <div className="phone-outer">
              <div className="phone-inner">
                <div className="phone-screen">
                  <div className="phone-notch" />
                  <div className="phone-content">
                    <div className="phone-line phone-line-lg" />
                    <div className="phone-line" />
                    <div className="phone-line phone-line-sm" />
                    <div className="phone-apps">
                      {["📱","💻","🎧","⌚","📷","🎮"].map((e,i) => (
                        <div key={i} className="phone-app">{e}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="phone-glow" />
          </div>

          <div className="hero-floating-card hero-card-1">
            <span className="fc-icon">⭐</span>
            <div>
              <div className="fc-title">Top Rated</div>
              <div className="fc-sub">4.9 / 5.0</div>
            </div>
          </div>
          <div className="hero-floating-card hero-card-2">
            <span className="fc-icon">🚚</span>
            <div>
              <div className="fc-title">Fast Delivery</div>
              <div className="fc-sub">2–5 Business Days</div>
            </div>
          </div>
          <div className="hero-floating-card hero-card-3">
            <span className="fc-icon">🔒</span>
            <div>
              <div className="fc-title">Secure</div>
              <div className="fc-sub">Payments</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
