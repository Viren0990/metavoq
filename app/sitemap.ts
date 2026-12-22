import type { MetadataRoute } from "next";
import { featurePages } from "@/lib/content/featurePages";
import { guides } from "@/lib/content/guides";
import { abs } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly", lastModified?: string) => ({
    url: abs(path),
    lastModified: lastModified ? new Date(lastModified) : new Date(),
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/platform", 0.8, "monthly"),
    page("/erp/features", 0.9, "weekly"),
    page("/erp/pricing", 0.8),
    ...featurePages.map((p) => page(p.path, 0.8)),
    page("/erp/guides", 0.8, "weekly"),
    ...guides.map((g) => page(`/erp/guides/${g.slug}`, 0.7, "monthly", g.updated)),
    page("/ai", 0.9, "weekly"),
    page("/design", 0.8, "weekly"),
    page("/about", 0.7),
    page("/contact", 0.7),
    page("/careers", 0.4),
    page("/privacy", 0.3, "yearly"),
    page("/terms", 0.3, "yearly"),
  ];
}
