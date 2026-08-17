import { useApp } from "../context/AppContext";
import products from "../data/products";
import ProductCard from "./ProductCard";

// Pick specific curated sets
const FEATURED_IDS  = [1, 8, 16, 21, 26, 40];   // flagship picks
const TRENDING_IDS  = [4, 10, 22, 28, 45, 46];   // trending mid-range
const BEST_DEAL_IDS = [5, 13, 19, 24, 37, 47];   // highest discount

function getByIds(ids) {
  return ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);
}

function ProductRow({ title, subtitle, tag, items, onViewAll }) {
  return (
    <div className="featured-section">
      <div className="featured-header">
        <div>
          <p className="label-tag">{tag}</p>
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="section-subtitle">{subtitle}</p>}
        </div>
        <button className="btn btn-outline btn-sm" onClick={onViewAll}>
          View All →
        </button>
      </div>
      <div className="grid-auto">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default function FeaturedSection() {
  const { goProducts, updateFilter } = useApp();

  return (
    <section className="section featured-page">
      <div className="container">
        <ProductRow
          tag="Handpicked"
          title="Featured Products"
          subtitle="Top flagship smartphones curated by our experts"
          items={getByIds(FEATURED_IDS)}
          onViewAll={() => { updateFilter("sortBy", "rating"); goProducts(); }}
        />

        <ProductRow
          tag="Trending Now"
          title="Trending This Week"
          subtitle="Most popular phones our customers are buying right now"
          items={getByIds(TRENDING_IDS)}
          onViewAll={() => goProducts()}
        />

        <ProductRow
          tag="Best Value"
          title="Best Deals"
          subtitle="Biggest discounts on premium smartphones"
          items={getByIds(BEST_DEAL_IDS)}
          onViewAll={() => { updateFilter("sortBy", "discount"); goProducts(); }}
        />
      </div>
    </section>
  );
}
