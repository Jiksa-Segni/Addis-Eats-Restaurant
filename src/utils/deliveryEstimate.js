/** Features 20 & 21 — delivery fee and estimated delivery time per area. */

export const FREE_DELIVERY_THRESHOLD = 2000;

export const DELIVERY_AREAS = [
  { id: 'bole', name: 'Bole', fee: 60, minutes: 25 },
  { id: 'kazanchis', name: 'Kazanchis', fee: 70, minutes: 30 },
  { id: 'megenagna', name: 'Megenagna', fee: 70, minutes: 25 },
  { id: 'gerji', name: 'Gerji', fee: 80, minutes: 30 },
  { id: 'old-airport', name: 'Old Airport', fee: 80, minutes: 35 },
  { id: 'piassa', name: 'Piassa', fee: 90, minutes: 35 },
  { id: 'summit', name: 'Summit', fee: 110, minutes: 45 },
];

export function findArea(areaId) {
  return DELIVERY_AREAS.find((area) => area.id === areaId) ?? null;
}

/** Fee is free once the order passes the threshold. */
export function deliveryFeeFor(areaId, subtotal = 0) {
  if (Number(subtotal) >= FREE_DELIVERY_THRESHOLD) return 0;
  return findArea(areaId)?.fee ?? 0;
}

/**
 * Estimated window, padded slightly for larger baskets.
 * Returns null until an area has been chosen.
 */
export function estimateFor(areaId, itemCount = 0) {
  const area = findArea(areaId);
  if (!area) return null;
  const extra = itemCount > 4 ? Math.ceil((itemCount - 4) / 2) * 3 : 0;
  const low = area.minutes + extra;
  const high = low + 10;
  return { low, high, label: `${low}–${high} min` };
}
