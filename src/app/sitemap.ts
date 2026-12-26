import type { MetadataRoute } from "next";

import { profile, projects } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map(({ slug }) => `/projects/${slug}/`)].map((path) => ({
    url: `${profile.url}${path}`,
  }));
}
