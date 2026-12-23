import type { MetadataRoute } from "next";
import { CASE_FILES, PROFILE } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/projects", ...CASE_FILES.map((c) => `/projects/${c.slug}`)].map((path) => ({ url: PROFILE.site + path }));
}
