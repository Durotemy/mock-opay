export function formatMoney(amount: number | string, decimals = 2): string {
  const value = Number(amount);

  if (Number.isNaN(value)) {
    throw new Error("Invalid number input");
  }

  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}
