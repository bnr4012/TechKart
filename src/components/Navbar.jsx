import { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const {
    view, navigate, goProducts,
    cartCount, wishlistCount,
    theme, toggleTheme,
    searchQuery, setSearchQuery,
  } = useApp();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);

  // close mobile menu on resize
  useEffect(() => {
    const handler = () => { if (window.innerWidth > 768) setMenuOpen(false); };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  // focus search input when opened
  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  function handleSearch(e) {
    e.preventDefault();
    if (searchQuery.trim()) {
      goProducts();
      setSearchOpen(false);
      setMenuOpen(false);
    }
  }

  function handleNav(page) {
    navigate(page);
    setMenuOpen(false);
    setSearchOpen(false);
  }

  function handleProductsNav() {
    goProducts();
    setMenuOpen(false);
    setSearchOpen(false);
  }

  const navLinks = [
    { label: "Home", page: "home" },
    { label: "Products", action: handleProductsNav },
    { label: "Cart", page: "cart" },
    { label: "Wishlist", page: "wishlist" },
    { label: "Orders", page: "orders" },
  ];

  return (
    <header className="navbar" role="banner">
      <div className="container navbar-inner">
        {/* Logo */}
        <button
          className="navbar-logo"
          onClick={() => handleNav("home")}
          aria-label="TechStore home"
        >
          <span className="logo-icon">⚡</span>
          <span className="logo-text">TechStore</span>
        </button>

        {/* Desktop Nav */}
        <nav className="navbar-links" aria-label="Main navigation">
          {navLinks.map((link) => (
            <button
              key={link.label}
              className={`nav-link ${view === link.page ? "active" : ""}`}
              onClick={link.action || (() => handleNav(link.page))}
            >
              {link.label}
              {link.label === "Cart" && cartCount > 0 && (
                <span className="nav-badge">{cartCount > 99 ? "99+" : cartCount}</span>
              )}
              {link.label === "Wishlist" && wishlistCount > 0 && (
                <span className="nav-badge nav-badge-wish">{wishlistCount}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Right actions */}
        <div className="navbar-actions">
          {/* Search toggle */}
          <button
            className="btn btn-ghost btn-icon navbar-icon-btn"
            onClick={() => setSearchOpen((s) => !s)}
            aria-label="Toggle search"
            aria-expanded={searchOpen}
          >
            🔍
          </button>

          {/* Theme toggle */}
          <button
            className="btn btn-ghost btn-icon navbar-icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          {/* Cart button (desktop) */}
          <button
            className={`btn btn-ghost btn-icon navbar-icon-btn cart-btn ${view === "cart" ? "active" : ""}`}
            onClick={() => handleNav("cart")}
            aria-label={`Cart, ${cartCount} items`}
          >
            🛒
            {cartCount > 0 && (
              <span className="cart-count">{cartCount > 99 ? "99+" : cartCount}</span>
            )}
          </button>

          {/* Wishlist button (desktop) */}
          <button
            className={`btn btn-ghost btn-icon navbar-icon-btn wish-btn ${view === "wishlist" ? "active" : ""}`}
            onClick={() => handleNav("wishlist")}
            aria-label={`Wishlist, ${wishlistCount} items`}
          >
            ♥
            {wishlistCount > 0 && (
              <span className="wish-count">{wishlistCount}</span>
            )}
          </button>

          {/* Hamburger */}
          <button
            className="btn btn-ghost btn-icon hamburger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Search bar (expandable) */}
      {searchOpen && (
        <div className="navbar-search-bar">
          <div className="container">
            <form onSubmit={handleSearch} className="search-form">
              <span className="search-icon-inline">🔍</span>
              <input
                ref={searchRef}
                type="search"
                className="form-input search-input-main"
                placeholder="Search phones, brands, categories…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search products"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => { setSearchQuery(""); searchRef.current?.focus(); }}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
              <button type="submit" className="btn btn-primary btn-sm">
                Search
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu" role="navigation" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <button
              key={link.label}
              className={`mobile-nav-link ${view === link.page ? "active" : ""}`}
              onClick={link.action || (() => handleNav(link.page))}
            >
              {link.label}
              {link.label === "Cart" && cartCount > 0 && (
                <span className="nav-badge">{cartCount}</span>
              )}
              {link.label === "Wishlist" && wishlistCount > 0 && (
                <span className="nav-badge nav-badge-wish">{wishlistCount}</span>
              )}
            </button>
          ))}
          <div className="mobile-menu-footer">
            <button className="btn btn-secondary btn-sm" onClick={toggleTheme}>
              {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
