export function normalizeQuantity(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(25, Math.max(1, Math.trunc(number))) : 1;
}

export function estimatePrice(basePrice, quantity, addons) {
  const subtotal = basePrice * quantity;
  const addonCost = addons.reduce((sum, addon) =>
    sum + addon.pricePerUnit * (addon.id === 'card' || addon.id === 'expedited' ? 1 : quantity), 0);
  return { subtotal, addonCost, total: subtotal + addonCost };
}
