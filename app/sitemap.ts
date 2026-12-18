import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/site";
import { UNIVERSITY_COUNTRIES } from "@/lib/data/universities";
import { getAllServices } from "@/lib/modules/services/service";
import { getPublishedArticles } from "@/lib/modules/articles/service";
import { getPublishedCaseStudies } from "@/lib/modules/case-studies/service";

// Rebuilt at most once an hour, so new articles and stories show up without a deploy.
export const revalidate = 3600;

const STATIC_PAGES: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/study-abroad", priority: 0.9, changeFrequency: "monthly" },
  ...UNIVERSITY_COUNTRIES.map((c) => ({ path: `/universities/${c.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/insights", priority: 0.8, changeFrequency: "weekly" },
  { path: "/case-studies", priority: 0.7, changeFrequency: "weekly" },
  { path: "/team", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources", priority: 0.6, changeFrequency: "monthly" },
  { path: "/test-registration", priority: 0.6, changeFrequency: "monthly" },
  { path: "/mock-test", priority: 0.6, changeFrequency: "monthly" },
  { path: "/upload", priority: 0.5, changeFrequency: "monthly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = STATIC_PAGES.map((p) => ({
    url: `${SITE_URL}${p.path === "/" ? "" : p.path}`,
    lastModified: now,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));

  const [services, articles, stories] = await Promise.all([
    getAllServices().catch(() => []),
    getPublishedArticles().catch(() => []),
    getPublishedCaseStudies().catch(() => []),
  ]);

  for (const s of services) entries.push({ url: `${SITE_URL}/services/${s.slug}`, lastModified: s.updatedAt, changeFrequency: "monthly", priority: 0.8 });
  for (const a of articles) entries.push({ url: `${SITE_URL}/insights/${a.slug}`, lastModified: a.updatedAt, changeFrequency: "monthly", priority: 0.7 });
  for (const c of stories) entries.push({ url: `${SITE_URL}/case-studies/${c.slug}`, lastModified: c.updatedAt, changeFrequency: "yearly", priority: 0.6 });

  return entries;
}
