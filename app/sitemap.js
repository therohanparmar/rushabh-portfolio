import { absoluteUrl } from "@/lib/content";

// One-page site: a single URL.
export default function sitemap() {
  return [{ url: absoluteUrl("/"), lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
