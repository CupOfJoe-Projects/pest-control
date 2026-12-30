import type { MetadataRoute } from "next";
import { articlePath, articles } from "@/content/articles";
import { IS_DEMO, site } from "@/content/site";
import { services } from "@/content/services";
import { pests } from "@/content/pests";
import { areas } from "@/content/areas";
import { LAKELAND_RODENT_PATH } from "@/content/lakeland";
import { pestDetails } from "@/content/pest-details";

export default function sitemap(): MetadataRoute.Sitemap {
  if (IS_DEMO) return [];
  const paths: { path: string; priority: number; images?: string[]; lastModified?: string }[] = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.8 },
    { path: "/pests", priority: 0.7 },
    { path: "/pricing", priority: 0.9 },
    { path: "/areas", priority: 0.8 },
    { path: "/about", priority: 0.6 },
    { path: "/press", priority: 0.5 },
    { path: "/contact", priority: 0.8 },
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
    ...areas.map((a) => ({ path: `/areas/${a.slug}`, priority: 0.7 })),
    { path: LAKELAND_RODENT_PATH, priority: 0.8 },
    ...pests.map((p) => ({
      path: `/pests/${p.slug}`,
      priority: 0.8,
      images: [pestDetails[p.slug].photo, pestDetails[p.slug].scene].map((i) => `${site.url}${i.src.src}`),
    })),
    ...articles.map((a) => ({
      path: articlePath(a),
      priority: 0.7,
      lastModified: a.updated ?? a.published,
      images: [`${site.url}${a.photo.src.src}`],
    })),
    // /privacy and /terms are left out on purpose: nothing to rank for.
  ];
  return paths.map(({ path, priority, images, lastModified }) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority,
    ...(lastModified && { lastModified }),
    ...(images && { images }),
  }));
}
