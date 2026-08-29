/**
 * Safe localStorage wrapper with SSR safety.
 */
export const storage = {
  get<T = unknown>(key: string, fallback: T | null = null): T | null {
    if (typeof window === "undefined") return fallback;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  },

  set<T = unknown>(key: string, value: T): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error("storage.set error", e);
    }
  },

  remove(key: string): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(key);
    } catch {}
  },

  clear(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.clear();
    } catch {}
  },
};

export const STORAGE_KEYS = {
  CV_DRAFT: "bdtools:cv-draft",
  INVENTORY: "bdtools:inventory",
  ACCOUNTING: "bdtools:accounting",
  DUES: "bdtools:dues",
  INVOICES: "bdtools:invoices",
  THEME: "bdtools:theme",
} as const;
