import { useLocalStorage } from "./useLocalStorage";

export function useWishlist() {
  const [wishlistItems, setWishlistItems] = useLocalStorage("ts_wishlist", []);

  function addToWishlist(product) {
    setWishlistItems((prev) => {
      if (prev.some((i) => i.id === product.id)) return prev;
      return [...prev, product];
    });
  }

  function removeFromWishlist(productId) {
    setWishlistItems((prev) => prev.filter((i) => i.id !== productId));
  }

  function toggleWishlist(product) {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  }

  function clearWishlist() {
    setWishlistItems([]);
  }

  function isInWishlist(productId) {
    return wishlistItems.some((i) => i.id === productId);
  }

  return {
    wishlistItems,
    wishlistCount: wishlistItems.length,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    clearWishlist,
    isInWishlist,
  };
}
