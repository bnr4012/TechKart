import { useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategorySection from "./components/CategorySection";
import Footer from "./components/Footer";
import ProductGrid from "./components/ProductGrid";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import Checkout from "./components/Checkout";
import OrderSuccess from "./components/OrderSuccess";
import Orders from "./components/Orders";
import Toast from "./components/Toast";
import FeaturedSection from "./components/FeaturedSection";
import "./App.css";

function HomePage() {
  return (
    <>
      <Hero />
      <CategorySection />
      <FeaturedSection />
      <WhySection />
      <StatsSection />
      <CTASection />
    </>
  );
}

function WhySection() {
  const features = [
    { icon: "✓", title: "100% Genuine Products", desc: "Every product is sourced directly from authorised brand distributors. No fakes, ever." },
    { icon: "🚚", title: "Fast Delivery",         desc: "Get your order delivered in 2–5 business days anywhere in India." },
    { icon: "🔄", title: "Easy 7-Day Returns",    desc: "Not satisfied? Return within 7 days, no questions asked." },
    { icon: "🔒", title: "Secure Payments",       desc: "Your payment details are encrypted and never stored on our servers." },
    { icon: "🎧", title: "24/7 Support",           desc: "Our customer team is available round the clock to help you." },
    { icon: "⭐", title: "Top Rated Brands",       desc: "We carry only the most trusted smartphone brands with the best reviews." },
  ];
  return (
    <section className="section why-section">
      <div className="container">
        <div className="section-header">
          <p className="label-tag">Why Us</p>
          <h2 className="section-title">Why Choose TechStore?</h2>
          <p className="section-subtitle">We go the extra mile so your shopping experience is seamless</p>
        </div>
        <div className="why-grid">
          {features.map((f) => (
            <div key={f.title} className="why-card card">
              <span className="why-icon" aria-hidden="true">{f.icon}</span>
              <h3 className="why-title">{f.title}</h3>
              <p className="why-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { num: "50+",    label: "Products Listed" },
    { num: "15+",    label: "Top Brands" },
    { num: "10k+",   label: "Happy Customers" },
    { num: "4.8★",   label: "Average Rating" },
    { num: "₹199",   label: "Delivery Below ₹50k" },
    { num: "7 Days", label: "Easy Returns" },
  ];
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat-item">
              <span className="stat-num">{s.num}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const { goProducts } = useApp();
  return (
    <section className="cta-section section">
      <div className="container">
        <div className="cta-card">
          <p className="label-tag" style={{ color: "#93c5fd" }}>Limited Time Offers</p>
          <h2 className="cta-title">Ready to Upgrade Your Phone?</h2>
          <p className="cta-sub">
            Browse 50+ flagship and mid-range smartphones with the best prices, genuine products and fast delivery.
          </p>
          <div className="cta-actions">
            <button className="btn btn-primary btn-lg" onClick={() => goProducts()}>
              Shop All Phones →
            </button>
            <button className="btn btn-outline cta-outline-btn btn-lg" onClick={() => goProducts()}>
              View Deals
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function PageView() {
  const { view } = useApp();
  switch (view) {
    case "home":           return <HomePage />;
    case "products":       return <ProductGrid />;
    case "product-detail": return <ProductDetails />;
    case "cart":           return <Cart />;
    case "wishlist":       return <Wishlist />;
    case "checkout":       return <Checkout />;
    case "order-success":  return <OrderSuccess />;
    case "orders":         return <Orders />;
    default:               return <HomePage />;
  }
}

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="page-wrapper" id="main-content">
        <PageView />
      </main>
      <Footer />
      <Toast />
    </div>
  );
}
