/**
 * Bangladeshi land measurement units and conversion factors.
 * Base unit: Square Feet (sq ft)
 *
 * Reference (varies by region; these are Dhaka-region approximations):
 * - 1 Decimal = 435.6 sq ft
 * - 1 Katha = 720 sq ft (1.65 Decimal)
 * - 1 Bigha = 14400 sq ft (33 Decimal) — Dhaka
 * - 1 Acre = 43560 sq ft (100 Decimal)
 * - 1 Shotok = 435.6 sq ft
 */

export const LAND_UNITS = [
  { key: "decimal", name: "Decimal", short: "Decimal", sqft: 435.6 },
  { key: "katha", name: "Katha", short: "Katha", sqft: 720 },
  { key: "bigha", name: "Bigha", short: "Bigha", sqft: 14400 },
  { key: "acre", name: "Acre", short: "Acre", sqft: 43560 },
  { key: "sqft", name: "Square Feet", short: "Sq Ft", sqft: 1 },
  { key: "sqm", name: "Square Meter", short: "Sq M", sqft: 10.7639 },
  { key: "shotok", name: "Shotok", short: "Shotok", sqft: 435.6 },
] as const;

export type LandUnitKey = (typeof LAND_UNITS)[number]["key"];

export function toSquareFeet(value: number, unit: LandUnitKey): number {
  const u = LAND_UNITS.find((x) => x.key === unit);
  if (!u) return 0;
  return value * u.sqft;
}

export function fromSquareFeet(sqft: number, target: LandUnitKey): number {
  const u = LAND_UNITS.find((x) => x.key === target);
  if (!u) return 0;
  return sqft / u.sqft;
}

export function convertLand(value: number, from: LandUnitKey, to: LandUnitKey): number {
  if (from === to) return value;
  return fromSquareFeet(toSquareFeet(value, from), to);
}
