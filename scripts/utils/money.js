/**
 * Convert an integer/number of cents into a dollar string with two decimals.
 * Examples:
 *  formatCurrency(2095) -> "20.95"
 *  formatCurrency(0) -> "0.00"
 * @param {number} priceCents
 * @returns {string}
 */
export function formatCurrency(priceCents) {
  return (Math.round(priceCents) / 100).toFixed(2);
}

export default formatCurrency;