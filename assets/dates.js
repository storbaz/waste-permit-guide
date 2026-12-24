// Plazos de los artículos 28 y 30 del SI 2026/873.
export const START = "2027-07-22";
export const LOWER_TIER = "2028-07-22";

const utc = (iso) => new Date(`${iso}T00:00:00Z`);
const iso = (date) => date.toISOString().slice(0, 10);
const addDays = (value, days) => { const d = utc(value); d.setUTCDate(d.getUTCDate() + days); return iso(d); };

const monthsBefore = (value, months) => {
  const d = utc(value), day = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() - months);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, last));
  return iso(d);
};

export function deadline(tier, expiry) {
  if (tier === "lower") return { status: "permit", from: LOWER_TIER, applyBefore: monthsBefore(LOWER_TIER, 3) };
  if (tier === "none") return { status: "now", from: START };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(expiry || "") || Number.isNaN(utc(expiry).getTime())) return null;
  const from = addDays(expiry, 1);
  if (from < START) return { status: "renew", expiry };
  return { status: "permit", from, applyBefore: monthsBefore(from, 3) };
}
