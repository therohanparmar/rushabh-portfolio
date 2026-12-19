import Image from "next/image";
import { site } from "@/lib/content";

// Shows site.photo when set in content.json, otherwise an initials monogram.
export default function Avatar({ className = "", rounded = "rounded-full", priority = false, textClass = "text-6xl" }) {
  if (site.photo) {
    return (
      <div className={`relative overflow-hidden ${rounded} ${className}`}>
        <Image src={site.photo} alt={site.name} fill priority={priority} sizes="(max-width: 640px) 160px, 320px" className="object-cover object-top" />
      </div>
    );
  }
  return (
    <div
      className={`grid place-items-center bg-gradient-to-br from-brand to-slate-900 ${rounded} ${className}`}
      role="img"
      aria-label={site.name}
    >
      <span className={`font-display font-bold text-white ${textClass}`} aria-hidden="true">
        {site.initials}
      </span>
    </div>
  );
}
