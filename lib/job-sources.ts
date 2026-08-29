export interface JobSource {
  name: string;
  category: "Government" | "Corporate" | "NGO" | "Remote" | "Bank" | "International";
  url: string;
  description: string;
  frequency: string;
}

export const JOB_SOURCES: JobSource[] = [
  // Government
  { name: "BD Govt Jobs (bdsamachar)", category: "Government", url: "https://www.bdsamachar.com", description: "Government job circulars aggregator.", frequency: "Daily" },
  { name: "Telecomtalk Govt Jobs", category: "Government", url: "https://telecomtalk.info/bd/government-jobs/", description: "Govt job news & admit cards.", frequency: "Daily" },
  { name: "BCS Preparation Portal", category: "Government", url: "https://www.bcstips.com", description: "BCS circular and preparation resources.", frequency: "Periodic" },
  { name: "Public Service Commission (BPSC)", category: "Government", url: "https://www.bpsc.gov.bd", description: "Bangladesh Public Service Commission jobs.", frequency: "Periodic" },

  // Corporate
  { name: "BDJobs.com", category: "Corporate", url: "https://www.bdjobs.com", description: "Largest private job portal in Bangladesh.", frequency: "Daily" },
  { name: "Chakri.com", category: "Corporate", url: "https://www.chakri.com", description: "Private sector jobs and career resources.", frequency: "Daily" },
  { name: "LinkedIn Bangladesh", category: "Corporate", url: "https://www.linkedin.com/jobs", description: "LinkedIn jobs filtered for Bangladesh.", frequency: "Daily" },

  // NGO
  { name: "NGO Jobs in BD", category: "NGO", url: "https://www.ngo-jobs.org", description: "NGO and development sector jobs.", frequency: "Weekly" },
  { name: "ReliefWeb Bangladesh", category: "NGO", url: "https://reliefweb.int/jobs", description: "Humanitarian and NGO job listings.", frequency: "Daily" },
  { name: "DevNet Jobs", category: "NGO", url: "https://devnetjobs.org", description: "Development sector career portal.", frequency: "Daily" },

  // Bank
  { name: "Bank Jobs BD", category: "Bank", url: "https://www.bank-jobs-bd.com", description: "Bangladesh bank job circulars.", frequency: "Weekly" },
  { name: "Sonali Bank Careers", category: "Bank", url: "https://sonalibank.com.bd", description: "State-owned bank recruitment.", frequency: "Periodic" },

  // Remote
  { name: "Upwork", category: "Remote", url: "https://www.upwork.com", description: "Global freelancing platform.", frequency: "Daily" },
  { name: "Fiverr", category: "Remote", url: "https://www.fiverr.com", description: "Freelance services marketplace.", frequency: "Daily" },
  { name: "Toptal", category: "Remote", url: "https://www.toptal.com", description: "Top freelance talent network.", frequency: "Daily" },
  { name: "Remote OK", category: "Remote", url: "https://remoteok.com", description: "Remote job board.", frequency: "Daily" },
  { name: "We Work Remotely", category: "Remote", url: "https://weworkremotely.com", description: "Remote-only job listings.", frequency: "Daily" },

  // International
  { name: "UN Jobs Bangladesh", category: "International", url: "https://unjobs.org/duty-stations/bangladesh", description: "United Nations jobs in Bangladesh.", frequency: "Daily" },
  { name: "UNDP Careers", category: "International", url: "https://jobs.undp.org", description: "UN Development Programme jobs.", frequency: "Daily" },
  { name: "World Bank Careers", category: "International", url: "https://www.worldbank.org/en/about/careers", description: "World Bank global opportunities.", frequency: "Daily" },
];
