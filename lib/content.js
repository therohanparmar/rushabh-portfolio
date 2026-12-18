import content from "@/data/content.json";

// Single entry point for site content. Everything editable lives in
// data/content.json; this module only adds derived values.
export default content;
export const { site } = content;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2023-04" -> "Apr 2023"; empty -> "Present".
export function formatMonth(ym) {
  if (!ym) return "Present";
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

// Inclusive month span, e.g. "2 yrs 9 mos". An empty end means today.
export function duration(start, end) {
  const [sy, sm] = start.split("-").map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split("-").map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const total = (ey - sy) * 12 + (em - sm) + 1;
  const yrs = Math.floor(total / 12);
  const mos = total % 12;
  const parts = [];
  if (yrs) parts.push(`${yrs} yr${yrs > 1 ? "s" : ""}`);
  if (mos) parts.push(`${mos} mo${mos > 1 ? "s" : ""}`);
  return parts.join(" ");
}


// Social links with a URL set (empty strings in JSON hide the icon).
export const activeSocials = content.socials.filter((s) => s.url);

// Absolute URL helper for metadata.
export const absoluteUrl = (path = "") => `${site.url.replace(/\/$/, "")}${path}`;
