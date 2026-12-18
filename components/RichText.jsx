// Wraps any of the given phrases inside `text` in <strong>.
export default function RichText({ text, bold = [] }) {
  if (!bold.length) return text;
  const escaped = bold.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`, "g"));
  return parts.map((part, i) =>
    bold.includes(part) ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    )
  );
}
