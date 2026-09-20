import type { MetadataRoute } from "next";

import { builds } from "@/data/builds";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/builds", "/custom", "/services", "/about", "/faq", "/contact", "/warranty-returns", "/privacy"];

  return [
    ...routes.map((route) => ({ url: `${siteConfig.url}${route}`, lastModified: new Date() })),
    ...builds.map((build) => ({ url: `${siteConfig.url}/builds/${build.slug}`, lastModified: new Date() })),
  ];
}
