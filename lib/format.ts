export function formatGbp(value: number) {
  const negative = value < 0;
  const [whole, fraction] = Math.abs(value).toFixed(2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${negative ? "-" : ""}£${grouped}.${fraction}`;
}

export function parseMoney(value: string) {
  const normalised = value.replace(/,/g, "").trim();
  if (!normalised) return 0;
  const amount = Number(normalised);
  if (!Number.isFinite(amount) || amount < 0) return 0;
  return amount;
}
