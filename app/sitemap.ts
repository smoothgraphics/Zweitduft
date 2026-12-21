import type { MetadataRoute } from "next";
import { SCENTS } from "@/lib/scents";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/verkaufen", "/kaufen", "/so-pruefen-wir", "/duft", ...SCENTS.map((s) => `/duft/${s.slug}`)].map((p) => ({
    url: `${SITE_URL}${p}`,
    changeFrequency: "weekly",
    priority: p === "" ? 1 : 0.8,
  }));
}
