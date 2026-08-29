export interface UtilityProvider {
  name: string;
  category: "Electricity" | "Water" | "Gas";
  coverage: string;
  website: string;
  helpline: string;
  description: string;
}

export const UTILITY_PROVIDERS: UtilityProvider[] = [
  {
    name: "DESCO",
    category: "Electricity",
    coverage: "Dhaka (Mirpur, Mohammadpur, Tejgaon, etc.)",
    website: "https://www.desco.org.bd",
    helpline: "16108",
    description: "Dhaka Electric Supply Company Limited — prepaid and postpaid billing for Dhaka zones.",
  },
  {
    name: "DPDC",
    category: "Electricity",
    coverage: "Dhaka city (Ramna, Motijheel, Lalbagh, etc.)",
    website: "https://www.dpdc.org.bd",
    helpline: "16116",
    description: "Dhaka Power Distribution Company — covers central Dhaka areas.",
  },
  {
    name: "NESCO",
    category: "Electricity",
    coverage: "Rajshahi, Rangpur, Khulna, Barishal divisions",
    website: "https://www.nesco.gov.bd",
    helpline: "16118",
    description: "Northern Electricity Supply Company — northern and southern BD regions.",
  },
  {
    name: "BPDB / REB",
    category: "Electricity",
    coverage: "National (BPDB) & Rural (REB / Palli Bidyut)",
    website: "https://www.bpdb.gov.bd",
    helpline: "16102",
    description: "Bangladesh Power Development Board & Rural Electrification Board.",
  },
  {
    name: "DWASA",
    category: "Water",
    coverage: "Dhaka city",
    website: "https://www.dwasa.org.bd",
    helpline: "16162",
    description: "Dhaka Water Supply & Sewerage Authority — water and sewerage bills.",
  },
  {
    name: "CWASA",
    category: "Water",
    coverage: "Chattogram city",
    website: "https://www.cwasa.org.bd",
    helpline: "16163",
    description: "Chattogram Water Supply & Sewerage Authority.",
  },
  {
    name: "Titas Gas",
    category: "Gas",
    coverage: "Dhaka, Gazipur, Narayanganj, Mymensingh, Tangail",
    website: "https://www.titasgas.org.bd",
    helpline: "16498",
    description: "Titas Gas Transmission & Distribution — household & commercial gas.",
  },
  {
    name: "Bakhrabad Gas",
    category: "Gas",
    coverage: "Chattogram, Cumilla, Noakhali",
    website: "https://www.bakhrabadgas.org.bd",
    helpline: "16499",
    description: "Bakhrabad Gas Distribution Company — eastern region gas distribution.",
  },
  {
    name: "Jalalabad Gas",
    category: "Gas",
    coverage: "Sylhet division",
    website: "https://www.jgtdcl.com",
    helpline: "16497",
    description: "Jalalabad Gas Transmission & Distribution — Sylhet region.",
  },
];
