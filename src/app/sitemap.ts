import type { MetadataRoute } from "next";
import { getAllSermons } from "@/lib/sermons";
import { absoluteUrl, site } from "@/lib/site";

// Required for `output: "export"`: write sitemap.xml once at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (site.url.includes("YOUR-PROJECT-ID")) {
    console.warn(
      "\n⚠  site.url is still the placeholder. Set SITE_URL or edit src/lib/site.ts " +
        "so the sitemap and canonical URLs point at your real domain.\n",
    );
  }
  const sermons = getAllSermons();

  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/about/"), changeFrequency: "yearly", priority: 0.5 },
    ...sermons.map((s) => ({
      url: absoluteUrl(`/sermons/${s.slug}/`),
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
