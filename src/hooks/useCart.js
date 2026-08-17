import { useLocalStorage } from "./useLocalStorage";

export function useCart() {
  const [cartItems, setCartItems] = useLocalStorage("ts_cart", []);

  function addToCart(product, qty = 1) {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        const newQty = Math.min(existing.quantity + qty, product.stock);
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: newQty } : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          brand: product.brand,
          image: product.image,
          price: product.price,
          originalPrice: product.originalPrice,
          discount: product.discount,
          stock: product.stock,
          quantity: Math.min(qty, product.stock),
        },
      ];
    });
  }

  function removeFromCart(productId) {
    setCartItems((prev) => prev.filter((i) => i.id !== productId));
  }

  function incrementQty(productId) {
    setCartItems((prev) =>
      prev.map((i) =>
        i.id === productId && i.quantity < i.stock
          ? { ...i, quantity: i.quantity + 1 }
          : i
      )
    );
  }

  function decrementQty(productId) {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.id === productId ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0)
    );
  }

  function clearCart() {
    setCartItems([]);
  }

  function isInCart(productId) {
    return cartItems.some((i) => i.id === productId);
  }

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  const subtotal = cartItems.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );

  const totalDiscount = cartItems.reduce(
    (sum, i) => sum + (i.originalPrice - i.price) * i.quantity,
    0
  );

  const deliveryCharge = subtotal === 0 ? 0 : subtotal >= 50000 ? 0 : 199;
  const grandTotal = subtotal + deliveryCharge;

  return {
    cartItems,
    cartCount,
    subtotal,
    totalDiscount,
    deliveryCharge,
    grandTotal,
    addToCart,
    removeFromCart,
    incrementQty,
    decrementQty,
    clearCart,
    isInCart,
  };
}
