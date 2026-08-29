/**
 * NBR Bangladesh Personal Income Tax Slabs (FY 2024-25 / 2025-26).
 * Source: National Board of Revenue (NBR), Bangladesh.
 * These slabs are simplified for individual male/female taxpayers.
 */
export interface TaxBracket {
  min: number;
  max: number; // use Infinity for top bracket
  rate: number; // percentage
  label: string;
}

export interface TaxRegime {
  name: string;
  description: string;
  basicExemption: number; // 0 for slabs
  slabs: TaxBracket[];
}

// NBR FY 2024-25 — individual male / female
export const MALE_REGIME: TaxRegime = {
  name: "General (Male)",
  description: "For male taxpayers below 65 years of age.",
  basicExemption: 0,
  slabs: [
    { min: 0, max: 350000, rate: 0, label: "First ৳3.5L" },
    { min: 350000, max: 450000, rate: 5, label: "Next ৳1L" },
    { min: 450000, max: 750000, rate: 10, label: "Next ৳3L" },
    { min: 750000, max: 1150000, rate: 15, label: "Next ৳4L" },
    { min: 1150000, max: 1650000, rate: 20, label: "Next ৳5L" },
    { min: 1650000, max: Infinity, rate: 25, label: "Above ৳16.5L" },
  ],
};

export const FEMALE_REGIME: TaxRegime = {
  name: "Female / Senior (65+)",
  description: "For female taxpayers and senior citizens (65+).",
  basicExemption: 0,
  slabs: [
    { min: 0, max: 400000, rate: 0, label: "First ৳4L" },
    { min: 400000, max: 500000, rate: 5, label: "Next ৳1L" },
    { min: 500000, max: 750000, rate: 10, label: "Next ৳2.5L" },
    { min: 750000, max: 1150000, rate: 15, label: "Next ৳4L" },
    { min: 1150000, max: 1650000, rate: 20, label: "Next ৳5L" },
    { min: 1650000, max: Infinity, rate: 25, label: "Above ৳16.5L" },
  ],
};

export const REGIMES = [MALE_REGIME, FEMALE_REGIME];

/**
 * Calculate tax based on a given regime.
 * Returns total tax, slab breakdown and effective rate.
 */
export interface TaxResult {
  totalTax: number;
  effectiveRate: number;
  breakdown: { label: string; taxable: number; rate: number; tax: number }[];
}

export function calculateTax(income: number, regime: TaxRegime): TaxResult {
  const breakdown: TaxResult["breakdown"] = [];
  let totalTax = 0;

  for (const slab of regime.slabs) {
    if (income > slab.min) {
      const taxable = Math.min(income, slab.max) - slab.min;
      const tax = (taxable * slab.rate) / 100;
      breakdown.push({ label: slab.label, taxable, rate: slab.rate, tax });
      totalTax += tax;
    }
  }

  const effectiveRate = income > 0 ? (totalTax / income) * 100 : 0;
  return { totalTax, effectiveRate, breakdown };
}
