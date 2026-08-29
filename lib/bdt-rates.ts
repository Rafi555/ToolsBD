/**
 * Static BDT exchange rates (1 unit of foreign currency = X BDT).
 * Approximate reference rates — for informational use only.
 * Update periodically or fetch from a live API.
 */
export interface Currency {
  code: string;
  name: string;
  symbol: string;
  rate: number; // 1 unit foreign = rate BDT
  flag: string;
}

export const CURRENCIES: Currency[] = [
  { code: "USD", name: "US Dollar", symbol: "$", rate: 119.50, flag: "🇺🇸" },
  { code: "EUR", name: "Euro", symbol: "€", rate: 130.20, flag: "🇪🇺" },
  { code: "GBP", name: "British Pound", symbol: "£", rate: 152.80, flag: "🇬🇧" },
  { code: "SAR", name: "Saudi Riyal", symbol: "﷼", rate: 31.85, flag: "🇸🇦" },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ", rate: 32.55, flag: "🇦🇪" },
  { code: "INR", name: "Indian Rupee", symbol: "₹", rate: 1.42, flag: "🇮🇳" },
  { code: "MYR", name: "Malaysian Ringgit", symbol: "RM", rate: 27.10, flag: "🇲🇾" },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥", rate: 16.80, flag: "🇨🇳" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", rate: 0.78, flag: "🇯🇵" },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$", rate: 89.40, flag: "🇸🇬" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$", rate: 87.20, flag: "🇨🇦" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", rate: 78.50, flag: "🇦🇺" },
  { code: "QAR", name: "Qatari Riyal", symbol: "﷼", rate: 32.80, flag: "🇶🇦" },
  { code: "KWD", name: "Kuwaiti Dinar", symbol: "د.ك", rate: 389.20, flag: "🇰🇼" },
  { code: "OMR", name: "Omani Rial", symbol: "﷼", rate: 310.50, flag: "🇴🇲" },
  { code: "CHF", name: "Swiss Franc", symbol: "Fr", rate: 137.80, flag: "🇨🇭" },
];

export function getCurrency(code: string): Currency | undefined {
  return CURRENCIES.find((c) => c.code === code);
}
