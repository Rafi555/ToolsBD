/**
 * Format a number as Bangladeshi Taka with lakh-crore style.
 * Example: 1234567.5 -> ৳12,34,567.50
 */
export function formatBDT(amount: number, withSymbol = true): string {
  if (isNaN(amount)) return withSymbol ? "৳0.00" : "0.00";
  const isNegative = amount < 0;
  const abs = Math.abs(amount);
  const parts = abs.toFixed(2).split(".");
  const intPart = parts[0];
  const decPart = parts[1];

  // Indian/Bangladeshi numbering: 12,34,567
  let lastThree = intPart.slice(-3);
  const rest = intPart.slice(0, -3);
  const formatted = rest
    ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree
    : lastThree;

  const result = `${formatted}.${decPart}`;
  const withSign = isNegative ? `-${withSymbol ? "৳" : ""}${result}` : `${withSymbol ? "৳" : ""}${result}`;
  return withSign;
}

/**
 * Format a number with commas (generic).
 */
export function formatNumber(n: number, decimals = 2): string {
  if (isNaN(n)) return "0";
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Parse a string into a number, returning 0 on failure.
 */
export function parseNum(val: string | number): number {
  if (typeof val === "number") return isNaN(val) ? 0 : val;
  const cleaned = val.replace(/[^\d.-]/g, "");
  const n = parseFloat(cleaned);
  return isNaN(n) ? 0 : n;
}

/**
 * Format file size in human-readable form.
 */
export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`;
}

/**
 * Format a date in DD MMM YYYY format.
 */
export function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}
