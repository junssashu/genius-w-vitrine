import type { MetadataRoute } from "next";
import { brand } from "@/lib/brand";
import { isDemo } from "@/lib/demo";

export default function robots(): MetadataRoute.Robots {
  return {
    // Crawlers must be able to fetch the demo to see its noindex.
    rules: [{ userAgent: "*", allow: "/" }],
    ...(isDemo ? {} : { sitemap: `${brand.url}/sitemap.xml`, host: brand.url }),
  };
}
