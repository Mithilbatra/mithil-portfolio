import type { MetadataRoute } from "next";
import { CASE_FILES, PROFILE } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...CASE_FILES.map((c) => `/incidents/${c.slug}`)].map((path) => ({ url: PROFILE.site + path }));
}
