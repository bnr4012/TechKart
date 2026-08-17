/**
 * Format a number as Indian Rupee currency string
 * e.g. 159900 → "₹1,59,900"
 */
export function formatCurrency(amount) {
  if (typeof amount !== "number" || isNaN(amount)) return "₹0";
  return "₹" + amount.toLocaleString("en-IN");
}

/**
 * Calculate the discounted price
 */
export function discountedPrice(originalPrice, discountPercent) {
  return Math.round(originalPrice * (1 - discountPercent / 100));
}

/**
 * Calculate savings amount
 */
export function savingsAmount(originalPrice, discountPercent) {
  return Math.round(originalPrice * (discountPercent / 100));
}
