export interface GovPortal {
  name: string;
  category: string;
  url: string;
  description: string;
}

export const GOV_PORTALS: GovPortal[] = [
  // Identity
  { name: "NID Services (e-Service)", category: "Identity", url: "https://services.nidw.gov.bd", description: "National ID verification, correction, and download." },
  { name: "Birth & Death Registration (BRIS)", category: "Identity", url: "https://bris.lgd.gov.bd", description: "Online birth and death registration system." },
  { name: "Passport Portal (DIP)", category: "Identity", url: "https://www.epassport.gov.bd", description: "E-Passport application, renewal, and status." },
  { name: "Driving License (BRTA)", category: "Identity", url: "https://bsp.brta.gov.bd", description: "Apply for or renew driving license online." },

  // Tax
  { name: "e-TIN Registration", category: "Tax", url: "https://etaxnbr.gov.bd", description: "Obtain your electronic Tax Identification Number." },
  { name: "e-Return (NBR)", category: "Tax", url: "https://etaxnbr.gov.bd", description: "File income tax return online." },
  { name: "VAT Online (VDS)", category: "Tax", url: "https://vds.gov.bd", description: "Value Added Tax related services." },

  // Land
  { name: "e-Mutation", category: "Land", url: "https://emutation.ldtax.gov.bd", description: "Apply for land mutation online." },
  { name: "Land Development Tax", category: "Land", url: "https://ldtax.gov.bd", description: "Pay land development tax and check khatians." },
  { name: "Boi-Poka (Land Record)", category: "Land", url: "https://boi-poka.gov.bd", description: "Search land records and mouza maps." },

  // Business
  { name: "RJSC (Company Registration)", category: "Business", url: "https://www.roc.gov.bd", description: "Register a company or business with RJSC." },
  { name: "BIDA", category: "Business", url: "https://bida.gov.bd", description: "Bangladesh Investment Development Authority." },
  { name: "TIN Certificate", category: "Business", url: "https://etaxnbr.gov.bd", description: "Download TIN certificate." },

  // Govt Portals
  { name: "Bangladesh Govt Portal", category: "Government", url: "https://www.gov.bd", description: "Official national portal of Bangladesh." },
  { name: "Prime Minister's Office", category: "Government", url: "https://pmo.gov.bd", description: "Office of the Prime Minister." },
  { name: "Cabinet Division", category: "Government", url: "https://cabinet.gov.bd", description: "Cabinet Division of Bangladesh." },
  { name: "a2i (Digital Services)", category: "Government", url: "https://a2i.gov.bd", description: "Access to Information — digital transformation." },
  { name: "MyGov (Citizen Engagement)", category: "Government", url: "https://www.mygov.bd", description: "Citizen engagement and grievance platform." },

  // Health
  { name: "Shastho Batayon", category: "Health", url: "https://shasthobateyo.gov.bd", description: "National health helpline 16263." },
  { name: "DGHS", category: "Health", url: "https://dghs.gov.bd", description: "Directorate General of Health Services." },

  // Education
  { name: "Education Board Results", category: "Education", url: "http://www.educationboardresults.gov.bd", description: "SSC/HSC/JSC/equivalent exam results." },
  { name: "Dhaka University", category: "Education", url: "https://www.du.ac.bd", description: "University of Dhaka — admissions & results." },
  { name: "BUET", category: "Education", url: "https://www.buet.ac.bd", description: "Bangladesh University of Engineering & Technology." },
];
