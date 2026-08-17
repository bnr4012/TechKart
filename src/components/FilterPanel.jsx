import { useApp } from "../context/AppContext";
import products from "../data/products";

// Derive unique values from product data
const ALL_CATEGORIES = [...new Set(products.map((p) => p.category))].sort();
const ALL_BRANDS = [...new Set(products.map((p) => p.brand))].sort();

const SORT_OPTIONS = [
  { value: "default",    label: "Default" },
  { value: "price-asc",  label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rating",     label: "Top Rated" },
  { value: "name-asc",   label: "Name: A → Z" },
  { value: "discount",   label: "Best Discount" },
];

export default function FilterPanel({ resultCount, onClose }) {
  const { filters, updateFilter, clearFilters, searchQuery } = useApp();

  const hasActiveFilters =
    filters.category ||
    filters.brand ||
    filters.minPrice > 0 ||
    filters.maxPrice < 200000 ||
    filters.minRating > 0 ||
    filters.inStockOnly ||
    filters.sortBy !== "default" ||
    searchQuery;

  return (
    <aside className="filter-panel" aria-label="Product filters">
      {/* Header */}
      <div className="filter-header">
        <div>
          <h2 className="filter-title">Filters</h2>
          {resultCount !== undefined && (
            <p className="filter-count">{resultCount} product{resultCount !== 1 ? "s" : ""}</p>
          )}
        </div>
        <div className="filter-header-actions">
          {hasActiveFilters && (
            <button className="btn btn-sm btn-danger" onClick={clearFilters}>
              Clear All
            </button>
          )}
          {onClose && (
            <button className="btn btn-ghost btn-icon" onClick={onClose} aria-label="Close filters">
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="filter-body">
        {/* Sort */}
        <div className="filter-section">
          <h3 className="filter-section-title">Sort By</h3>
          <div className="filter-sort-btns">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                className={`chip ${filters.sortBy === opt.value ? "active" : ""}`}
                onClick={() => updateFilter("sortBy", opt.value)}
                aria-pressed={filters.sortBy === opt.value}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <hr className="divider" />

        {/* Category */}
        <div className="filter-section">
          <h3 className="filter-section-title">Category</h3>
          <div className="filter-check-list">
            <label className="filter-check">
              <input
                type="radio"
                name="category"
                checked={filters.category === ""}
                onChange={() => updateFilter("category", "")}
              />
              All Categories
            </label>
            {ALL_CATEGORIES.map((cat) => (
              <label key={cat} className="filter-check">
                <input
                  type="radio"
                  name="category"
                  checked={filters.category === cat}
                  onChange={() => updateFilter("category", cat)}
                />
                {cat}
              </label>
            ))}
          </div>
        </div>

        <hr className="divider" />

        {/* Brand */}
        <div className="filter-section">
          <h3 className="filter-section-title">Brand</h3>
          <div className="filter-check-list filter-check-list-scroll">
            <label className="filter-check">
              <input
                type="radio"
                name="brand"
                checked={filters.brand === ""}
                onChange={() => updateFilter("brand", "")}
              />
              All Brands
            </label>
            {ALL_BRANDS.map((brand) => (
              <label key={brand} className="filter-check">
                <input
                  type="radio"
                  name="brand"
                  checked={filters.brand === brand}
                  onChange={() => updateFilter("brand", brand)}
                />
                {brand}
              </label>
            ))}
          </div>
        </div>

        <hr className="divider" />

        {/* Price Range */}
        <div className="filter-section">
          <h3 className="filter-section-title">
            Price Range
            <span className="filter-range-display">
              ₹{filters.minPrice.toLocaleString("en-IN")} –{" "}
              ₹{filters.maxPrice.toLocaleString("en-IN")}
            </span>
          </h3>
          <div className="price-range-inputs">
            <div className="form-group">
              <label className="form-label" htmlFor="min-price">Min (₹)</label>
              <input
                id="min-price"
                type="number"
                className="form-input"
                min={0}
                max={filters.maxPrice}
                step={1000}
                value={filters.minPrice}
                onChange={(e) => updateFilter("minPrice", Number(e.target.value))}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="max-price">Max (₹)</label>
              <input
                id="max-price"
                type="number"
                className="form-input"
                min={filters.minPrice}
                max={200000}
                step={1000}
                value={filters.maxPrice}
                onChange={(e) => updateFilter("maxPrice", Number(e.target.value))}
              />
            </div>
          </div>

          {/* Quick price buckets */}
          <div className="filter-sort-btns" style={{ marginTop: "var(--space-3)" }}>
            {[
              { label: "< ₹25k",    min: 0,      max: 25000  },
              { label: "₹25–50k",   min: 25000,  max: 50000  },
              { label: "₹50–75k",   min: 50000,  max: 75000  },
              { label: "> ₹75k",    min: 75000,  max: 200000 },
            ].map((b) => (
              <button
                key={b.label}
                className={`chip ${filters.minPrice === b.min && filters.maxPrice === b.max ? "active" : ""}`}
                onClick={() => { updateFilter("minPrice", b.min); updateFilter("maxPrice", b.max); }}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <hr className="divider" />

        {/* Rating */}
        <div className="filter-section">
          <h3 className="filter-section-title">Min Rating</h3>
          <div className="filter-sort-btns">
            {[0, 3, 3.5, 4, 4.5].map((r) => (
              <button
                key={r}
                className={`chip ${filters.minRating === r ? "active" : ""}`}
                onClick={() => updateFilter("minRating", r)}
                aria-pressed={filters.minRating === r}
              >
                {r === 0 ? "All" : `${r}★+`}
              </button>
            ))}
          </div>
        </div>

        <hr className="divider" />

        {/* Availability */}
        <div className="filter-section">
          <h3 className="filter-section-title">Availability</h3>
          <label className="filter-toggle">
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={(e) => updateFilter("inStockOnly", e.target.checked)}
            />
            <span>In Stock Only</span>
          </label>
        </div>
      </div>
    </aside>
  );
}
