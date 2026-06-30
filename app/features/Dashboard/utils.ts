export function formatMoney(amount: any, decimals = 2) {
  if (Number.isNaN(amount)) {
    throw new Error("Invalid number input");
  }

  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}
