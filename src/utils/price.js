const LAKH = 100000;
const CRORE = 100 * LAKH;
const short = (n) => String(Math.round(n * 100) / 100);

/** 45000000 -> "PKR 4.5 crore", the way homes are priced in Pakistan. */
export const formatPrice = (value) => {
  const n = Number(value);
  if (!Number.isFinite(n) || value === null || value === "") return "Price on request";
  if (n >= CRORE) return `PKR ${short(n / CRORE)} crore`;
  if (n >= LAKH) return `PKR ${short(n / LAKH)} lakh`;
  return `PKR ${n.toLocaleString("en-US")}`;
};
