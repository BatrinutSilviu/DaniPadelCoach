import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// The admin isn't blocked here: its pages say noindex themselves, which search engines must be able to read.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
