import { useApp } from "../context/AppContext";

const BRANDS = [
  { name: "Apple",    emoji: "🍎", color: "#f1f5f9", dark: "#1e293b" },
  { name: "Samsung",  emoji: "🌀", color: "#eff6ff", dark: "#1e3a5f" },
  { name: "Google",   emoji: "🔵", color: "#f0fdf4", dark: "#14532d" },
  { name: "OnePlus",  emoji: "🔴", color: "#fef2f2", dark: "#450a0a" },
  { name: "Xiaomi",   emoji: "🟠", color: "#fffbeb", dark: "#451a03" },
  { name: "Realme",   emoji: "⚡", color: "#fff7ed", dark: "#431407" },
  { name: "Motorola", emoji: "📡", color: "#faf5ff", dark: "#2e1065" },
  { name: "iQOO",     emoji: "🎮", color: "#f0f9ff", dark: "#0c4a6e" },
];

const PRICE_RANGES = [
  { label: "Under ₹25,000",  min: 0,      max: 25000  },
  { label: "₹25k – ₹50k",   min: 25000,  max: 50000  },
  { label: "₹50k – ₹75k",   min: 50000,  max: 75000  },
  { label: "₹75k – ₹1 Lakh", min: 75000, max: 100000 },
  { label: "Above ₹1 Lakh",  min: 100000, max: 200000 },
];

export default function CategorySection() {
  const { goProducts, updateFilter, navigate } = useApp();

  function handleBrand(brand) {
    updateFilter("brand", brand);
    goProducts();
  }

  function handlePrice(min, max) {
    updateFilter("minPrice", min);
    updateFilter("maxPrice", max);
    goProducts();
  }

  return (
    <section className="section section-sm categories-section" aria-label="Shop by brand">
      <div className="container">
        {/* Brands */}
        <div className="section-header">
          <p className="label-tag">Browse</p>
          <h2 className="section-title">Shop by Brand</h2>
          <p className="section-subtitle">Choose from the world's leading smartphone brands</p>
        </div>

        <div className="brands-grid">
          {BRANDS.map((b) => (
            <button
              key={b.name}
              className="brand-card"
              onClick={() => handleBrand(b.name)}
              aria-label={`Shop ${b.name} phones`}
            >
              <span className="brand-emoji" aria-hidden="true">{b.emoji}</span>
              <span className="brand-name">{b.name}</span>
              <span className="brand-cta">Shop →</span>
            </button>
          ))}
        </div>

        {/* Price Ranges */}
        <div className="section-header" style={{ marginTop: "var(--space-12)" }}>
          <p className="label-tag">Filter</p>
          <h2 className="section-title">Shop by Budget</h2>
          <p className="section-subtitle">Find the perfect phone for your budget</p>
        </div>

        <div className="price-ranges-grid">
          {PRICE_RANGES.map((r) => (
            <button
              key={r.label}
              className="price-range-card"
              onClick={() => handlePrice(r.min, r.max)}
              aria-label={`Shop phones ${r.label}`}
            >
              <span className="price-range-label">{r.label}</span>
              <span className="price-range-cta">Explore →</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
