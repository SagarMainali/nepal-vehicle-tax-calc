import type { MetadataRoute } from "next";
import { SEO_LANDING_PAGES } from "@/data/seoLandingPages";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = "2026-12-02";

    return [
        {
            url: SITE_URL,
            lastModified,
            changeFrequency: "weekly",
            priority: 1,
        },
        ...SEO_LANDING_PAGES.map((page) => ({
            url: `${SITE_URL}/calculator/${page.slug}`,
            lastModified,
            changeFrequency: "weekly" as const,
            priority: 0.8,
        })),
    ];
}
