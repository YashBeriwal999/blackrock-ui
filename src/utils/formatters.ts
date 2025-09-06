// Formatting utility functions for investor UI

// Ordinal day (1st, 2nd, 3rd ...)
export const ordinal = (n: number): string => {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n}st`;
  if (mod10 === 2 && mod100 !== 12) return `${n}nd`;
  if (mod10 === 3 && mod100 !== 13) return `${n}rd`;
  return `${n}th`;
};

// Format ISO date to "Month 29th, 2025"
export const formatDisplayDate = (iso: string): string => {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso; // fallback if invalid
  const month = d.toLocaleString("en-US", { month: "long" });
  return `${month} ${ordinal(d.getDate())}, ${d.getFullYear()}`;
};

// Format large numeric string to compact unit (B, M, K)
export const formatCommitment = (raw: string): string => {
  if (!raw) return "";
  const num = Number(raw);
  if (isNaN(num)) return raw;
  if (num >= 1_000_000_000) {
    const val = num / 1_000_000_000;
    const fixed = val.toFixed(1);
    return `${fixed.endsWith(".0") ? fixed.slice(0, -2) : fixed}B`;
  }
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
};
