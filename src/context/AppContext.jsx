import { createContext, useContext, useState, useEffect } from "react";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";
import { useToast } from "../hooks/useToast";
import { useLocalStorage } from "../hooks/useLocalStorage";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // ── Theme ─────────────────────────────────────────────────────────────────
  const [theme, setTheme] = useLocalStorage("ts_theme", "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }

  // ── View / Page ───────────────────────────────────────────────────────────
  // view: "home" | "products" | "product-detail" | "cart" | "wishlist" |
  //        "checkout" | "order-success" | "orders"
  const [view, setView] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderSuccess, setOrderSuccess] = useState(null); // last placed order

  // ── Search ────────────────────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState("");

  // ── Filters ───────────────────────────────────────────────────────────────
  const defaultFilters = {
    category: "",
    brand: "",
    minPrice: 0,
    maxPrice: 200000,
    minRating: 0,
    inStockOnly: false,
    sortBy: "default",
  };
  const [filters, setFilters] = useState(defaultFilters);

  function updateFilter(key, value) {
    setFilters((f) => ({ ...f, [key]: value }));
  }

  function clearFilters() {
    setFilters(defaultFilters);
    setSearchQuery("");
  }

  // ── Cart ──────────────────────────────────────────────────────────────────
  const cart = useCart();

  // ── Wishlist ──────────────────────────────────────────────────────────────
  const wishlist = useWishlist();

  // ── Toast ─────────────────────────────────────────────────────────────────
  const { toasts, addToast, removeToast } = useToast();

  // ── Orders ────────────────────────────────────────────────────────────────
  const [orders, setOrders] = useLocalStorage("ts_orders", []);

  function placeOrder(orderData) {
    const newOrder = {
      ...orderData,
      id: generateOrderId(),
      date: new Date().toISOString(),
      status: "Order Placed",
    };
    setOrders((prev) => [newOrder, ...prev]);
    cart.clearCart();
    setOrderSuccess(newOrder);
    setView("order-success");
    addToast("Order placed successfully!", "success");
    return newOrder;
  }

  // ── Navigation helpers ────────────────────────────────────────────────────
  function navigate(page, product = null) {
    setView(page);
    if (product) setSelectedProduct(product);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openProduct(product) {
    setSelectedProduct(product);
    setView("product-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goProducts(category = "") {
    if (category) {
      setFilters((f) => ({ ...f, category }));
    }
    setView("products");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <AppContext.Provider
      value={{
        // theme
        theme,
        toggleTheme,
        // view
        view,
        setView,
        navigate,
        openProduct,
        goProducts,
        selectedProduct,
        orderSuccess,
        // search
        searchQuery,
        setSearchQuery,
        // filters
        filters,
        updateFilter,
        clearFilters,
        defaultFilters,
        // cart
        ...cart,
        // wishlist
        ...wishlist,
        // toast
        toasts,
        addToast,
        removeToast,
        // orders
        orders,
        placeOrder,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}

function generateOrderId() {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `TS-${ts}-${rand}`;
}
