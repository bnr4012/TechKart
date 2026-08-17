/**
 * Calculate subtotal from cart items
 * Each item has: price (number), quantity (number)
 */
export function calcSubtotal(cartItems) {
  return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

/**
 * Calculate total discount saved across cart items
 */
export function calcTotalDiscount(cartItems) {
  return cartItems.reduce((sum, item) => {
    const saved = (item.originalPrice - item.price) * item.quantity;
    return sum + saved;
  }, 0);
}

/**
 * Calculate delivery charge
 * Free delivery above ₹50,000; else ₹199
 */
export function calcDelivery(subtotal) {
  return subtotal >= 50000 ? 0 : 199;
}

/**
 * Calculate grand total
 */
export function calcTotal(cartItems) {
  const subtotal = calcSubtotal(cartItems);
  const delivery = calcDelivery(subtotal);
  return subtotal + delivery;
}

/**
 * Calculate total item count in cart
 */
export function calcCartCount(cartItems) {
  return cartItems.reduce((sum, item) => sum + item.quantity, 0);
}

/**
 * Generate a random order ID
 */
export function generateOrderId() {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `TS-${ts}-${rand}`;
}
