import { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import products from "../data/products";
import ProductCard from "./ProductCard";
import FilterPanel from "./FilterPanel";

export default function ProductGrid() {
  const { searchQuery, setSearchQuery, filters, clearFilters } = useApp();
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.description && p.description.toLowerCase().includes(q))
      );
    }

    // Category
    if (filters.category) {
      list = list.filter((p) => p.category === filters.category);
    }

    // Brand
    if (filters.brand) {
      list = list.filter((p) => p.brand === filters.brand);
    }

    // Price
    list = list.filter(
      (p) => p.price >= filters.minPrice && p.price <= filters.maxPrice
    );

    // Rating
    if (filters.minRating > 0) {
      list = list.filter((p) => p.ratings >= filters.minRating);
    }

    // Stock
    if (filters.inStockOnly) {
      list = list.filter((p) => p.stock > 0);
    }

    // Sort
    switch (filters.sortBy) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.ratings - a.ratings || b.reviews - a.reviews);
        break;
      case "name-asc":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "discount":
        list.sort((a, b) => b.discount - a.discount);
        break;
      default:
        break;
    }

    return list;
  }, [searchQuery, filters]);

  const hasActiveFilters =
    filters.category ||
    filters.brand ||
    filters.minPrice > 0 ||
    filters.maxPrice < 200000 ||
    filters.minRating > 0 ||
    filters.inStockOnly ||
    filters.sortBy !== "default" ||
    searchQuery.trim();

  return (
    <section className="products-page section-sm" aria-label="Product catalog">
      <div className="container">
        {/* Page Header */}
        <div className="products-header">
          <div>
            <h1 className="section-title">
              {searchQuery ? `Results for "${searchQuery}"` : "All Products"}
            </h1>
            <p className="section-subtitle">
              {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
              {filters.category ? ` in ${filters.category}` : ""}
              {filters.brand ? ` · ${filters.brand}` : ""}
            </p>
          </div>
          <div className="products-header-actions">
            <button
              className={`btn btn-secondary btn-sm ${filterOpen ? "active" : ""}`}
              onClick={() => setFilterOpen((o) => !o)}
              aria-expanded={filterOpen}
              aria-controls="filter-panel"
            >
              {filterOpen ? "✕ Hide Filters" : "⚙ Filters"}
              {hasActiveFilters && <span className="filter-active-dot" />}
            </button>
            {hasActiveFilters && (
              <button className="btn btn-ghost btn-sm" onClick={clearFilters}>
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* Active filter chips */}
        {hasActiveFilters && (
          <div className="active-filters">
            {searchQuery && (
              <span className="chip active">
                🔍 "{searchQuery}"
                <button onClick={() => setSearchQuery("")} aria-label="Remove search filter">✕</button>
              </span>
            )}
            {filters.category && (
              <span className="chip active">
                {filters.category}
                <button onClick={() => clearFilters()} aria-label="Remove category filter">✕</button>
              </span>
            )}
            {filters.brand && (
              <span className="chip active">
                {filters.brand}
                <button onClick={() => clearFilters()} aria-label="Remove brand filter">✕</button>
              </span>
            )}
            {(filters.minPrice > 0 || filters.maxPrice < 200000) && (
              <span className="chip active">
                ₹{filters.minPrice.toLocaleString("en-IN")} – ₹{filters.maxPrice.toLocaleString("en-IN")}
                <button onClick={() => { clearFilters(); }} aria-label="Remove price filter">✕</button>
              </span>
            )}
            {filters.minRating > 0 && (
              <span className="chip active">
                {filters.minRating}★+
                <button onClick={() => clearFilters()} aria-label="Remove rating filter">✕</button>
              </span>
            )}
            {filters.inStockOnly && (
              <span className="chip active">
                In Stock
                <button onClick={() => clearFilters()} aria-label="Remove stock filter">✕</button>
              </span>
            )}
            {filters.sortBy !== "default" && (
              <span className="chip active">
                Sort: {filters.sortBy.replace("-", " ")}
                <button onClick={() => clearFilters()} aria-label="Remove sort">✕</button>
              </span>
            )}
          </div>
        )}

        <div className="products-layout">
          {/* Sidebar filter */}
          {filterOpen && (
            <div id="filter-panel">
              <FilterPanel
                resultCount={filtered.length}
                onClose={() => setFilterOpen(false)}
              />
            </div>
          )}

          {/* Grid */}
          <div className={`products-grid-wrap ${filterOpen ? "with-sidebar" : ""}`}>
            {filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🔍</div>
                <h2 className="empty-state-title">No products found</h2>
                <p className="empty-state-text">
                  Try adjusting your filters or search term to find what you're looking for.
                </p>
                <button className="btn btn-primary" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className={`products-grid ${filterOpen ? "grid-3" : "grid-4"}`}>
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
