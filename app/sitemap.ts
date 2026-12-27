import type { MetadataRoute } from "next";
import { SITE_URL, navItems } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...navItems.map((item) => item.href), "/privacy"].map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
  }));
}
