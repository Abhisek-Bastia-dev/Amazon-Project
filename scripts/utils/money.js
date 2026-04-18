export function formatCurrency(priceCents) {
  // Ensure it's an integer (safety)
  //const cents = Math.round(priceCents);
  const cents = Math.round(priceCents);


  return (cents / 100).toFixed(2);
}
