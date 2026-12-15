const etb = new Intl.NumberFormat('en-ET', {
  style: 'currency',
  currency: 'ETB',
  currencyDisplay: 'code',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/**
 * Feature 26 — every price in the app goes through this helper so ETB is
 * formatted consistently ("ETB 1,240").
 */
export function formatCurrency(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return etb.format(0);
  return etb.format(amount);
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-ET').format(Number(value) || 0);
}
