import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
import { SCENTS } from "@/lib/scents";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/verkaufen", "/kaufen", "/so-pruefen-wir", "/duft", ...SCENTS.map((s) => `/duft/${s.slug}`), "/ratgeber"].map((p) => ({
    url: `${SITE_URL}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  })) satisfies MetadataRoute.Sitemap;
  const guides = GUIDES.map((g) => ({ url: `${SITE_URL}/ratgeber/${g.slug}`, lastModified: g.updated }));
  return [...pages, ...guides];
}
